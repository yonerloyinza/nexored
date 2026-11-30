export default function NewAgentPage() {
  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <a href="/agents" className="text-gray-500 hover:text-gray-700">← Volver</a>
        <h1 className="text-2xl font-bold text-gray-900">Vincular Agente</h1>
      </div>

      <div className="max-w-2xl space-y-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Datos del Agente</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Buscar agente</label>
              <input type="text" className="input" placeholder="Nombre o teléfono" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nivel en jerarquía</label>
              <select className="input">
                <option>N1 - Agente Principal</option>
                <option>N2 - Subagente</option>
                <option>N3 - Sub-subagente</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Agente padre</label>
              <select className="input">
                <option>Ninguno (N1 directo del chófer)</option>
                <option>María González (N1)</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Comisiones</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de comisión</label>
              <select className="input">
                <option>Fija (monto por pasaje)</option>
                <option>Porcentaje (% del precio)</option>
                <option>Por tramos (tiered)</option>
                <option>Híbrido (fijo + %)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Valor de comisión</label>
              <input type="number" className="input" placeholder="500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Comisión por encomienda</label>
              <input type="number" className="input" placeholder="200" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Cede a subagentes</label>
              <input type="number" className="input" placeholder="300" />
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <button className="btn-primary flex-1 py-3">Vincular Agente</button>
          <button className="btn-outline flex-1 py-3">Cancelar</button>
        </div>
      </div>
    </div>
  );
}