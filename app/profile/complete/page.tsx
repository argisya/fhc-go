'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  User, Calendar, Ruler, Weight,
  ArrowRight, ArrowLeft, Loader2, CheckCircle2 
} from 'lucide-react';
import { apiRequest } from '@/lib/api';

export default function ProfileCompletionPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // State Form Data
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    gender: 'MALE', // "MALE" | "FEMALE"
    birthDate: '',
    weight: '',     // kg
    height: '',     // cm
    activityLevel: 'MODERATE', // "SEDENTARY" | "LIGHT" | "MODERATE" | "ACTIVE" | "VERY_ACTIVE"
    fitnessGoal: 'MAINTAIN',   // "LOSE_WEIGHT" | "MAINTAIN" | "GAIN_MUSCLE"
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.birthDate) {
      setError('Harap lengkapi nama depan dan tanggal lahir.');
      return;
    }
    setError(null);
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Konversi string angka ke Float sebelum dikirim ke NestJS
      if (!formData.weight || !formData.height) {
        setError("Berat dan tinggi badan wajib diisi.");
        setLoading(false);
        return;
      }

      const payload = {
        ...formData,
        weight: parseFloat(formData.weight),
        height: parseFloat(formData.height),
      };

      await apiRequest('/users/profile/complete', {
        method: 'POST',
        body: JSON.stringify(payload),
      });

      // Redirect ke Dashboard utama setelah profil lengkap
      router.push('/dashboard');
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Gagal menyimpan profil. Silakan coba lagi.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-white flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Neon Glow Effects */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#CCFF00]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-[#FF5722]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Glassmorphism Card Wrapper */}
      <div className="w-full max-w-xl bg-white/[0.03] border border-white/10 backdrop-blur-xl rounded-2xl p-8 shadow-2xl relative z-10">
        
        {/* Progress Bar & Header */}
        <div className="mb-6">
          <div className="flex justify-between items-center text-xs text-gray-400 mb-2">
            <span>Langkah {step} dari 2</span>
            <span className="text-[#CCFF00] font-semibold">
              {step === 1 ? 'Informasi Pribadi' : 'Metrik Kesehatan & Target'}
            </span>
          </div>
          <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
            <div 
              className="bg-gradient-to-r from-[#CCFF00] to-[#FF5722] h-full transition-all duration-300"
              style={{ width: step === 1 ? '50%' : '100%' }}
            />
          </div>
        </div>

        <h1 className="text-2xl font-black text-white mb-1">Lengkapi Profil Anda</h1>
        <p className="text-xs text-gray-400 mb-6">
          Data ini digunakan untuk menghitung kebutuhan kalori (TDEE & BMR) secara presisi.
        </p>

        {error && (
          <div className="mb-6 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-xs">
            {error}
          </div>
        )}

        {/* ================= LANGKAH 1: INFORMASI PRIBADI ================= */}
        {step === 1 && (
          <form onSubmit={handleNextStep} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1">Nama Depan *</label>
                <div className="relative">
                  <User className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={(e) => handleChange('firstName', e.target.value)}
                    placeholder="Budi"
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-10 py-3 text-sm text-white focus:outline-none focus:border-[#CCFF00] transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1">Nama Belakang</label>
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => handleChange('lastName', e.target.value)}
                  placeholder="Santoso"
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#CCFF00] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">Jenis Kelamin</label>
              <div className="grid grid-cols-2 gap-3">
                {['MALE', 'FEMALE'].map((gender) => (
                  <button
                    type="button"
                    key={gender}
                    onClick={() => handleChange('gender', gender)}
                    className={`py-3 rounded-xl border text-sm font-medium flex items-center justify-center space-x-2 transition-all ${
                      formData.gender === gender
                        ? 'bg-[#CCFF00]/10 border-[#CCFF00] text-[#CCFF00]'
                        : 'bg-black/40 border-white/10 text-gray-400 hover:border-white/30'
                    }`}
                  >
                    <span>{gender === 'MALE' ? 'Laki-laki' : 'Perempuan'}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">Tanggal Lahir *</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
                <input
                  type="date"
                  required
                  value={formData.birthDate}
                  onChange={(e) => handleChange('birthDate', e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-10 py-3 text-sm text-white focus:outline-none focus:border-[#CCFF00] transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-6 py-3 bg-[#CCFF00] hover:bg-[#b8e600] text-black font-bold rounded-xl flex items-center justify-center space-x-2 transition-all shadow-lg shadow-[#CCFF00]/10"
            >
              <span>Lanjut Ke Metrik Fisik</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {/* ================= LANGKAH 2: METRIK FISIK & TARGET ================= */}
        {step === 2 && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1">Berat Badan (kg) *</label>
                <div className="relative">
                  <Weight className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={formData.weight}
                    onChange={(e) => handleChange('weight', e.target.value)}
                    placeholder="65.5"
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-10 py-3 text-sm text-white focus:outline-none focus:border-[#FF5722] transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1">Tinggi Badan (cm) *</label>
                <div className="relative">
                  <Ruler className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
                  <input
                    type="number"
                    required
                    value={formData.height}
                    onChange={(e) => handleChange('height', e.target.value)}
                    placeholder="170"
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-10 py-3 text-sm text-white focus:outline-none focus:border-[#FF5722] transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Tingkat Aktivitas (Input untuk TDEE) */}
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">Tingkat Aktivitas Harian</label>
              <select
                value={formData.activityLevel}
                onChange={(e) => handleChange('activityLevel', e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#FF5722] transition-colors"
              >
                <option value="SEDENTARY" className="bg-[#0A0A0B]">Jarang bergerak / Kerja kantoran (Sedentary)</option>
                <option value="LIGHT" className="bg-[#0A0A0B]">Aktivitas ringan (Olahraga 1-3 hari/minggu)</option>
                <option value="MODERATE" className="bg-[#0A0A0B]">Aktivitas sedang (Olahraga 3-5 hari/minggu)</option>
                <option value="ACTIVE" className="bg-[#0A0A0B]">Sangat aktif (Olahraga berat 6-7 hari/minggu)</option>
                <option value="VERY_ACTIVE" className="bg-[#0A0A0B]">Atlet / Pekerja fisik berat (Very Active)</option>
              </select>
            </div>

            {/* Fitness Goal */}
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">Target Kebugaran Anda</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'LOSE_WEIGHT', label: 'Turun Berat' },
                  { id: 'MAINTAIN', label: 'Pertahankan' },
                  { id: 'GAIN_MUSCLE', label: 'Tambah Otot' },
                ].map((goal) => (
                  <button
                    type="button"
                    key={goal.id}
                    onClick={() => handleChange('fitnessGoal', goal.id)}
                    className={`py-3 px-2 rounded-xl border text-xs font-medium transition-all ${
                      formData.fitnessGoal === goal.id
                        ? 'bg-[#FF5722]/10 border-[#FF5722] text-[#FF5722]'
                        : 'bg-black/40 border-white/10 text-gray-400 hover:border-white/30'
                    }`}
                  >
                    {goal.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex space-x-3 mt-6">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-1/3 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl flex items-center justify-center space-x-2 transition-all text-sm"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Kembali</span>
              </button>
              
              <button
                type="submit"
                disabled={loading}
                className="w-2/3 py-3 bg-[#FF5722] hover:bg-[#e04815] text-white font-bold rounded-xl flex items-center justify-center space-x-2 transition-all shadow-lg shadow-[#FF5722]/10 disabled:opacity-50 text-sm"
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <span>Simpan & Masuk Dashboard</span>
                    <CheckCircle2 className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}