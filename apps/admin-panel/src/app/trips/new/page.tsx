export default function NewTripPage() {
  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <a href="/trips" className="text-gray-500 hover:text-gray-700">← Volver</a>
        <h1 className="text-2xl font-bold text-gray-900">Crear Nuevo Viaje</h1>
      </div>

      <div className="max-w-2xl space-y-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Ruta y Horario</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Origen</label>
              <input type="text" className="input" placeholder="Ej: Holguín" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Destino</label>
              <input type="text" className="input" placeholder="Ej: La Habana" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Fecha de salida</label>
                <input type="date" className="input" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Hora de salida</label>
                <input type="time" className="input" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Precio base (CUP)</label>
              <input type="number" className="input" placeholder="120000" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Vehículo y Capacidad</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Vehículo</label>
              <select className="input">
                <option>ABC-123 (Yutong, 44 cupos)</option>
                <option>DEF-456 (Yutong, 40 cupos)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Capacidad total</label>
              <input type="number" className="input" placeholder="44" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Ayudante/Cobrador (opcional)</label>
              <select className="input">
                <option>Ninguno</option>
                <option>Pedro Ramírez</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Paradas</h2>
          <div className="space-y-3">
            {[
              { order: 1, name: 'Holguín (Terminal)', time: '06:00' },
              { order: 2, name: 'Las Tunas', time: '08:30' },
              { order: 3, name: 'Camagüey', time: '11:00' },
              { order: 4, name: 'La Habana (Terminal)', time: '18:00' },
            ].map((stop, idx) => (
              <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center font-bold">{stop.order}</span>
                <span className="flex-1 text-sm">{stop.name}</span>
                <span className="text-xs text-gray-500">{stop.time}</span>
                <button className="text-red-500 hover:text-red-700 text-xs">✕</button>
              </div>
            ))}
            <button className="btn-outline w-full py-2 text-sm">+ Agregar parada</button>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Agentes y Comisiones</h2>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <span className="text-sm font-medium">María González (N1)</span>
              <span className="text-xs text-gray-500">15% comisión</span>
              <button className="ml-auto text-red-500 hover:text-red-700 text-xs">✕</button>
            </div>
            <button className="btn-outline w-full py-2 text-sm">+ Vincular agente</button>
          </div>
        </div>

        <div className="flex gap-3">
          <button className="btn-primary flex-1 py-3">Crear Viaje</button>
          <button className="btn-outline flex-1 py-3">Guardar borrador</button>
        </div>
      </div>
    </div>
  );
}