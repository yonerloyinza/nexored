const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3010';

async function fetchWithAuth(endpoint: string, options: RequestInit = {}) {
  const token = typeof window !== 'undefined' ? localStorage.getItem('admin_token') : null;

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: { code: 'UNKNOWN', message: 'Request failed' } }));
    throw new Error(error.error?.message || `HTTP ${response.status}`);
  }

  return response.json();
}

// Trips API
export const tripsApi = {
  list: (params?: { status?: string; take?: number; cursor?: string }) => {
    const qs = new URLSearchParams();
    if (params?.status) qs.set('status', params.status);
    if (params?.take) qs.set('take', params.take.toString());
    if (params?.cursor) qs.set('cursor', params.cursor);
    return fetchWithAuth(`/api/v1/trips?${qs.toString()}`);
  },

  get: (tripId: string) => fetchWithAuth(`/api/v1/trips/${tripId}`),

  create: (data: any) =>
    fetchWithAuth('/api/v1/trips', {
      method: 'POST',
      headers: { 'Idempotency-Key': crypto.randomUUID() },
      body: JSON.stringify(data),
    }),

  update: (tripId: string, data: any) =>
    fetchWithAuth(`/api/v1/trips/${tripId}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),

  start: (tripId: string) =>
    fetchWithAuth(`/api/v1/trips/${tripId}/start`, { method: 'POST' }),

  finish: (tripId: string) =>
    fetchWithAuth(`/api/v1/trips/${tripId}/finish`, { method: 'POST' }),

  getCapacity: (tripId: string) =>
    fetchWithAuth(`/api/v1/trips/${tripId}/capacity`),
};

// Agents API
export const agentsApi = {
  listLinks: (params?: { agentId?: string; isActive?: boolean }) => {
    const qs = new URLSearchParams();
    if (params?.agentId) qs.set('agentId', params.agentId);
    if (params?.isActive !== undefined) qs.set('isActive', params.isActive.toString());
    return fetchWithAuth(`/api/v1/agents/links?${qs.toString()}`);
  },

  getMyTrips: (params?: { status?: string; take?: number; cursor?: string }) => {
    const qs = new URLSearchParams();
    if (params?.status) qs.set('status', params.status);
    if (params?.take) qs.set('take', params.take.toString());
    if (params?.cursor) qs.set('cursor', params.cursor);
    return fetchWithAuth(`/api/v1/agents/me/trips?${qs.toString()}`);
  },

  createLink: (data: any) =>
    fetchWithAuth('/api/v1/agents/links', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};

// Vehicles API
export const vehiclesApi = {
  list: () => fetchWithAuth('/api/v1/trips/vehicles'),
};

// Commissions API
export const commissionsApi = {
  getSummary: () => fetchWithAuth('/api/v1/commissions/me'),
  list: (params?: { tripId?: string; status?: string; take?: number }) => {
    const qs = new URLSearchParams();
    if (params?.tripId) qs.set('tripId', params.tripId);
    if (params?.status) qs.set('status', params.status);
    if (params?.take) qs.set('take', params.take.toString());
    return fetchWithAuth(`/api/v1/commissions/me/list?${qs.toString()}`);
  },
};

// Utilities
export function handleApiError(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  return 'An unexpected error occurred';
}