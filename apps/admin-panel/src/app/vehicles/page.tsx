'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, RefreshCw, Truck, Star } from 'lucide-react';
import { vehiclesApi } from '@/lib/api';

interface Vehicle {
  id: string;
  plate_number: string;
  model_name: string;
  total_capacity: number;
  has_ac: boolean;
  avg_rating: number;
  total_reviews: number;
}

export default function VehiclesPage() {
  const router = useRouter();
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await vehiclesApi.list();
      setVehicles(data.data || []);
    } catch (err: any) {
      setError(err.message || 'Error al cargar vehículos');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestión de Vehículos</h1>
          <p className="text-sm text-gray-500 mt-1">Administra la flota de ómnibus</p>
        </div>
        <div className="flex gap-2">
          <button onClick={fetchVehicles} disabled={isLoading} className="btn-outline py-2">
            <RefreshCw className={`w-4 h-4 mr-1 ${isLoading ? 'animate-spin' : ''}`} />
            Actualizar
          </button>
          <button className="btn-primary">+ Registrar</button>
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-primary-600" />
        </div>
      ) : error ? (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">{error}</div>
      ) : vehicles.length === 0 ? (
        <div className="text-center py-12">
          <Truck className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-lg font-semibold text-gray-900 mb-2">No hay vehículos registrados</h2>
          <button className="btn-primary">Registrar primer vehículo</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {vehicles.map((vehicle) => (
            <div key={vehicle.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-gray-900">{vehicle.plate_number}</h3>
                <span className={`px-2 py-1 rounded-full text-xs ${vehicle.has_ac ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}>
                  {vehicle.has_ac ? 'AC' : 'Sin AC'}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-3">{vehicle.model_name}</p>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div>
                  <p className="text-lg font-bold text-gray-900">{vehicle.total_capacity}</p>
                  <p className="text-xs text-gray-500">Capacidad</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-gray-900">{vehicle.total_reviews}</p>
                  <p className="text-xs text-gray-500">Viajes</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-gray-900">⭐ {vehicle.avg_rating.toFixed(1)}</p>
                  <p className="text-xs text-gray-500">Rating</p>
                </div>
              </div>
              <div className="flex gap-2 mt-3">
                <button className="btn-outline flex-1 py-1 text-xs">Editar</button>
                <button className="btn-ghost flex-1 py-1 text-xs">Ver viajes</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}