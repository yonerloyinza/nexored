'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { MapPin, Navigation, Clock, AlertTriangle, Loader2, ArrowLeft, MessageCircle } from 'lucide-react';
import { TripMap } from '@/components/TripMap';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3010';

export default function PassengerTrackPage() {
  const params = useParams();
  const router = useRouter();
  const tripId = params.tripId as string;

  const [trip, setTrip] = useState<any>(null);
  const [location, setLocation] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchTrip();
    const interval = setInterval(fetchLocation, 5000);
    return () => clearInterval(interval);
  }, [tripId]);

  const fetchTrip = async () => {
    try {
      setIsLoading(true);
      const res = await fetch(`${API_URL}/api/v1/trips/${tripId}`);
      if (!res.ok) throw new Error('Viaje no encontrado');
      const data = await res.json();
      setTrip(data.data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchLocation = async () => {
    try {
      const res = await fetch(`${API_URL}/api/v1/gps/trips/${tripId}`);
      if (res.ok) {
        const data = await res.json();
        setLocation(data.data);
      }
    } catch {
      // Silently fail - will retry
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary-600" />
      </div>
    );
  }

  if (error || !trip) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <AlertTriangle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h1 className="text-xl font-bold text-gray-900 mb-2">Viaje no encontrado</h1>
          <button onClick={() => router.back()} className="btn-primary mt-4">
            <ArrowLeft className="w-4 h-4 mr-2" /> Volver
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center gap-3">
          <button onClick={() => router.back()} className="p-2 -ml-2">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-semibold text-gray-900">{trip.origin_name} → {trip.destination_name}</h1>
            <p className="text-xs text-gray-500">Tracking en vivo</p>
          </div>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 py-6 space-y-4">
        {/* Map Placeholder */}
        <div className="card overflow-hidden">
          <div className="h-64 bg-gray-100 flex items-center justify-center relative">
            {location ? (
              <div className="text-center">
                <MapPin className="w-12 h-12 text-primary-600 mx-auto mb-2" />
                <p className="text-sm text-gray-600">
                  {location.lat?.toFixed(4)}, {location.lng?.toFixed(4)}
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Actualizado: {location.updatedAt ? new Date(location.updatedAt).toLocaleTimeString('es-CU') : 'N/A'}
                </p>
                <p className="text-xs text-gray-400">Fuente: {location.source}</p>
              </div>
            ) : (
              <div className="text-center">
                <Navigation className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-500">Esperando ubicación del ómnibus...</p>
              </div>
            )}
          </div>
        </div>

        {/* Trip Status */}
        <div className="card p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-gray-900">Estado del Viaje</h2>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
              trip.status === 'IN_TRANSIT' ? 'bg-blue-100 text-blue-700' :
              trip.status === 'BOARDING' ? 'bg-amber-100 text-amber-700' :
              trip.status === 'FINISHED' ? 'bg-green-100 text-green-700' :
              'bg-gray-100 text-gray-700'
            }`}>
              {trip.status}
            </span>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Salida</span>
              <span className="font-medium">{new Date(trip.departure_time).toLocaleString('es-CU')}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Capacidad</span>
              <span className="font-medium">{trip.total_capacity} cupos</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Chófer</span>
              <span className="font-medium">{trip.driver?.full_name || 'N/A'}</span>
            </div>
          </div>
        </div>

        {/* Stops Timeline */}
        {trip.stops && trip.stops.length > 0 && (
          <div className="card p-4">
            <h2 className="font-semibold text-gray-900 mb-3">Paradas</h2>
            <div className="space-y-3">
              {trip.stops.map((stop: any, idx: number) => (
                <div key={stop.id} className="flex items-start gap-3">
                  <div className={`w-3 h-3 rounded-full mt-1.5 flex-shrink-0 ${
                    stop.actual_arrival ? 'bg-green-500' : 'bg-gray-300'
                  }`} />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{stop.stop_name}</p>
                    {stop.estimated_arrival && (
                      <p className="text-xs text-gray-500">
                        Est: {new Date(stop.estimated_arrival).toLocaleTimeString('es-CU')}
                        {stop.actual_arrival && ` | Real: ${new Date(stop.actual_arrival).toLocaleTimeString('es-CU')}`}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Chat Button */}
        <button
          onClick={() => router.push(`/passenger/chat/${tripId}`)}
          className="btn-outline w-full"
        >
          <MessageCircle className="w-4 h-4 mr-2" /> Chat con tripulación
        </button>
      </main>
    </div>
  );
}