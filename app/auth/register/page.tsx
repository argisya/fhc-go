// app/auth/register/page.tsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, Lock, Loader2, ArrowRight, CheckCircle2 } from 'lucide-react';
import { apiRequest } from '@/lib/api';

interface RegisterResponse {
  message: string;
  userId: string;
}

export default function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await apiRequest<RegisterResponse>('/api/v1/auth/register', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      
      setSuccessMessage(res.message);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Registrasi gagal. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  if (successMessage) {
    return (
      <div className="text-center py-6 animate-fade-in">
        <CheckCircle2 className="w-16 h-16 text-[#CCFF00] mx-auto mb-4 animate-bounce" />
        <h2 className="text-xl font-bold mb-2 text-white">Registrasi Berhasil!</h2>
        <p className="text-sm text-gray-300 mb-6">{successMessage}</p>
        
        <div className="p-3 bg-white/5 border border-white/10 rounded-xl mb-6 text-xs text-gray-400 text-left">
          💡 <span className="text-[#CCFF00] font-semibold">Tips Dev MVP:</span> Karena sistem email SMTP belum aktif, cek terminal Backend NestJS Anda untuk menyalin token verifikasi acak!
        </div>

        <Link
          href="/auth/login"
          className="inline-block w-full py-3 bg-[#CCFF00] text-black font-bold rounded-xl text-center hover:bg-[#b8e600] transition-colors"
        >
          Ke Halaman Login
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-1 text-white">Buat Akun Baru</h2>
      <p className="text-xs text-gray-400 mb-6">Mulai perjalanan hidup sehat Anda hari ini</p>

      {error && (
        <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-xs flex items-center space-x-2">
          <span>⚠️</span>
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-gray-300 mb-1">Email</label>
          <div className="relative">
            <Mail className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@email.com"
              className="w-full bg-black/40 border border-white/10 rounded-xl px-10 py-3 text-sm text-white focus:outline-none focus:border-[#CCFF00] transition-colors"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-300 mb-1">Password</label>
          <div className="relative">
            <Lock className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimal 8 karakter"
              className="w-full bg-black/40 border border-white/10 rounded-xl px-10 py-3 text-sm text-white focus:outline-none focus:border-[#CCFF00] transition-colors"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full mt-2 py-3 bg-[#CCFF00] hover:bg-[#b8e600] text-black font-bold rounded-xl flex items-center justify-center space-x-2 transition-all shadow-lg shadow-[#CCFF00]/10 disabled:opacity-50 cursor-pointer"
        >
          {loading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <>
              <span>Daftar Sekarang</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      <p className="text-center text-xs text-gray-400 mt-6">
        Sudah punya akun?{' '}
        <Link href="/auth/login" className="text-[#CCFF00] hover:underline font-medium">
          Masuk di sini
        </Link>
      </p>
    </div>
  );
}