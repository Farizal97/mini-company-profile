// app/layout.tsx
import "./globals.css";
import Link from "next/link";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased bg-slate-950 text-white">
        {/* Navbar Modern - Transparan & Sticky */}
        <nav className="sticky top-0 z-50 flex items-center justify-between px-8 py-4 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
          <div className="text-xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            StartupKamu
          </div>
          <div className="flex gap-8 text-sm font-medium text-slate-300">
            <Link href="/" className="hover:text-blue-400 transition-colors">Home</Link>
            <Link href="/about" className="hover:text-blue-400 transition-colors">About</Link>
            <Link href="/services" className="hover:text-blue-400 transition-colors">Services</Link>
            <Link href="/team" className="hover:text-blue-400 transition-colors">Team</Link>
            <Link href="/contact" className="px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-all">
              Contact
            </Link>
          </div>
        </nav>

        {/* Content Area - Tanpa padding berlebih agar Hero Section bisa Full Width */}
        <main className="min-h-screen">
          {children}
        </main>

        {/* Footer Modern - Dark Mode */}
        <footer className="py-10 bg-slate-950 border-t border-slate-900 text-center text-slate-500 text-sm">
          <p>© 2026 Startup Kamu. Built with Next.js & Tailwind CSS.</p>
        </footer>
      </body>
    </html>
  );
}
