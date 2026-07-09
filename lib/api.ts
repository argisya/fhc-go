// lib/api.ts
const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001';

// Interface standar respons error dari NestJS
interface NestErrorResponse {
  message?: string | string[];
  error?: string;
  statusCode?: number;
}

export async function apiRequest<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const url = `${BASE_URL}${endpoint}`;
  
  // Ambil token dari localStorage jika berada di environment browser
  const token = typeof window !== 'undefined' ? localStorage.getItem('fhc_access_token') : null;

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options?.headers,
  };

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    });

    const data: unknown = await response.json();

    if (!response.ok) {
      const errorData = data as NestErrorResponse;
      
      // Menangani kasus di mana pesan error dari class-validator berupa array
      const errorMessage = Array.isArray(errorData.message)
        ? errorData.message[0]
        : errorData.message || 'Terjadi kesalahan pada server.';
        
      throw new Error(errorMessage);
    }

    return data as T;
  } catch (error: unknown) {
    if (error instanceof Error) {
      throw new Error(error.message);
    }
    throw new Error('Gagal terhubung ke server Backend FHC.');
  }
}