'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, Save, Loader2 } from 'lucide-react';
import { tripsApi } from '@/lib/api';

export default function EditTripPage() {
  const router = useRouter();
  const params = useParams();
  const tripId = params.id as string;

  const [trip, setTrip] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchTrip();
  }, [tripId]);

  const fetchTrip = async () => {
    try {
      setIsLoading(true);
      const data = await tripsApi.get(tripId);
      setTrip(data.data);
    } catch (err: any) {
      setError(err.message || 'Error al cargar viaje');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setError(null);
    try {
      await tripsApi.update(tripId, trip);
      router.push('/trips');
    } catch (err: any) {
      setError(err.message || 'Error al guardar');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return <div className="flex justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-primary-600" /></div>;
  }

  if (!trip) {
    return <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">{error}</div>;
  }

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => router.back()} className="text-gray-500 hover:text-gray-700">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Editar Viaje</h1>
          <p className="text-sm text-gray-500 mt-1">{trip.origin_name} → {trip.destination_name}</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6 max-w-2xl">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Ruta y Horario</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Origen</label>
              <input
                type="text"
                className="input"
                value={trip.origin_name || ''}
                onChange={(e) => setTrip({ ...trip, origin_name: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Destino</label>
              <input
                type="text"
                className="input"
                value={trip.destination_name || ''}
                onChange={(e) => setTrip({ ...trip, destination_name: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Fecha de salida</label>
              <input
                type="datetime-local"
                className="input"
                value={trip.departure_time ? new Date(trip.departure_time).toISOString().slice(0, 16) : ''}
                onChange={(e) => setTrip({ ...trip, departure_time: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Precio base (CUP)</label>
              <input
                type="number"
                className="input"
                value={trip.base_price || 0}
                onChange={(e) => setTrip({ ...trip, base_price: parseInt(e.target.value) })}
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Estado</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Estado del viaje</label>
              <select
                className="input"
                value={trip.status || 'SCHEDULED'}
                onChange={(e) => setTrip({ ...trip, status: e.target.value })}
                disabled={trip.status === 'FINISHED' || trip.status === 'CANCELLED'}
              >
                <option value="SCHEDULED">Programado</option>
                <option value="BOARDING">Abordando</option>
                <option value="IN_TRANSIT">En tránsito</option>
                <option value="TERMINAL_STOP">Parada de terminal</option>
                <option value="FINISHED">Finalizado</option>
                <option value="CANCELLED">Cancelado</option>
              </select>
            </div>
          </div>
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
            {error}
          </div>
        )}

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={isSaving}
            className="btn-primary flex-1 py-3"
          >
            {isSaving ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : <><Save className="w-4 h-4 mr-2" /> Guardar</>}
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="btn-outline flex-1 py-3"
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}