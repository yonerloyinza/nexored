'use client';

import { useEffect, useState } from 'react';

interface TripMapProps {
  tripId: string;
  lat?: number;
  lng?: number;
  center?: [number, number];
  zoom?: number;
}

export function TripMap({ tripId, lat, lng, center = [23.1367, -82.3589], zoom = 12 }: TripMapProps) {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (lat !== undefined && lng !== undefined) {
      setLocation({ lat, lng });
    }
  }, [lat, lng]);

  // Simulated map with OpenStreetMap embed
  const mapCenter = location ? [location.lng, location.lat] : center;

  return (
    <div className="w-full h-64 rounded-xl overflow-hidden bg-gray-100 relative">
      {isLoading && (
        <div className="absolute inset-0 bg-white/80 flex items-center justify-center z-10">
          <div className="animate-pulse text-gray-500">Cargando mapa...</div>
        </div>
      )}

      {/* OpenStreetMap Embed (no API key needed) */}
      <iframe
        title="Mapa de viaje"
        className="w-full h-full border-0"
        src={`https://www.openstreetmap.org/export/embed.html?bbox=${mapCenter[0] - 0.01},${mapCenter[1] - 0.01},${mapCenter[0] + 0.01},${mapCenter[1] + 0.01}&layer=mapnik&marker=${mapCenter[1]},${mapCenter[0]}`}
        loading="lazy"
      />

      {/* GPS info overlay */}
      {location && (
        <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1 text-xs text-gray-700">
          <span className="font-mono">{location.lat.toFixed(4)}, {location.lng.toFixed(4)}</span>
        </div>
      )}
    </div>
  );
}