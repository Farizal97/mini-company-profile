// app/page.tsx
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="bg-slate-950 text-white min-h-[calc(100vh-64px)] flex flex-col justify-center items-center px-6 relative overflow-hidden">
      
      {/* Efek Background Glow (Aksen Startup Modern) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] -z-10" />

      <div className="max-w-4xl text-center space-y-8">
        {/* Badge Sederhana */}
        <div className="inline-block px-4 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-sm font-medium text-blue-400 animate-fade-in">
          🚀 Welcome to the Future of Innovation
        </div>

        {/* Hero Title */}
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
          Solusi Digital untuk <br />
          <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            Masa Depan Bisnis Anda
          </span>
        </h1>

        {/* Hero Description */}
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Kami membantu startup dan perusahaan membangun produk digital yang memukau, 
          cepat, dan berorientasi pada hasil. Mulai perjalanan transformasi Anda bersama kami.
        </p>

        {/* Call to Action (CTA) Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
          <Link 
            href="/services" 
            className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-bold text-lg transition-all hover:scale-105 shadow-lg shadow-blue-600/25"
          >
            Lihat Layanan Kami
          </Link>
          <Link 
            href="/team" 
            className="px-8 py-4 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white rounded-full font-bold text-lg transition-all"
          >
            Kenali Tim Kami
          </Link>
        </div>

        {/* Mini Stats (Social Proof) */}
        <div className="pt-16 grid grid-cols-2 md:grid-cols-3 gap-8 border-t border-slate-900">
          <div>
            <p className="text-2xl font-bold">100+</p>
            <p className="text-slate-500 text-sm">Proyek Selesai</p>
          </div>
          <div>
            <p className="text-2xl font-bold">50+</p>
            <p className="text-slate-500 text-sm">Klien Puas</p>
          </div>
          <div className="hidden md:block">
            <p className="text-2xl font-bold">24/7</p>
            <p className="text-slate-500 text-sm">Dukungan Teknis</p>
          </div>
        </div>
      </div>
    </div>
  );
}