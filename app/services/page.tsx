// app/services/page.tsx

export default function ServicesPage() {
  const services = [
    {
      title: "Web Development",
      description: "Membangun website modern yang cepat, responsif, dan SEO-friendly menggunakan teknologi terbaru seperti Next.js dan React.",
      icon: "🌐",
      features: ["Custom Web Apps", "E-Commerce", "Admin Dashboards"]
    },
    {
      title: "UI/UX Design",
      description: "Menciptakan desain antarmuka yang intuitif dan pengalaman pengguna yang memuaskan untuk meningkatkan konversi bisnis.",
      icon: "🎨",
      features: ["User Research", "Wireframing", "Prototyping"]
    },
    {
      title: "QA & Testing",
      description: "Memastikan produk digital Anda bebas bug dengan pengujian manual dan otomatis menggunakan Selenium & Katalon.",
      icon: "🛡️",
      features: ["Automation Test", "Manual Testing", "Performance Audit"]
    },
    {
      title: "Data Analytics",
      description: "Mengubah data mentah menjadi wawasan bisnis yang berharga melalui visualisasi data dan laporan BI yang interaktif.",
      icon: "📊",
      features: ["Business Intelligence", "SQL Querying", "Looker Studio"]
    }
  ];

  return (
    <div className="bg-slate-950 text-white min-h-screen py-20 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            Layanan Kami
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Kami menyediakan solusi teknologi komprehensif untuk membantu bisnis Anda tumbuh dan beradaptasi di era digital yang cepat.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group p-8 bg-slate-900 border border-slate-800 rounded-3xl hover:border-blue-500/50 transition-all duration-300 shadow-xl"
            >
              <div className="text-4xl mb-6 group-hover:scale-110 transition-transform duration-300 inline-block">
                {service.icon}
              </div>
              <h2 className="text-2xl font-bold mb-4 group-hover:text-blue-400 transition-colors">
                {service.title}
              </h2>
              <p className="text-slate-400 leading-relaxed mb-6">
                {service.description}
              </p>
              
              {/* Feature Tags */}
              <div className="flex flex-wrap gap-2">
                {service.features.map((feature, fIndex) => (
                  <span 
                    key={fIndex}
                    className="px-3 py-1 bg-slate-800 text-xs font-semibold text-blue-400 rounded-full border border-slate-700"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action Sederhana */}
        <div className="mt-20 p-10 bg-blue-600 rounded-3xl text-center shadow-2xl shadow-blue-600/20">
          <h2 className="text-3xl font-bold mb-4">Siap untuk Memulai Proyek Anda?</h2>
          <p className="text-blue-100 mb-8 max-w-xl mx-auto">
            Konsultasikan kebutuhan teknologi bisnis Anda secara gratis dengan tim ahli kami hari ini.
          </p>
          <a 
            href="/contact" 
            className="inline-block px-8 py-3 bg-white text-blue-600 font-bold rounded-full hover:bg-slate-100 transition-colors"
          >
            Hubungi Kami Sekarang
          </a>
        </div>

      </div>
    </div>
  );
}