'use client';

import { useState } from 'react';
import { saveContact } from './actions'; // Pastikan file actions.ts sudah kamu buat

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // PROSES KIRIM DATA ASLI KE SUPABASE
      await saveContact(formData);
      setSubmitted(true);
    } catch (error) {
      console.error("Gagal kirim:", error);
      alert("Waduh, pesan gagal terkirim. Cek kembali koneksi atau RLS Policy Supabase kamu!");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-slate-950 min-h-screen flex items-center justify-center px-6">
        <div className="max-w-md w-full bg-slate-900 border border-slate-800 p-10 rounded-3xl text-center shadow-2xl animate-in fade-in zoom-in duration-300">
          <div className="w-20 h-20 bg-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
            ✓
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Pesan Terkirim!</h2>
          <p className="text-slate-400 mb-8">Terima kasih. Tim kami akan segera membalas pesan Anda melalui email.</p>
          <button 
            onClick={() => {
              setSubmitted(false);
              setFormData({ name: '', email: '', message: '' });
            }}
            className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all"
          >
            Kirim Pesan Lain
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-950 text-white min-h-screen py-20 px-6">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16">
        
        {/* Info Section */}
        <div className="space-y-8">
          <h1 className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            Hubungi Kami
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed">
            Punya ide proyek atau sekadar ingin menyapa? Kami selalu terbuka untuk diskusi teknologi dan kolaborasi baru.
          </p>

          <div className="space-y-6 pt-4">
            <div className="flex items-center gap-4">
              <span className="p-3 bg-slate-900 rounded-lg">📍</span>
              <div>
                <p className="text-sm text-slate-500 uppercase tracking-widest font-bold">Lokasi</p>
                <p className="text-white">Bekasi Regency, West Java, Indonesia</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="p-3 bg-slate-900 rounded-lg">📧</span>
              <div>
                <p className="text-sm text-slate-500 uppercase tracking-widest font-bold">Email</p>
                <p className="text-white">halo@startupkamu.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form Section */}
        <div className="bg-slate-900 border border-slate-800 p-8 md:p-10 rounded-3xl shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Nama Lengkap</label>
              <input 
                required
                type="text"
                value={formData.name}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                placeholder="Masukkan nama Anda"
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Alamat Email</label>
              <input 
                required
                type="email"
                value={formData.email}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                placeholder="nama@email.com"
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Pesan</label>
              <textarea 
                required
                rows={4}
                value={formData.message}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
                placeholder="Apa yang bisa kami bantu?"
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              />
            </div>
            <button 
              disabled={isSubmitting}
              type="submit"
              className="w-full py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-700 text-white rounded-xl font-bold text-lg transition-all shadow-lg shadow-blue-600/20 active:scale-95"
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  Mengirim...
                </span>
              ) : 'Kirim Pesan Sekarang'}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
