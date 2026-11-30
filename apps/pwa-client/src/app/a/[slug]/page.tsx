'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Calendar, MapPin, Phone, MessageCircle, Clock, CheckCircle, XCircle, User, Star, ChevronRight, Send } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3010';

interface LandingData {
  id: string;
  slug: string;
  title: string;
  bio?: string;
  avatar_url?: string;
  cover_url?: string;
  phone?: string;
  whatsapp?: string;
  email?: string;
  user: { id: string; full_name: string; avatar_url?: string };
  promoted_items: {
    id: string;
    item: { id: string; name: string; description?: string; base_price: number; currency: string; type: string; marketing_images?: string[] };
    business: { id: string; name: string; logo_url?: string; phone?: string; address?: string };
    is_featured: boolean;
    custom_title?: string;
    custom_copy?: string;
  }[];
}

export default function AgentLandingPage() {
  const params = useParams();
  const slug = params.slug as string;

  const [landing, setLanding] = useState<LandingData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingData, setBookingData] = useState({
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    customerNotes: '',
    scheduledAt: '',
    durationMinutes: 60,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState<any>(null);

  useEffect(() => {
    fetchLanding();
  }, [slug]);

  const fetchLanding = async () => {
    try {
      setIsLoading(true);
      const res = await fetch(`${API_URL}/api/v1/agent-landings/public/${slug}`);
      if (!res.ok) throw new Error('Landing not found');
      const data = await res.json();
      setLanding(data.data);
    } catch (error) {
      console.error('Error fetching landing:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItem) return;

    setIsSubmitting(true);
    try {
      const res = await fetch(`${API_URL}/api/v1/agent-landings/public/${slug}/appointments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: bookingData.customerName,
          customerPhone: bookingData.customerPhone,
          customerEmail: bookingData.customerEmail || undefined,
          customerNotes: bookingData.customerNotes || undefined,
          itemId: selectedItem.item.id,
          type: selectedItem.item.type === 'TICKET_PASSAGE' ? 'TRIP' : 'SERVICE',
          title: selectedItem.custom_title || selectedItem.item.name,
          description: selectedItem.custom_copy || selectedItem.item.description,
          scheduledAt: bookingData.scheduledAt,
          durationMinutes: bookingData.durationMinutes,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error?.message || 'Error al agendar');
      }

      const data = await res.json();
      setBookingSuccess(data.data);
      setShowBookingForm(false);
    } catch (error: any) {
      alert(error.message || 'Error al agendar cita');
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatMoney = (minorUnits: number, currency: string) => {
    const symbols: Record<string, string> = { CUP: '₱', USD: '$', EUR: '€', MLC: 'MLC' };
    return `${symbols[currency] || currency}${(minorUnits / 100).toFixed(2)}`;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-pulse text-gray-500">Cargando...</div>
      </div>
    );
  }

  if (!landing) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <User className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Página no encontrada</h1>
          <p className="text-gray-600">Este enlace puede haber expirado o no existe.</p>
        </div>
      </div>
    );
  }

  const featured = landing.promoted_items.filter((p) => p.is_featured);
  const others = landing.promoted_items.filter((p) => !p.is_featured);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Cover */}
      {landing.cover_url && (
        <div className="h-48 bg-gradient-to-r from-primary-600 to-primary-800 relative overflow-hidden">
          <img src={landing.cover_url} alt="Cover" className="w-full h-full object-cover" />
        </div>
      )}

      {/* Profile Header */}
      <div className="max-w-2xl mx-auto px-4 -mt-16 relative z-10">
        <div className="card p-6">
          <div className="flex items-start gap-4">
            <img
              src={landing.avatar_url || landing.user.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${landing.user.full_name}`}
              alt={landing.user.full_name}
              className="w-20 h-20 rounded-2xl border-4 border-white shadow-lg"
            />
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-gray-900">{landing.title}</h1>
              <p className="text-gray-600">{landing.user.full_name}</p>
              {landing.bio && <p className="text-sm text-gray-500 mt-2">{landing.bio}</p>}
            </div>
          </div>

          {/* Contact buttons */}
          <div className="flex gap-2 mt-4">
            {landing.whatsapp && (
              <a
                href={`https://wa.me/${landing.whatsapp.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex-1 py-2 text-sm"
              >
                <MessageCircle className="w-4 h-4 mr-1" /> WhatsApp
              </a>
            )}
            {landing.phone && (
              <a href={`tel:${landing.phone}`} className="btn-outline flex-1 py-2 text-sm">
                <Phone className="w-4 h-4 mr-1" /> Llamar
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Booking Success */}
      {bookingSuccess && (
        <div className="max-w-2xl mx-auto px-4 mt-6">
          <div className="card p-6 bg-green-50 border-green-200">
            <div className="flex items-center gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600" />
              <h2 className="text-lg font-bold text-green-900">¡Cita agendada!</h2>
            </div>
            <p className="text-green-700">
              Tu cita ha sido registrada. Recibirás una confirmación pronto.
            </p>
            <p className="text-sm text-green-600 mt-2">
              Fecha: {format(parseISO(bookingSuccess.scheduled_at), "dd 'de' MMMM 'a las' HH:mm", { locale: es })}
            </p>
            <button
              onClick={() => setBookingSuccess(null)}
              className="btn-ghost mt-3 text-sm"
            >
              Agendar otra cita
            </button>
          </div>
        </div>
      )}

      {/* Featured Item */}
      {featured.length > 0 && (
        <div className="max-w-2xl mx-auto px-4 mt-6">
          <h2 className="text-lg font-bold text-gray-900 mb-3">⭐ Destacado</h2>
          {featured.map((promo) => (
            <div key={promo.id} className="card overflow-hidden mb-4">
              {promo.item.marketing_images?.[0] && (
                <img src={promo.item.marketing_images[0]} alt={promo.item.name} className="w-full h-48 object-cover" />
              )}
              <div className="p-4">
                <h3 className="text-xl font-bold text-gray-900">{promo.custom_title || promo.item.name}</h3>
                <p className="text-gray-600 mt-1">{promo.custom_copy || promo.item.description}</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-2xl font-bold text-primary-600">
                    {formatMoney(promo.item.base_price, promo.item.currency)}
                  </span>
                  <button
                    onClick={() => { setSelectedItem(promo); setShowBookingForm(true); }}
                    className="btn-primary"
                  >
                    <Calendar className="w-4 h-4 mr-1" /> Agendar
                  </button>
                </div>
                <p className="text-xs text-gray-400 mt-2">
                  {promo.business.name} · {promo.business.address}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Other Items */}
      {others.length > 0 && (
        <div className="max-w-2xl mx-auto px-4 mt-6">
          <h2 className="text-lg font-bold text-gray-900 mb-3">Otros servicios</h2>
          <div className="space-y-3">
            {others.map((promo) => (
              <div key={promo.id} className="card p-4 flex items-center gap-3">
                {promo.item.marketing_images?.[0] && (
                  <img src={promo.item.marketing_images[0]} alt={promo.item.name} className="w-16 h-16 rounded-lg object-cover" />
                )}
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 truncate">{promo.custom_title || promo.item.name}</h3>
                  <p className="text-sm text-gray-500 truncate">{promo.custom_copy || promo.item.description}</p>
                  <span className="text-sm font-bold text-primary-600">
                    {formatMoney(promo.item.base_price, promo.item.currency)}
                  </span>
                </div>
                <button
                  onClick={() => { setSelectedItem(promo); setShowBookingForm(true); }}
                  className="btn-outline py-2 px-3 text-sm"
                >
                  <Calendar className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Booking Form Modal */}
      {showBookingForm && selectedItem && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">Agendar Cita</h2>
                <button onClick={() => setShowBookingForm(false)} className="text-gray-400 hover:text-gray-600">
                  <XCircle className="w-6 h-6" />
                </button>
              </div>

              <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                <p className="font-semibold text-gray-900">{selectedItem.custom_title || selectedItem.item.name}</p>
                <p className="text-sm text-gray-600">{selectedItem.business.name}</p>
              </div>

              <form onSubmit={handleBooking} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nombre completo *</label>
                  <input
                    type="text"
                    value={bookingData.customerName}
                    onChange={(e) => setBookingData({ ...bookingData, customerName: e.target.value })}
                    className="input"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono *</label>
                  <input
                    type="tel"
                    value={bookingData.customerPhone}
                    onChange={(e) => setBookingData({ ...bookingData, customerPhone: e.target.value })}
                    className="input"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email (opcional)</label>
                  <input
                    type="email"
                    value={bookingData.customerEmail}
                    onChange={(e) => setBookingData({ ...bookingData, customerEmail: e.target.value })}
                    className="input"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Fecha y hora *</label>
                  <input
                    type="datetime-local"
                    value={bookingData.scheduledAt}
                    onChange={(e) => setBookingData({ ...bookingData, scheduledAt: e.target.value })}
                    className="input"
                    required
                  />
                </div>

                {selectedItem.item.type === 'TICKET_PASSAGE' && (
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm text-blue-700 font-medium">Datos del viaje</p>
                    <div className="mt-2 space-y-2">
                      <input
                        type="text"
                        placeholder="Origen (ej: Holguín)"
                        className="input text-sm"
                        onChange={(e) => setBookingData({ ...bookingData, customerNotes: `Origen: ${e.target.value}` })}
                      />
                      <input
                        type="text"
                        placeholder="Destino (ej: La Habana)"
                        className="input text-sm"
                        onChange={(e) => setBookingData({ ...bookingData, customerNotes: bookingData.customerNotes + `, Destino: ${e.target.value}` })}
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Notas adicionales</label>
                  <textarea
                    value={bookingData.customerNotes}
                    onChange={(e) => setBookingData({ ...bookingData, customerNotes: e.target.value })}
                    className="input"
                    rows={3}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full py-3"
                >
                  {isSubmitting ? 'Agendando...' : 'Confirmar Cita'}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="max-w-2xl mx-auto px-4 mt-8 mb-8 text-center">
        <p className="text-xs text-gray-400">
          Powered by NEXORED — Tu inventario en manos de toda la ciudad
        </p>
      </div>
    </div>
  );
}