'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, RefreshCw, Users, CheckCircle, Clock } from 'lucide-react';
import { agentsApi, tripsApi } from '@/lib/api';

interface AgentLink {
  id: string;
  agent: { id: string; full_name: string; phone?: string; avg_rating?: number };
  parent: { id: string; full_name: string };
  hierarchy_level: number;
  default_comm_type: string;
  default_comm_value: number;
}

export default function AgentsPage() {
  const router = useRouter();
  const [links, setLinks] = useState<AgentLink[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchAgents();
  }, []);

  const fetchAgents = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await agentsApi.listLinks();
      setLinks(data.data || []);
    } catch (err: any) {
      setError(err.message || 'Error al cargar agentes');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Red de Agentes</h1>
          <p className="text-sm text-gray-500 mt-1">Gestiona la red N:M de agentes y comisiones</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={fetchAgents}
            disabled={isLoading}
            className="btn-outline py-2"
          >
            <RefreshCw className={`w-4 h-4 mr-1 ${isLoading ? 'animate-spin' : ''}`} />
            Actualizar
          </button>
          <button
            onClick={() => router.push('/agents/new')}
            className="btn-primary"
          >
            + Vincular Agente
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
      ) : links.length === 0 ? (
        <div className="text-center py-12">
          <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-lg font-semibold text-gray-900 mb-2">No hay agentes vinculados</h2>
          <p className="text-gray-500 mb-4">Vincula tu primer agente para empezar a vender cupos</p>
          <button onClick={() => router.push('/agents/new')} className="btn-primary">
            Vincular primer agente
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Agente</th>
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Nivel</th>
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Comisión</th>
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Rating</th>
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {links.map((link) => (
                <tr key={link.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div>
                      <p className="font-medium">{link.agent.full_name}</p>
                      <p className="text-xs text-gray-500">{link.agent.phone || 'N/A'}</p>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-700">
                      N{link.hierarchy_level}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    {link.default_comm_type} - {link.default_comm_value}
                  </td>
                  <td className="py-3 px-4">
                    ⭐ {link.agent.avg_rating || 5.0}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex gap-1">
                      <button className="text-blue-600 hover:text-blue-800 text-xs">Ver</button>
                      <button className="text-red-600 hover:text-red-800 text-xs">Desvincular</button>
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