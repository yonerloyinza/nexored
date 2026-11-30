'use client';

import { useState, useEffect } from 'react';
import { Loader2, RefreshCw, CheckCircle, Clock } from 'lucide-react';
import { commissionsApi } from '@/lib/api';

export default function ReportsPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [settlements, setSettlements] = useState<any[]>([]);
  const [summary, setSummary] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const [summaryData, listData] = await Promise.all([
        commissionsApi.getSummary(),
        commissionsApi.list({ take: 20 }),
      ]);
      setSummary(summaryData.data);
      setSettlements(listData.data?.items || []);
    } catch (err: any) {
      setError(err.message || 'Error al cargar reportes');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <div className="flex justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-primary-600" /></div>;
  }

  if (error) {
    return <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">{error}</div>;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reportes y Liquidaciones</h1>
          <p className="text-sm text-gray-500 mt-1">Comisiones y liquidaciones de agentes</p>
        </div>
        <button onClick={fetchReports} className="btn-outline py-2">
          <RefreshCw className="w-4 h-4 mr-1" />
          Actualizar
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-sm text-gray-500 mb-2 flex items-center gap-1">
            <Clock className="w-4 h-4" /> Comisiones Pendientes
          </h3>
          <p className="text-3xl font-bold text-gray-900">
            ${summary?.pending?.amount ? (summary.pending.amount / 100).toFixed(2) : '0.00'}
          </p>
          <p className="text-xs text-gray-400 mt-1">{summary?.pending?.count || 0} liquidaciones</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-sm text-gray-500 mb-2 flex items-center gap-1">
            <CheckCircle className="w-4 h-4" /> Comisiones Liquidadas
          </h3>
          <p className="text-3xl font-bold text-green-600">
            ${summary?.settled?.amount ? (summary.settled.amount / 100).toFixed(2) : '0.00'}
          </p>
          <p className="text-xs text-gray-400 mt-1">{summary?.settled?.count || 0} liquidaciones</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">Liquidaciones Recientes</h2>
        </div>
        {settlements.length === 0 ? (
          <p className="text-gray-500 text-sm p-4">No hay liquidaciones</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Monto</th>
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Método</th>
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Estado</th>
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Fecha</th>
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {settlements.map((settlement) => (
                <tr key={settlement.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium">
                    {(settlement.amount / 100).toFixed(2)} {settlement.currency}
                  </td>
                  <td className="py-3 px-4">{settlement.method}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      settlement.status === 'CONFIRMED' ? 'bg-green-100 text-green-700' :
                      settlement.status === 'MARKED_PAID' ? 'bg-blue-100 text-blue-700' :
                      'bg-amber-100 text-amber-700'
                    }`}>
                      {settlement.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    {new Date(settlement.requested_at).toLocaleDateString('es-CU')}
                  </td>
                  <td className="py-3 px-4">
                    {settlement.status === 'REQUESTED' && (
                      <button className="text-blue-600 hover:text-blue-800 text-xs">Marcar pagado</button>
                    )}
                    {settlement.status === 'MARKED_PAID' && (
                      <button className="text-green-600 hover:text-green-800 text-xs">Confirmar</button>
                    )}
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
