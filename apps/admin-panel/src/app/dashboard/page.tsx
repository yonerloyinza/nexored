'use client';

import { useState, useEffect } from 'react';
import { RefreshCw, Loader2, Users, Truck, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { tripsApi, agentsApi } from '@/lib/api';

interface Metric {
  title: string;
  value: string;
  trend: string;
  icon: React.ReactNode;
  color: string;
}

export default function DashboardPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [metrics, setMetrics] = useState<Metric[]>([]);
  const [recentTrips, setRecentTrips] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const tripsData = await tripsApi.list({ take: 5 });
      const trips = tripsData.data || [];

      setRecentTrips(trips);

      const activeTrips = trips.filter((t: any) => t.status === 'IN_TRANSIT').length;
      const totalPassengers = trips.reduce((sum: number, t: any) => sum + (t._count?.bookings || 0), 0);
      const freeSeats = trips.reduce((sum: number, t: any) => sum + (t.total_capacity - (t._count?.bookings || 0)), 0);

      setMetrics([
        { title: 'Viajes Activos', value: activeTrips.toString(), trend: '+1', icon: <Truck className="w-6 h-6" />, color: 'text-blue-600' },
        { title: 'Pasajeros', value: totalPassengers.toString(), trend: '+8', icon: <Users className="w-6 h-6" />, color: 'text-green-600' },
        { title: 'Cupos Libres', value: freeSeats.toString(), trend: '-3', icon: <Clock className="w-6 h-6" />, color: 'text-amber-600' },
        { title: 'Estado General', value: 'OK', trend: 'Operativo', icon: <CheckCircle className="w-6 h-6" />, color: 'text-emerald-600' },
      ]);
    } catch (err: any) {
      setError(err.message || 'Error al cargar dashboard');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-primary-600" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm flex items-center gap-2">
        <AlertCircle className="w-4 h-4" />
        {error}
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard en Vivo</h1>
          <p className="text-sm text-gray-500 mt-1">Vista general de tu operación de transporte</p>
        </div>
        <button onClick={fetchDashboard} className="btn-outline py-2">
          <RefreshCw className="w-4 h-4 mr-1" />
          Actualizar
        </button>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {metrics.map((metric, idx) => (
          <div key={idx} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-500">{metric.title}</span>
              <span className={metric.color}>{metric.icon}</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
            <p className="text-xs text-green-600 mt-1">{metric.trend}</p>
          </div>
        ))}
      </div>

      {/* Map Placeholder */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-3">Mapa en Vivo</h2>
        <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
          <p className="text-gray-500">Mapa de ómnibus en tiempo real (integrar Mapbox/Leaflet)</p>
        </div>
      </div>

      {/* Recent Trips */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-900 mb-3">Viajes Recientes</h2>
        {recentTrips.length === 0 ? (
          <p className="text-gray-500 text-sm">No hay viajes aún</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-2 text-gray-500 font-medium">Ruta</th>
                <th className="text-left py-2 text-gray-500 font-medium">Chófer</th>
                <th className="text-left py-2 text-gray-500 font-medium">Estado</th>
                <th className="text-left py-2 text-gray-500 font-medium">Ocupación</th>
                <th className="text-left py-2 text-gray-500 font-medium">Salida</th>
              </tr>
            </thead>
            <tbody>
              {recentTrips.map((trip, idx) => (
                <tr key={idx} className="border-b border-gray-100">
                  <td className="py-2 font-medium">
                    {trip.origin_name} → {trip.destination_name}
                  </td>
                  <td className="py-2">{trip.driver?.full_name || 'N/A'}</td>
                  <td className="py-2">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      trip.status === 'IN_TRANSIT' ? 'bg-blue-100 text-blue-700' :
                      trip.status === 'BOARDING' ? 'bg-amber-100 text-amber-700' :
                      trip.status === 'FINISHED' ? 'bg-green-100 text-green-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {trip.status}
                    </span>
                  </td>
                  <td className="py-2">
                    {trip._count?.bookings || 0} / {trip.total_capacity}
                  </td>
                  <td className="py-2">
                    {trip.departure_time ? new Date(trip.departure_time).toLocaleTimeString('es-CU') : 'N/A'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}