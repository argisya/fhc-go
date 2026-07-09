// app/auth/verify-email/page.tsx
'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import { apiRequest } from '@/lib/api';

interface VerifyResponse {
  message: string;
}

function VerifyEmailContent() {
  // 1️⃣ SEMUA HOOKS WAJIB DIDEKLARASIKAN DI PALING ATAS
  const searchParams = useSearchParams();
  const token = searchParams.get('token');

  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('');

  // 2️⃣ USE-EFFECT TETAP DIPANGGIL DI ATAS (Sebelum ada return JSX apapun)
  useEffect(() => {
    // Jika token tidak ada di URL, hentikan eksekusi efek TANPA memanggil setState
    if (!token) return;

    let isMounted = true;

    const verifyToken = async () => {
      try {
        const res = await apiRequest<VerifyResponse>('/auth/verify-email', {
          method: 'POST',
          body: JSON.stringify({ token }),
        });
        
        if (isMounted) {
          setStatus('success');
          setMessage(res.message);
        }
      } catch (err: unknown) {
        if (isMounted) {
          setStatus('error');
          setMessage(
            err instanceof Error ? err.message : 'Token verifikasi tidak valid atau sudah kedaluwarsa.'
          );
        }
      }
    };

    verifyToken();

    return () => {
      isMounted = false;
    };
  }, [token]);

  // 3️⃣ BAGIAN RENDER UI ( CONDITIONAL RENDERING )
  // Karena semua Hooks sudah selesai dipanggil di atas, sekarang kita aman untuk melakukan return!

  // Jika token tidak ada sejak awal, langsung tampilkan UI Error
  if (!token) {
    return (
      <div className="text-center py-6 animate-fade-in">
        <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
        <h3 className="text-lg font-bold text-red-400">Verifikasi Gagal</h3>
        <p className="text-xs text-gray-300 mt-2 mb-6">
          Token verifikasi tidak ditemukan di dalam URL.
        </p>
        <Link
          href="/auth/register"
          className="inline-block w-full py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-colors text-sm text-center"
        >
          Daftar Ulang
        </Link>
      </div>
    );
  }

  // Jika sedang memproses API (loading)
  if (status === 'loading') {
    return (
      <div className="text-center py-8">
        <Loader2 className="w-12 h-12 text-[#CCFF00] animate-spin mx-auto mb-4" />
        <h3 className="text-lg font-bold text-white">Memverifikasi Email...</h3>
        <p className="text-xs text-gray-400 mt-1">Mohon tunggu sebentar.</p>
      </div>
    );
  }

  // Jika proses verifikasi API gagal (error)
  if (status === 'error') {
    return (
      <div className="text-center py-6 animate-fade-in">
        <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
        <h3 className="text-lg font-bold text-red-400">Verifikasi Gagal</h3>
        <p className="text-xs text-gray-300 mt-2 mb-6">{message}</p>
        <Link
          href="/auth/register"
          className="inline-block w-full py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-colors text-sm text-center"
        >
          Daftar Ulang
        </Link>
      </div>
    );
  }

  // Jika verifikasi API berhasil (success)
  return (
    <div className="text-center py-6 animate-fade-in">
      <CheckCircle2 className="w-16 h-16 text-[#CCFF00] mx-auto mb-4 animate-bounce" />
      <h3 className="text-lg font-bold text-white">Email Terverifikasi!</h3>
      <p className="text-xs text-gray-300 mt-2 mb-6">{message}</p>
      <Link
        href="/auth/login"
        className="inline-block w-full py-3 bg-[#CCFF00] hover:bg-[#b8e600] text-black font-bold rounded-xl transition-colors text-sm text-center font-semibold shadow-lg shadow-[#CCFF00]/10"
      >
        Login Sekarang
      </Link>
    </div>
  );
}

// 4️⃣ PEMBUNGKUS SUSPENSE UNTUK COMPATIBILITY NEXT.JS 15
export default function VerifyEmailPage() {
  return (
    <Suspense 
      fallback={
        <div className="text-center py-8">
          <Loader2 className="w-8 h-8 animate-spin mx-auto text-[#CCFF00]" />
          <p className="text-xs text-gray-400 mt-2">Memuat halaman...</p>
        </div>
      }
    >
      <VerifyEmailContent />
    </Suspense>
  );
}