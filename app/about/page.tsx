// app/about/page.tsx

export default function AboutPage() {
  return (
    <div className="bg-slate-950 text-white min-h-screen py-20 px-6">
      <div className="max-w-5xl mx-auto">
        
        {/* Header Section */}
        <section className="text-center mb-20">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            Tentang Perusahaan Kami
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Didirikan dengan semangat inovasi, kami adalah tim yang berdedikasi untuk mentransformasi ide-ide digital menjadi kenyataan yang berdampak.
          </p>
        </section>

        {/* Vision & Mission Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <div className="p-8 bg-slate-900 border border-slate-800 rounded-2xl">
            <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mb-6">
              <span className="text-blue-400 text-2xl font-bold">V</span>
            </div>
            <h2 className="text-2xl font-bold mb-4 text-white">Visi Kami</h2>
            <p className="text-slate-400 leading-relaxed">
              Menjadi mitra teknologi terpercaya yang mendorong inklusi digital dan pertumbuhan ekonomi melalui solusi perangkat lunak yang cerdas dan berkelanjutan.
            </p>
          </div>

          <div className="p-8 bg-slate-900 border border-slate-800 rounded-2xl">
            <div className="w-12 h-12 bg-emerald-600/20 rounded-lg flex items-center justify-center mb-6">
              <span className="text-emerald-400 text-2xl font-bold">M</span>
            </div>
            <h2 className="text-2xl font-bold mb-4 text-white">Misi Kami</h2>
            <ul className="text-slate-400 space-y-3">
              <li className="flex items-start">
                <span className="text-emerald-400 mr-2">✔</span> 
                Menghadirkan produk berkualitas tinggi dengan pengalaman pengguna yang luar biasa.
              </li>
              <li className="flex items-start">
                <span className="text-emerald-400 mr-2">✔</span> 
                Mendukung ekosistem startup lokal untuk bersaing di kancah global.
              </li>
              <li className="flex items-start">
                <span className="text-emerald-400 mr-2">✔</span> 
                Terus berinovasi menggunakan teknologi terbaru (Next.js, AI, dan Cloud).
              </li>
            </ul>
          </div>
        </div>

        {/* Story Section */}
        <div className="p-10 bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-3xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-3xl rounded-full"></div>
          <h2 className="text-3xl font-bold mb-6">Perjalanan Kami</h2>
          <div className="prose prose-invert max-w-none text-slate-400 leading-relaxed">
            <p className="mb-4">
              Berawal dari sebuah garasi kecil di Bekasi pada tahun 2024, perusahaan kami tumbuh dari komunitas pengembang independen menjadi agensi desain dan pengembangan produk yang diakui.
            </p>
            <p>
              Kami percaya bahwa setiap baris kode yang kami tulis memiliki potensi untuk mengubah cara dunia bekerja. Hari ini, kami telah membantu puluhan klien dari berbagai industri untuk mendigitalkan impian mereka.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}