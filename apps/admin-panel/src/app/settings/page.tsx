export default function SettingsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Configuración</h1>

      <div className="max-w-2xl space-y-6">
        {/* Business Settings */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Negocio</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nombre del negocio</label>
              <input type="text" className="input" defaultValue="Café Central" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Slug</label>
              <input type="text" className="input" defaultValue="cafe-central" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">TTL de reservas (minutos)</label>
              <input type="number" className="input" defaultValue="120" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Días de garantía de comisión</label>
              <input type="number" className="input" defaultValue="7" />
            </div>
            <button className="btn-primary">Guardar cambios</button>
          </div>
        </div>

        {/* Subscription */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Suscripción SaaS</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Plan actual</span>
              <span className="font-medium">Standard</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Tarifa mensual</span>
              <span className="font-medium">$29.00 USD</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Por pasajero</span>
              <span className="font-medium">$0.50 USD</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Saldo prepago</span>
              <span className="font-medium text-green-600">$150.00 USD</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Válido hasta</span>
              <span className="font-medium">2026-12-31</span>
            </div>
          </div>
          <button className="btn-outline mt-4">Cambiar plan</button>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Notificaciones</h2>
          <div className="space-y-3">
            {[
              { label: 'Notificaciones push', enabled: true },
              { label: 'Alertas de avería', enabled: true },
              { label: 'Alertas de terminal', enabled: true },
              { label: 'Resumen diario', enabled: false },
            ].map((setting, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <span className="text-sm text-gray-700">{setting.label}</span>
                <button className={`w-10 h-6 rounded-full transition-colors ${setting.enabled ? 'bg-blue-600' : 'bg-gray-300'}`}>
                  <div className={`w-4 h-4 rounded-full bg-white transition-transform ${setting.enabled ? 'translate-x-5' : 'translate-x-1'}`} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}