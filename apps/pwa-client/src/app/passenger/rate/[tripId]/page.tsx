'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Star, Send, Loader2, ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3010';

const AVAILABLE_TAGS = ['Puntual', 'Amable', 'Limpio', 'Cómodo', 'Seguro', 'Profesional', 'Atento', 'Rápido'];

export default function PassengerRatingPage() {
  const params = useParams();
  const router = useRouter();
  const tripId = params.tripId as string;

  const [rating, setRating] = useState(0);
  const [selectedTags, setSelectedTags] = useState<Set<string>>(new Set());
  const [comment, setComment] = useState('');
  const [targetType, setTargetType] = useState<'DRIVER' | 'VEHICLE' | 'AGENT'>('DRIVER');
  const [targetId, setTargetId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [trip, setTrip] = useState<any>(null);

  useEffect(() => {
    fetchTrip();
  }, [tripId]);

  const fetchTrip = async () => {
    try {
      const res = await fetch(`${API_URL}/api/v1/trips/${tripId}`);
      if (res.ok) {
        const data = await res.json();
        setTrip(data.data);
        if (data.data?.driver_id) setTargetId(data.data.driver_id);
      }
    } catch {
      // Silently fail
    }
  };

  const toggleTag = (tag: string) => {
    const newTags = new Set(selectedTags);
    if (newTags.has(tag)) {
      newTags.delete(tag);
    } else {
      newTags.add(tag);
    }
    setSelectedTags(newTags);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) return;

    setIsSubmitting(true);
    setError(null);
    try {
      const res = await fetch(`${API_URL}/api/v1/reviews/trips/${tripId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetType,
          targetId,
          rating,
          tags: Array.from(selectedTags),
          comment: comment || undefined,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error?.message || 'Error al enviar calificación');
      }

      setSuccess(true);
    } catch (err: any) {
      setError(err.message || 'Error al enviar calificación');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="card p-8 text-center max-w-md">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">¡Gracias!</h1>
          <p className="text-gray-600 mb-6">Tu calificación ha sido enviada correctamente.</p>
          <button onClick={() => router.push('/passenger')} className="btn-primary">
            Volver a mis viajes
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center gap-3">
          <button onClick={() => router.back()} className="p-2 -ml-2">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-bold text-gray-900">Calificar Viaje</h1>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 py-6">
        {trip && (
          <div className="card p-4 mb-6">
            <p className="font-semibold text-gray-900">{trip.origin_name} → {trip.destination_name}</p>
            <p className="text-sm text-gray-500">{new Date(trip.departure_time).toLocaleDateString('es-CU')}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Target type selector */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">¿Qué quieres calificar?</label>
            <div className="flex gap-2">
              {(['DRIVER', 'VEHICLE', 'AGENT'] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setTargetType(type)}
                  className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                    targetType === type
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {type === 'DRIVER' ? 'Chófer' : type === 'VEHICLE' ? 'Vehículo' : 'Agente'}
                </button>
              ))}
            </div>
          </div>

          {/* Star rating */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Calificación</label>
            <div className="flex justify-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="p-1"
                >
                  <Star
                    className={`w-10 h-10 ${star <= rating ? 'text-amber-400 fill-amber-400' : 'text-gray-300'}`}
                  />
                </button>
              ))}
            </div>
            {rating > 0 && (
              <p className="text-center text-sm text-gray-500 mt-2">
                {rating === 1 ? 'Muy malo' : rating === 2 ? 'Malo' : rating === 3 ? 'Regular' : rating === 4 ? 'Bueno' : 'Excelente'}
              </p>
            )}
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Etiquetas (opcional)</label>
            <div className="flex flex-wrap gap-2">
              {AVAILABLE_TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                    selectedTags.has(tag)
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Comment */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Comentario (opcional)</label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="input"
              rows={3}
              placeholder="Cuéntanos tu experiencia..."
            />
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting || rating === 0}
            className="btn-primary w-full py-3"
          >
            {isSubmitting ? (
              <Loader2 className="w-5 h-5 animate-spin mx-auto" />
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" /> Enviar calificación
              </>
            )}
          </button>
        </form>
      </main>
    </div>
  );
}