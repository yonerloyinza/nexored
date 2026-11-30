'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import QRCode from 'qrcode.react';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { 
  Truck, CheckCircle, XCircle, Clock, MapPin, 
  MessageSquare, Download, Smartphone, AlertCircle,
  Check, X, Loader2, WifiOff, Wifi
} from 'lucide-react';
import { publicApi } from '@/lib/api';
import { useStore } from '@/lib/store';
import { useSocket } from '@/app/providers';
import { OrderStatus, OrderDeliveryType } from '@nexored/shared-types';
import { clsx } from 'clsx';

const STATUS_CONFIG: Record<string, { label: string; color: string; icon: any; bgColor: string }> = {
  RESERVED: { label: 'Reservado', color: 'text-blue-600', icon: Clock, bgColor: 'bg-blue-100' },
  AT_COUNTER: { label: 'En Mostrador', color: 'text-orange-600', icon: Truck, bgColor: 'bg-orange-100' },
  PAID: { label: 'Pagado', color: 'text-green-600', icon: CheckCircle, bgColor: 'bg-green-100' },
  IN_TRANSIT: { label: 'En Camino', color: 'text-purple-600', icon: Truck, bgColor: 'bg-purple-100' },
  COMPLETED: { label: 'Completado', color: 'text-emerald-600', icon: CheckCircle, bgColor: 'bg-emerald-100' },
  CANCELLED: { label: 'Cancelado', color: 'text-red-600', icon: XCircle, bgColor: 'bg-red-100' },
  EXPIRED: { label: 'Expirado', color: 'text-gray-600', icon: AlertCircle, bgColor: 'bg-gray-100' },
};

interface TicketPageContentProps {
  params: Promise<{ qrToken: string }>;
}

