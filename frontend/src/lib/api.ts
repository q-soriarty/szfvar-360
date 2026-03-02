const API_BASE = import.meta.env.VITE_API_URL || '/api';

/** API endpoint eleresi utak */
export const ENDPOINTS = {
  checkpoints: `${API_BASE}/checkpoints`,
  panoramas: `${API_BASE}/panoramas`,
  links: `${API_BASE}/links`,
  upload: `${API_BASE}/upload`,
  auth: `${API_BASE}/auth/login`,
} as const;

/** Altalanos fetch wrapper auth tamogatassal */
export async function apiFetch<T>(
  url: string,
  options: RequestInit = {}
): Promise<T> {
  const token = localStorage.getItem('admin_token');

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...((options.headers as Record<string, string>) || {}),
  };

  // Don't set Content-Type for FormData (file uploads)
  if (options.body instanceof FormData) {
    delete (headers as Record<string, string>)['Content-Type'];
  }

  const response = await fetch(url, { ...options, headers });

  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

/** GET request */
export function apiGet<T>(url: string): Promise<T> {
  return apiFetch<T>(url);
}

/** POST request */
export function apiPost<T>(url: string, data: unknown): Promise<T> {
  return apiFetch<T>(url, {
    method: 'POST',
    body: data instanceof FormData ? data : JSON.stringify(data),
  });
}

/** PUT request */
export function apiPut<T>(url: string, data: unknown): Promise<T> {
  return apiFetch<T>(url, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

/** DELETE request */
export function apiDelete<T>(url: string): Promise<T> {
  return apiFetch<T>(url, { method: 'DELETE' });
}
