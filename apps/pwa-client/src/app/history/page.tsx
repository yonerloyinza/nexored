'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Phone, Lock, Eye, EyeOff, Loader2, Package, Calendar, MapPin, CheckCircle, XCircle, Clock } from 'lucide-react';
import { authApi, customerApi } from '@/lib/api';
import { useStore } from '@/lib/store';
import { useToast } from '@/components/Toast';

const STATUS_CONFIG: Record<string, { label: string; color: string; icon: any }> = {
  RESERVED: { label: 'Reservado', color: 'text-blue-600', icon: Clock },
  AT_COUNTER: { label: 'En Mostrador', color: 'text-orange-600', icon: Package },
  PAID: { label: 'Pagado', color: 'text-green-600', icon: CheckCircle },
  IN_TRANSIT: { label: 'En Camino', color: 'text-purple-600', icon: Package },
  COMPLETED: { label: 'Completado', color: 'text-emerald-600', icon: CheckCircle },
  CANCELLED: { label: 'Cancelado', color: 'text-red-600', icon: XCircle },
  EXPIRED: { label: 'Expirado', color: 'text-gray-600', icon: Clock },
};

export default function HistoryPage() {
  const router = useRouter();
  const { showToast } = useToast();
  const { orderHistory, addOrderToHistory } = useStore();

  const [step, setStep] = useState<'phone' | 'otp' | 'history'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [orders, setOrders] = useState<any[]>([]);
  const [cursor, setCursor] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [showOtp, setShowOtp] = useState(false);

  // Check if already authenticated
  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (token) {
      // Try to fetch orders
      fetchOrders();
    }
  }, []);

  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) return;

    setIsLoading(true);
    try {
      await authApi.requestOtp(phone, 'history_access');
      setStep('otp');
      showToast({ type: 'success', title: 'Código enviado', message: 'Revisa tu email para el código OTP' });
    } catch (error: any) {
      showToast({ type: 'error', title: 'Error', message: error.message || 'Error al enviar código' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== 4) return;

    setIsLoading(true);
    try {
      const result = await authApi.verifyOtp(phone, otp, 'history_access');
      localStorage.setItem('access_token', result.accessToken);
      setStep('history');
      await fetchOrders();
      showToast({ type: 'success', title: 'Acceso concedido', message: 'Bienvenido a tu historial' });
    } catch (error: any) {
      showToast({ type: 'error', title: 'Código inválido', message: error.message || 'El código es incorrecto o ha expirado' });
    } finally {
      setIsLoading(false);
    }
  };

  const fetchOrders = async (loadMore = false) => {
    setIsLoading(true);
    try {
      const result = await customerApi.getOrders(loadMore ? cursor || undefined : undefined);
      if (loadMore) {
        setOrders((prev) => [...prev, ...result.data]);
      } else {
        setOrders(result.data);
      }
      setCursor(result.meta?.cursor || null);
      setHasMore(result.meta?.hasMore || false);

      // Add to local store
      result.data.forEach((order: any) => addOrderToHistory(order));
    } catch (error: any) {
      showToast({ type: 'error', title: 'Error', message: error.message || 'Error al cargar historial' });
    } finally {
      setIsLoading(false);
    }
  };

  const formatMoney = (minorUnits: number, currency: string) => {
    const symbols: Record<string, string> = { CUP: '₱', USD: '$', EUR: '€', MLC: 'MLC' };
    return `${symbols[currency] || currency}${(minorUnits / 100).toFixed(2)}`;
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('es-CU', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // Step 1: Phone input
  if (step === 'phone') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full">
          <div className="card p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary-100 flex items-center justify-center">
                <Phone className="w-8 h-8 text-primary-600" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Ver mi historial</h1>
              <p className="text-gray-600 mt-2">
                Ingresa tu número de teléfono para recibir un código de acceso
              </p>
            </div>

            <form onSubmit={handleRequestOtp} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Número de teléfono
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+53 5 XXX XXXX"
                  className="input"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isLoading || !phone.trim()}
                className="btn-primary w-full py-3"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin mx-auto" />
                ) : (
                  'Enviar código'
                )}
              </button>
            </form>

            <div className="mt-6 text-center">
              <button
                onClick={() => router.push('/')}
                className="text-sm text-gray-500 hover:text-gray-700"
              >
                Volver al inicio
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Step 2: OTP input
  if (step === 'otp') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full">
          <div className="card p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary-100 flex items-center justify-center">
                <Lock className="w-8 h-8 text-primary-600" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Ingresa el código</h1>
              <p className="text-gray-600 mt-2">
                Enviamos un código de 4 dígitos a {phone}
              </p>
            </div>

            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Código OTP
                </label>
                <div className="relative">
                  <input
                    type={showOtp ? 'text' : 'password'}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    placeholder="••••"
                    className="input text-center text-2xl tracking-widest"
                    maxLength={4}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowOtp(!showOtp)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showOtp ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading || otp.length !== 4}
                className="btn-primary w-full py-3"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin mx-auto" />
                ) : (
                  'Verificar'
                )}
              </button>
            </form>

            <div className="mt-6 text-center space-y-2">
              <button
                onClick={() => setStep('phone')}
                className="text-sm text-gray-500 hover:text-gray-700"
              >
                Cambiar número
              </button>
              <br />
              <button
                onClick={handleRequestOtp}
                disabled={isLoading}
                className="text-sm text-primary-600 hover:text-primary-700"
              >
                Reenviar código
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Step 3: History
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">Mi Historial</h1>
          <button
            onClick={() => {
              localStorage.removeItem('access_token');
              setStep('phone');
              setOrders([]);
            }}
            className="text-sm text-gray-500 hover:text-gray-700"
          >
            Cerrar sesión
          </button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6">
        {orders.length === 0 && !isLoading ? (
          <div className="text-center py-12">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">No tienes pedidos aún</h2>
            <p className="text-gray-600">Tus pedidos aparecerán aquí cuando realices una compra</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order: any) => {
              const statusConfig = STATUS_CONFIG[order.status] || STATUS_CONFIG.RESERVED;
              const StatusIcon = statusConfig.icon;
              return (
                <div key={order.id} className="card p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-semibold text-gray-900">{order.business?.name || 'Negocio'}</p>
                      <p className="text-sm text-gray-500">{formatDate(order.created_at || order.createdAt)}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <StatusIcon className={`w-4 h-4 ${statusConfig.color}`} />
                      <span className={`badge ${statusConfig.color}`}>{statusConfig.label}</span>
                    </div>
                  </div>

                  <div className="space-y-2 mb-3">
                    {order.items?.map((item: any, idx: number) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <span className="text-gray-700">{item.item?.name || item.name} × {item.quantity}</span>
                        <span className="text-gray-900 font-medium">{formatMoney(item.total_price || item.totalPrice, order.currency)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <span className="font-bold text-gray-900">Total</span>
                    <span className="text-lg font-bold text-primary-600">{formatMoney(order.final_price || order.finalPrice, order.currency)}</span>
                  </div>

                  {order.qr_token && (
                    <button
                      onClick={() => router.push(`/t/${order.qr_token || order.qrToken}`)}
                      className="btn-outline w-full mt-3 text-sm"
                    >
                      Ver ticket
                    </button>
                  )}
                </div>
              );
            })}

            {hasMore && (
              <button
                onClick={() => fetchOrders(true)}
                disabled={isLoading}
                className="btn-ghost w-full"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : 'Cargar más'}
              </button>
            )}
          </div>
        )}

        {isLoading && orders.length === 0 && (
          <div className="flex justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary-600" />
          </div>
        )}
      </main>
    </div>
  );
}