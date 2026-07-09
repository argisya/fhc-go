// src/app/auth/layout.tsx
import React from 'react';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0A0A0B] text-white flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Neon Glow Effects */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#CCFF00]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-[#FF5722]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Glassmorphism Card Wrapper */}
      <div className="w-full max-w-md bg-white/[0.03] border border-white/10 backdrop-blur-xl rounded-2xl p-8 shadow-2xl relative z-10">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-black tracking-wider uppercase bg-gradient-to-r from-[#CCFF00] to-[#FF5722] bg-clip-text text-transparent">
            Project FHC
          </h1>
          <p className="text-sm text-gray-400 mt-1">Modern Social Health Platform</p>
        </div>
        {children}
      </div>
    </div>
  );
}