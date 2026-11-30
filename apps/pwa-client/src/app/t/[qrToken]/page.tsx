'use client';

import { Suspense } from 'react';
import { TicketPageContent } from './TicketPageContent';

export const metadata = {
  title: 'Tu Pedido - NEXORED',
  description: 'Ver tu pedido, QR, tracking y chatear con tu gestor',
};

export default function TicketPage({
  params,
}: {
  params: Promise<{ qrToken: string }>;
}) {
  return (
    <main className="min-h-screen bg-gray-50">
      <Suspense fallback={<div className="min-h-screen bg-gray-50 flex items-center justify-center"><div className="animate-pulse">Cargando...</div></div>}>
        <TicketPageContent params={params} />
      </Suspense>
    </main>
  );
}