import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'NEXORED Admin — Panel de Gestión',
  description: 'Panel de administración para gestores de viajes',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-gray-100">
        <div className="flex">
          {/* Sidebar */}
          <aside className="w-64 bg-white border-r border-gray-200 min-h-screen p-4">
            <div className="mb-8">
              <h1 className="text-xl font-bold text-gray-900">NEXORED</h1>
              <p className="text-xs text-gray-500">Admin Panel</p>
            </div>
            <nav className="space-y-1">
              {[
                { href: '/dashboard', icon: '📊', label: 'Dashboard' },
                { href: '/trips', icon: '🚌', label: 'Viajes' },
                { href: '/agents', icon: '👥', label: 'Agentes' },
                { href: '/vehicles', icon: '🚐', label: 'Vehículos' },
                { href: '/reports', icon: '📈', label: 'Reportes' },
                { href: '/settings', icon: '⚙️', label: 'Configuración' },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  <span>{item.icon}</span>
                  <span className="text-sm font-medium">{item.label}</span>
                </a>
              ))}
            </nav>
          </aside>

          {/* Main content */}
          <main className="flex-1 p-6">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}