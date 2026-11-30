'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, RefreshCw } from 'lucide-react';
import { tripsApi } from '@/lib/api';

interface Trip {
  id: string;
  origin_name: string;
  destination_name: string;
  status: string;
  departure_time: string;
  total_capacity: number;
  driver?: { id: string; full_name: string };
  vehicle?: { plate_number: string; model_name: string };
  _count?: { bookings: number; parcels: number };
}

export default function TripsPage() {
  const router = useRouter();
  const [trips, setTrips] = useState<Trip[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await tripsApi.list({ take: 20 });
      setTrips(data.data || []);
    } catch (err: any) {
      setError(err.message || 'Error al cargar viajes');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestión de Viajes</h1>
          <p className="text-sm text-gray-500 mt-1">Administra todos los viajes de tu red</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={fetchTrips}
            disabled={isLoading}
            className="btn-outline py-2"
          >
            <RefreshCw className={`w-4 h-4 mr-1 ${isLoading ? 'animate-spin' : ''}`} />
            Actualizar
          </button>
          <button
            onClick={() => router.push('/trips/new')}
            className="btn-primary"
          >
            + Crear Viaje
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-primary-600" />
        </div>
      ) : error ? (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          {error}
        </div>
      ) : trips.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">No hay viajes aún</p>
          <button onClick={() => router.push('/trips/new')} className="btn-primary mt-4">
            Crear primer viaje
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Ruta</th>
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Chófer</th>
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Vehículo</th>
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Estado</th>
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Ocupación</th>
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Salida</th>
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {trips.map((trip) => (
                <tr key={trip.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium">
                    {trip.origin_name} → {trip.destination_name}
                  </td>
                  <td className="py-3 px-4">{trip.driver?.full_name || 'N/A'}</td>
                  <td className="py-3 px-4">{trip.vehicle?.plate_number || 'N/A'}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      trip.status === 'IN_TRANSIT' ? 'bg-blue-100 text-blue-700' :
                      trip.status === 'BOARDING' ? 'bg-amber-100 text-amber-700' :
                      trip.status === 'FINISHED' ? 'bg-green-100 text-green-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {trip.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    {trip._count?.bookings || 0} / {trip.total_capacity}
                  </td>
                  <td className="py-3 px-4">
                    {trip.departure_time ? new Date(trip.departure_time).toLocaleTimeString('es-CU') : 'N/A'}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex gap-1">
                      <button className="text-blue-600 hover:text-blue-800 text-xs">Ver</button>
                      {trip.status === 'IN_TRANSIT' && (
                        <button className="text-green-600 hover:text-green-800 text-xs">Finalizar</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}