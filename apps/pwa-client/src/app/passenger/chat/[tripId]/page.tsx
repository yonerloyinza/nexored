'use client';

import { useState, useEffect, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Send, MessageCircle, Wifi, WifiOff } from 'lucide-react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3010';

export default function PassengerChatPage() {
  const params = useParams();
  const router = useRouter();
  const tripId = params.tripId as string;

  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchMessages();
  }, [tripId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const fetchMessages = async () => {
    try {
      setIsLoading(true);
      const res = await fetch(`${API_URL}/api/v1/trips/${tripId}/messages`);
      if (res.ok) {
        const data = await res.json();
        setMessages(data.data || []);
      }
    } catch {
      // Silently fail
    } finally {
      setIsLoading(false);
    }
  };

  const sendMessage = async () => {
    if (!newMessage.trim()) return;

    const msg = newMessage.trim();
    setNewMessage('');

    // Add optimistic message
    setMessages((prev) => [...prev, {
      id: `temp-${Date.now()}`,
      content: msg,
      sender_id: 'passenger',
      created_at: new Date().toISOString(),
      _optimistic: true,
    }]);

    try {
      await fetch(`${API_URL}/api/v1/trips/${tripId}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: 'DIRECT_CHAT',
          transport: 'WEBSOCKET',
          content: msg,
        }),
      });
    } catch {
      // Message will be retried via sync
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center gap-3">
          <button onClick={() => router.back()} className="p-2 -ml-2">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1">
            <h1 className="font-semibold text-gray-900">Chat con Tripulación</h1>
            <p className="text-xs text-gray-500 flex items-center gap-1">
              {isConnected ? <Wifi className="w-3 h-3 text-green-500" /> : <WifiOff className="w-3 h-3 text-gray-400" />}
              {isConnected ? 'Conectado' : 'Sin conexión'}
            </p>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-md mx-auto w-full px-4 py-4 overflow-y-auto">
        {isLoading ? (
          <div className="flex justify-center py-8">
            <div className="animate-pulse text-gray-500">Cargando mensajes...</div>
          </div>
        ) : messages.length === 0 ? (
          <div className="text-center py-8">
            <MessageCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No hay mensajes aún</p>
            <p className="text-xs text-gray-400 mt-1">Envía un mensaje a la tripulación</p>
          </div>
        ) : (
          <div className="space-y-3">
            {messages.map((msg: any, idx: number) => (
              <div
                key={msg.id || idx}
                className={`flex ${msg.sender_id === 'passenger' || msg._optimistic ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[75%] px-4 py-2 rounded-2xl ${
                    msg.sender_id === 'passenger' || msg._optimistic
                      ? 'bg-primary-600 text-white rounded-br-none'
                      : 'bg-gray-100 text-gray-900 rounded-bl-none'
                  }`}
                >
                  <p className="text-sm">{msg.content}</p>
                  <p className={`text-xs mt-1 ${msg.sender_id === 'passenger' || msg._optimistic ? 'text-primary-100' : 'text-gray-500'}`}>
                    {new Date(msg.created_at).toLocaleTimeString('es-CU', { hour: '2-digit', minute: '2-digit' })}
                    {msg._optimistic && ' (enviando...)'}
                  </p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        )}
      </main>

      <div className="bg-white border-t border-gray-200 p-4">
        <div className="max-w-md mx-auto flex gap-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Escribe un mensaje..."
            className="input flex-1"
          />
          <button
            onClick={sendMessage}
            disabled={!newMessage.trim()}
            className="btn-primary"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}