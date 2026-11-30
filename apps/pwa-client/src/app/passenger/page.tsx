'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Ticket, MapPin, MessageCircle, Star, Calendar, Clock, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3010';

export default function PassengerPage() {
  const router = useRouter();
  const [ticketCode, setTicketCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [booking, setBooking] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketCode.trim()) return;

    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_URL}/api/v1/bookings/code/${ticketCode.trim()}`);
      if (!res.ok) throw new Error('Boleto no encontrado');
      const data = await res.json();
      setBooking(data.data);
    } catch (err: any) {
      setError(err.message || 'Error al buscar boleto');
    } finally {
      setIsLoading(false);
    }
  };

  if (booking) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
          <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
            <h1 className="text-lg font-bold text-gray-900">Mi Boleto</h1>
            <button
              onClick={() => setBooking(null)}
              className="text-sm text-gray-500 hover:text-gray-700"
            >
              Buscar otro
            </button>
          </div>
        </header>

        <main className="max-w-md mx-auto px-4 py-6 space-y-4">
          {/* QR Code */}
          <div className="card p-6 text-center">
            <div className="mb-4">
              <div className="w-48 h-48 mx-auto bg-gray-100 rounded-lg flex items-center justify-center">
                <Ticket className="w-24 h-24 text-gray-400" />
              </div>
            </div>
            <p className="text-sm text-gray-600">Código: {booking.ticket_code}</p>
            <p className="text-xs text-gray-400 font-mono mt-1">{booking.id}</p>
          </div>

          {/* Trip Info */}
          <div className="card p-4">
            <h2 className="font-semibold text-gray-900 mb-3">Detalles del Viaje</h2>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary-600" />
                <span>{booking.trip?.origin_name} → {booking.trip?.destination_name}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary-600" />
                <span>{booking.trip?.departure_time ? new Date(booking.trip.departure_time).toLocaleString('es-CU') : 'N/A'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary-600" />
                <span>Estado: {booking.status}</span>
              </div>
            </div>
          </div>

          {/* Passenger Info */}
          <div className="card p-4">
            <h2 className="font-semibold text-gray-900 mb-3">Pasajero</h2>
            <div className="space-y-1 text-sm">
              <p><span className="text-gray-500">Nombre:</span> {booking.passenger_name}</p>
              <p><span className="text-gray-500">Teléfono:</span> {booking.passenger_phone}</p>
              <p><span className="text-gray-500">Parada de subida:</span> {booking.boarding_stop?.stop_name || 'N/A'}</p>
              <p><span className="text-gray-500">Parada de bajada:</span> {booking.alighting_stop?.stop_name || 'N/A'}</p>
              {booking.exact_dropoff_note && (
                <p><span className="text-gray-500">Nota:</span> {booking.exact_dropoff_note}</p>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-2">
            <button
              onClick={() => router.push(`/passenger/track/${booking.trip?.id}`)}
              className="btn-primary w-full"
            >
              <MapPin className="w-4 h-4 mr-2" /> Ver ubicación en vivo
            </button>
            <button
              onClick={() => router.push(`/passenger/chat/${booking.trip?.id}`)}
              className="btn-outline w-full"
            >
              <MessageCircle className="w-4 h-4 mr-2" /> Chat con tripulación
            </button>
          </div>

          {/* Status Timeline */}
          <div className="card p-4">
            <h2 className="font-semibold text-gray-900 mb-3">Seguimiento</h2>
            <div className="space-y-3">
              {['RESERVED', 'BOARDED', 'ALIGHTED'].map((status, idx) => {
                const isActive = booking.status === status;
                const isPast = ['RESERVED', 'BOARDED', 'ALIGHTED'].indexOf(booking.status) >= idx;
                return (
                  <div key={status} className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${isPast ? 'bg-primary-600' : 'bg-gray-300'}`} />
                    <span className={`text-sm ${isActive ? 'font-semibold text-primary-600' : isPast ? 'text-gray-700' : 'text-gray-400'}`}>
                      {status === 'RESERVED' ? 'Reservado' : status === 'BOARDED' ? 'Abordado' : 'Descendido'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="card p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary-100 flex items-center justify-center">
              <Ticket className="w-8 h-8 text-primary-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Mi Boleto</h1>
            <p className="text-gray-600 mt-2">
              Ingresa tu código de boleto para ver los detalles de tu viaje
            </p>
          </div>

          <form onSubmit={handleLookup} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Código de boleto
              </label>
              <input
                type="text"
                value={ticketCode}
                onChange={(e) => setTicketCode(e.target.value.toUpperCase())}
                placeholder="ABC12345"
                className="input text-center text-lg tracking-widest font-mono"
                maxLength={12}
                required
              />
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading || !ticketCode.trim()}
              className="btn-primary w-full py-3"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin mx-auto" />
              ) : (
                'Buscar boleto'
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-xs text-gray-400">
              Powered by NEXORED — Tu viaje, nuestra prioridad
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}