export function TicketPageContent({ params }: TicketPageContentProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { socket, isConnected } = useSocket();
  const { currentOrder, setCurrentOrder, setError, clearError } = useStore();
  const [order, setOrder] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState(0);
  const [showHistoryPrompt, setShowHistoryPrompt] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');

  // Get qrToken from params
  const resolvedParams = React.use(params);
  const qrToken = resolvedParams.qrToken;
  const refCode = searchParams.get('ref');

  // Fetch order on mount
  useEffect(() => {
    let mounted = true;
    
    async function fetchOrder() {
      try {
        setIsLoading(true);
        clearError();
        const data = await publicApi.getTicket(qrToken);
        if (mounted) {
          setOrder(data.order);
          setCurrentOrder(data.order);
          
          // Calculate time left
          const expiresAt = new Date(data.expiresAt).getTime();
          const now = Date.now();
          setTimeLeft(Math.max(0, expiresAt - now));
          
          // Show history prompt if ref code present
          if (refCode) {
            setShowHistoryPrompt(true);
          }
        }
      } catch (error: any) {
        if (mounted) {
          setError(error.message || 'Error al cargar el pedido');
        }
      } finally {
        if (mounted) setIsLoading(false);
      }
    }

    fetchOrder();
    
    return () => { mounted = false; };
  }, [qrToken, refCode, setCurrentOrder, clearError, setError]);

  // Countdown timer
  useEffect(() => {
    if (timeLeft <= 0) return;
    
    const interval = setInterval(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1000));
    }, 1000);
    
    return () => clearInterval(interval);
  }, [timeLeft]);

  // Socket.io real-time updates
  useEffect(() => {
    if (!socket || !order) return;

    const handleStatusChange = (data: any) => {
      if (data.orderId === order.id) {
        setOrder((prev: any) => prev ? { ...prev, status: data.toStatus } : null);
      }
    };

    const handleScan = (data: any) => {
      if (data.orderId === order.id) {
        // Update UI with scan info
        console.log('Scan received:', data);
      }
    };

    const handleChatMessage = (data: any) => {
      if (data.threadId === order.chat_thread?.id) {
        setMessages((prev: any) => [...prev, data]);
      }
    };

    socket.on('order:status_changed', handleStatusChange);
    socket.on('order:scan', handleScan);
    socket.on('chat:message', handleChatMessage);

    return () => {
      socket.off('order:status_changed', handleStatusChange);
      socket.off('order:scan', handleScan);
      socket.off('chat:message', handleChatMessage);
    };
  }, [socket, order]);

  if (isLoading) return <TicketSkeleton />;

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Pedido no encontrado</h1>
          <p className="text-gray-600 mb-6">El enlace puede haber expirado o el pedido no existe.</p>
          <a href="/" className="btn-primary">Volver al inicio</a>
        </div>
      </div>
    );
  }

  const statusConfig = STATUS_CONFIG[order.status] || STATUS_CONFIG.RESERVED;
  const StatusIcon = statusConfig.icon;
  const isTerminal = ['COMPLETED', 'CANCELLED', 'EXPIRED'].includes(order.status);
  const isExpired = order.status === 'EXPIRED';
  const canCancel = ['RESERVED', 'AT_COUNTER'].includes(order.status) && !isExpired;

  // Format time left
  const formatTimeLeft = (ms: number) => {
    const hours = Math.floor(ms / (1000 * 60 * 60));
    const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((ms % (1000 * 60)) / 1000);
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m ${seconds}s`;
  };

  const handleCancel = async () => {
    if (!confirm('¿Estás seguro de que quieres cancelar este pedido? Se liberará el stock inmediatamente.')) return;
    
    try {
      setError(null);
      // Call cancel API (would need auth or magic link token)
      // For now, just update local state
      setOrder((prev: any) => prev ? { ...prev, status: "CANCELLED" } : null);
    } catch (error: any) {
      setError(error.message);
    }
  };

  const handleDownloadTicket = () => {
    // Trigger PDF download
    window.open(`/api/ticket/${order.id}/download`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {order.business.logo_url ? (
              <img src={order.business.logo_url} alt={order.business.name} className="w-8 h-8 rounded-lg" />
            ) : (
              <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center text-white font-bold">
                NC
              </div>
            )}
            <div>
              <h1 className="font-semibold text-gray-900">{order.business.name}</h1>
              <p className="text-xs text-gray-500">{order.items[0]?.item?.name || 'Pedido'}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            {/* Connection status */}
            <div className={clsx('w-2 h-2 rounded-full', isConnected ? 'bg-green-500' : 'bg-red-500')} />
            {/* Install PWA button */}
            <button className="p-2 text-gray-500 hover:text-gray-700" aria-label="Instalar app">
              <Smartphone className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto px-4 py-6 pb-24">
        {/* QR Code Section */}
        <section className="mb-6">
          <div className="card p-6 text-center">
            <div className="mb-4">
              <QRCode
                value={order.qr_token}
                size={200}
                level="H"
                includeMargin={true}
                bgColor="#FFFFFF"
                fgColor="#000000"
              />
            </div>
            <p className="text-sm text-gray-600 mb-2">Escanea este código en el local</p>
            <p className="text-xs text-gray-400 font-mono">{order.qr_token.slice(0, 8)}...{order.qr_token.slice(-8)}</p>
          </div>
        </section>

        {/* Status Badge */}
        <section className="mb-6">
          <div className="flex items-center justify-center gap-2">
            <StatusIcon className={clsx('w-5 h-5', statusConfig.color)} />
            <span className={clsx('badge font-medium px-4 py-2', statusConfig.bgColor, statusConfig.color)}>
              {statusConfig.label}
            </span>
          </div>
          
          {/* Countdown for active orders */}
          {['RESERVED', 'AT_COUNTER', 'PAID', 'IN_TRANSIT'].includes(order.status) && timeLeft > 0 && (
            <div className="mt-3 text-center">
              <div className="flex items-center justify-center gap-1 text-sm text-gray-600">
                <Clock className="w-4 h-4" />
                <span>Expira en: <span className="font-mono font-semibold text-primary-600">{formatTimeLeft(timeLeft)}</span></span>
              </div>
            </div>
          )}
          
          {/* Expired notice */}
          {isExpired && (
            <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg text-center text-red-700 text-sm">
              <AlertCircle className="w-4 h-4 inline mr-1" />
              Este pedido ha expirado. El stock ha sido liberado.
            </div>
          )}
        </section>

        {/* Order Details */}
        <section className="mb-6">
          <div className="card overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-100">
              <h2 className="font-semibold text-gray-900">Detalles del Pedido</h2>
            </div>
            <div className="divide-y divide-gray-100">
              {order.items.map((item: any, index: number) => (
                <div key={index} className="px-4 py-3 flex items-center gap-3">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 truncate">{item.item?.name || item.name}</p>
                    <p className="text-sm text-gray-500">Cantidad: {item.quantity} × {formatMoney(item.unit_price, order.currency)}</p>
                  </div>
                  <p className="font-semibold text-gray-900">{formatMoney(item.total_price, order.currency)}</p>
                </div>
              ))}
              <div className="px-4 py-3 bg-gray-50 flex justify-between items-center">
                <span className="font-medium text-gray-700">Subtotal</span>
                <span className="font-semibold text-gray-900">{formatMoney(order.base_price, order.currency)}</span>
              </div>
              {order.delivery_fee > 0 && (
                <div className="px-4 py-2 flex justify-between items-center text-sm text-gray-600">
                  <span>Envío</span>
                  <span>{formatMoney(order.delivery_fee, order.currency)}</span>
                </div>
              )}
              <div className="px-4 py-3 border-t border-gray-200 flex justify-between items-center">
                <span className="font-bold text-gray-900">Total</span>
                <span className="text-xl font-bold text-primary-600">{formatMoney(order.final_price, order.currency)}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Delivery Info */}
        {order.delivery_type === 'DELIVERY' && order.delivery_address && (
          <section className="mb-6">
            <div className="card p-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-gray-900">Entrega a domicilio</p>
                  <p className="text-sm text-gray-600">{order.delivery_address}</p>
                  {order.delivery_notes && (
                    <p className="text-xs text-gray-500 mt-1">{order.delivery_notes}</p>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Actions */}
        <section className="mb-6 space-y-3">
          {canCancel && (
            <button
              onClick={handleCancel}
              className="btn-danger w-full"
              disabled={isLoading}
            >
              <X className="w-4 h-4 mr-2" />
              Cancelar Pedido
            </button>
          )}
          
          {!isTerminal && (
            <button
              onClick={handleDownloadTicket}
              className="btn-outline w-full"
            >
              <Download className="w-4 h-4 mr-2" />
              Descargar Ticket PDF
            </button>
          )}
          
          {isTerminal && (
            <button
              onClick={handleDownloadTicket}
              className="btn-primary w-full"
            >
              <Download className="w-4 h-4 mr-2" />
              Descargar Comprobante
            </button>
          )}
        </section>

        {/* Chat Section */}
        <section className="mb-6">
          <button
            onClick={() => setChatOpen(!chatOpen)}
            className="btn-ghost w-full justify-start"
          >
            <MessageSquare className={clsx('w-5 h-5 mr-2', chatOpen ? 'text-primary-600' : 'text-gray-500')} />
            <span>Chat con tu gestor</span>
            {chatOpen ? <span className="ml-auto">Cerrar</span> : <span className="ml-auto">Abrir</span>}
          </button>

          {chatOpen && (
            <div className="mt-4 card overflow-hidden">
              <div className="h-64 overflow-y-auto p-4 space-y-3 divide-y divide-gray-100">
                {messages.length === 0 ? (
                  <p className="text-center text-gray-500 text-sm">No hay mensajes aún</p>
                ) : (
                  messages.map((msg: any, idx: number) => (
                    <div key={idx} className={clsx('flex gap-2', msg.sender_id === order.customer_id ? 'flex-row-reverse' : '')}>
                      <div className={clsx('max-w-[70%] px-3 py-2 rounded-2xl', msg.sender_id === order.customer_id ? 'bg-primary-100 rounded-br-none' : 'bg-gray-100 rounded-bl-none')}>
                        <p className="text-sm">{msg.content}</p>
                        <p className="text-xs text-gray-500 mt-1 text-right">{format(new Date(msg.created_at), 'HH:mm')}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
              <div className="border-t border-gray-100 p-3">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter' && newMessage.trim()) { console.log('Send message:', newMessage); setNewMessage(''); } }}
                    placeholder="Escribe un mensaje..."
                    className="input flex-1"
                  />
                  <button
                    onClick={() => { if (newMessage.trim()) { console.log("Send message:", newMessage); setNewMessage(""); } }}
                    disabled={!newMessage.trim()}
                    className="btn-primary"
                  >
                    Enviar
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* History Prompt */}
        {showHistoryPrompt && !isTerminal && (
          <section className="mb-6 p-4 bg-primary-50 border border-primary-200 rounded-xl">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary-100 flex items-center justify-center flex-shrink-0">
                <Smartphone className="w-5 h-5 text-primary-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">¿Quieres ver todo tu historial?</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Valida tu número con un código OTP y accede a todos tus pedidos, 
                  tickets PDF y facturas de cualquier negocio de la red.
                </p>
                <button className="btn-primary mt-3" onClick={() => router.push('/history')}>
                  Ver mi historial
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Order Timeline */}
        <section>
          <h3 className="font-semibold text-gray-900 mb-3">Seguimiento</h3>
          <div className="card overflow-hidden">
            <div className="divide-y divide-gray-100">
              {order.events?.slice().reverse().map((event: any, idx: number) => (
                <div key={idx} className="px-4 py-3 flex items-start gap-3">
                  <div className={clsx('w-2 h-2 rounded-full mt-2 flex-shrink-0', 
                    event.to_status === 'COMPLETED' ? 'bg-emerald-500' :
                    event.to_status === 'CANCELLED' ? 'bg-red-500' :
                    event.to_status === 'EXPIRED' ? 'bg-gray-400' :
                    'bg-primary-500'
                  )} />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">{getStatusLabel(event.to_status)}</span>
                      <span className="text-xs text-gray-500">{format(new Date(event.created_at), 'dd/MM/yyyy HH:mm', { locale: es })}</span>
                    </div>
                    {event.note && <p className="text-sm text-gray-600 mt-1">{event.note}</p>}
                    {event.actor_role && (
                      <p className="text-xs text-gray-400 mt-1">Por: {event.actor_role}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Install Banner */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 px-4 pb-8">
        <div className="max-w-md mx-auto">
          <button className="btn-secondary w-full py-3">
            <Smartphone className="w-5 h-5 mr-2" />
            Instalar NEXORED en tu pantalla de inicio
          </button>
        </div>
      </div>
    </div>
  );
}

function formatMoney(minorUnits: number, currency: string): string {
  const symbols: Record<string, string> = { CUP: '₱', USD: '$', EUR: '€', MLC: 'MLC' };
  const symbol = symbols[currency] || currency;
  return `${symbol}${(minorUnits / 100).toFixed(2)}`;
}

function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    RESERVED: 'Reservado',
    AT_COUNTER: 'En Mostrador',
    PAID: 'Pagado',
    IN_TRANSIT: 'En Camino',
    COMPLETED: 'Completado',
    CANCELLED: 'Cancelado',
    EXPIRED: 'Expirado',
  };
  return labels[status] || status;
}



// Skeleton component
function TicketSkeleton() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-md mx-auto px-4 py-3">
          <div className="animate-pulse h-8 bg-gray-200 rounded w-32"></div>
        </div>
      </header>
      <main className="max-w-md mx-auto px-4 py-6 space-y-6">
        <div className="animate-pulse">
          <div className="h-64 bg-gray-200 rounded-xl"></div>
        </div>
        <div className="animate-pulse h-12 bg-gray-200 rounded-xl"></div>
        <div className="animate-pulse space-y-3">
          <div className="h-20 bg-gray-200 rounded-xl"></div>
          <div className="h-20 bg-gray-200 rounded-xl"></div>
        </div>
        <div className="animate-pulse h-48 bg-gray-200 rounded-xl"></div>
      </main>
    </div>
  );
}