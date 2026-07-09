// src/app/auth/verify-email/page.tsx
'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import { apiRequest } from '@/lib/api';

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  // const router = useRouter();
  const token = searchParams.get('token');

  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('');

  useEffect(() => {
  const verify = async () => {
    try {
      const res = await apiRequest<{ message: string }>(
        "/auth/verify-email",
        {
          method: "POST",
          body: JSON.stringify({ token }),
        }
      );

      setStatus("success");
      setMessage(res.message ?? "Email berhasil diverifikasi!");
    } catch (err: unknown) {
      setStatus("error");

      if (err instanceof Error) {
        setMessage(err.message);
      } else {
        setMessage(
          "Token verifikasi tidak valid atau sudah kedaluwarsa."
        );
      }
    }
  };

  verify();
}, [token]);

  if (status === 'loading') {
    return (
      <div className="text-center py-8">
        <Loader2 className="w-12 h-12 text-[#CCFF00] animate-spin mx-auto mb-4" />
        <h3 className="text-lg font-bold">Memverifikasi Email Anda...</h3>
        <p className="text-xs text-gray-400 mt-1">Mohon tunggu sebentar.</p>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="text-center py-6">
        <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
        <h3 className="text-lg font-bold text-red-400">Verifikasi Gagal</h3>
        <p className="text-xs text-gray-300 mt-2 mb-6">{message}</p>
        <Link
          href="/auth/register"
          className="inline-block w-full py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-colors text-sm"
        >
          Kembali ke Daftar
        </Link>
      </div>
    );
  }

  return (
    <div className="text-center py-6">
      <CheckCircle2 className="w-16 h-16 text-[#CCFF00] mx-auto mb-4 animate-bounce" />
      <h3 className="text-lg font-bold">Email Terverifikasi!</h3>
      <p className="text-xs text-gray-300 mt-2 mb-6">{message}</p>
      <Link
        href="/auth/login"
        className="inline-block w-full py-3 bg-[#CCFF00] hover:bg-[#b8e600] text-black font-bold rounded-xl transition-colors text-sm"
      >
        Login Sekarang
      </Link>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div className="text-center py-8"><Loader2 className="w-8 h-8 animate-spin mx-auto text-[#CCFF00]" /></div>}>
      <VerifyEmailContent />
    </Suspense>
  );
}