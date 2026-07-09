// src/lib/api.ts
const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001';

export async function apiRequest<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const url = `${BASE_URL}${endpoint}`;
  
  // Mengambil token dari localStorage (Untuk MVP Client-side)
  // Untuk keamanan lanjutan, gunakan HTTP-Only Cookie via Server Actions
  const token = typeof window !== 'undefined' ? localStorage.getItem('fhc_access_token') : null;

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options?.headers,
  };

  const response = await fetch(url, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Terjadi kesalahan pada sistem.');
  }

  return data;
}