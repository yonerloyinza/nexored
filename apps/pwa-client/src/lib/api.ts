const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

async function fetchWithAuth(endpoint: string, options: RequestInit = {}) {
  const token = typeof window !== 'undefined' ? (window as any).__accessToken || null : null;
  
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

// Public API (no auth required)
export const publicApi = {
  getTicket: (qrToken: string) => 
    fetchWithAuth(`/api/v1/public/tickets/${qrToken}`),
};

// Auth API
export const authApi = {
  login: (identifier: string, password: string, rememberMe = false) =>
    fetchWithAuth('/api/v1/auth/login', {
      method: 'POST',
      body: JSON.stringify({ identifier, password, rememberMe }),
    }),
  
  refresh: () => {
    return fetchWithAuth('/api/v1/auth/refresh', {
      method: 'POST',
    });
  },
  
  logout: () =>
    fetchWithAuth('/api/v1/auth/logout', { method: 'POST' }),
  
  requestOtp: (phone: string, purpose: 'login' | 'history_access' | 'phone_change') =>
    fetchWithAuth('/api/v1/auth/otp/request', {
      method: 'POST',
      body: JSON.stringify({ phone, purpose }),
    }),
  
  verifyOtp: (phone: string, code: string, purpose: 'login' | 'history_access' | 'phone_change') =>
    fetchWithAuth('/api/v1/auth/otp/verify', {
      method: 'POST',
      body: JSON.stringify({ phone, code, purpose }),
    }),
};

// Orders API (for customer)
export const customerApi = {
  getOrders: (cursor?: string) => {
    const params = new URLSearchParams();
    if (cursor) params.set('cursor', cursor);
    params.set('take', '20');
    return fetchWithAuth(`/api/v1/customer/orders?${params.toString()}`);
  },
  
  getOrderTicket: (orderId: string) =>
    fetchWithAuth(`/api/v1/customer/orders/${orderId}/ticket`),
};

// Chat API (for customer)
export const chatApi = {
  getThread: (orderId: string) =>
    fetchWithAuth(`/api/v1/businesses/${orderId}/chat`),
  
  sendMessage: (threadId: string, content: string, mediaUrl?: string) =>
    fetchWithAuth(`/api/v1/businesses/${threadId}/chat/threads/${threadId}/messages`, {
      method: 'POST',
      body: JSON.stringify({ content, mediaUrl }),
    }),
};

// Agent Landing API
export const agentLandingApi = {
  getPublic: (slug: string) =>
    fetchWithAuth(`/api/v1/agent-landings/public/${slug}`),
  
  create: (data: any) =>
    fetchWithAuth('/api/v1/agent-landings', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  
  getMy: () =>
    fetchWithAuth('/api/v1/agent-landings/me'),
  
  update: (landingId: string, data: any) =>
    fetchWithAuth(`/api/v1/agent-landings/${landingId}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
  
  delete: (landingId: string) =>
    fetchWithAuth(`/api/v1/agent-landings/${landingId}`, { method: 'DELETE' }),
  
  promoteItem: (landingId: string, data: any) =>
    fetchWithAuth(`/api/v1/agent-landings/${landingId}/promote`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  
  removePromotedItem: (landingId: string, promotedItemId: string) =>
    fetchWithAuth(`/api/v1/agent-landings/${landingId}/promote/${promotedItemId}`, { method: 'DELETE' }),
  
  getAppointments: (status?: string) => {
    const params = new URLSearchParams();
    if (status) params.set('status', status);
    return fetchWithAuth(`/api/v1/agent-landings/appointments?${params.toString()}`);
  },
  
  confirmAppointment: (appointmentId: string) =>
    fetchWithAuth(`/api/v1/agent-landings/appointments/${appointmentId}/confirm`, { method: 'POST' }),
  
  cancelAppointment: (appointmentId: string, reason: string) =>
    fetchWithAuth(`/api/v1/agent-landings/appointments/${appointmentId}/cancel`, {
      method: 'POST',
      body: JSON.stringify({ reason }),
    }),
  
  completeAppointment: (appointmentId: string) =>
    fetchWithAuth(`/api/v1/agent-landings/appointments/${appointmentId}/complete`, { method: 'POST' }),
};
export function handleApiError(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  return 'An unexpected error occurred';
}