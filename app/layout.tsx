// app/layout.tsx
import "./globals.css";
import Link from "next/link";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {/* Header/Navbar */}
        <nav className="p-5 bg-gray-900 text-white flex gap-5">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/services">Services</Link>
          <Link href="/team">Team</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        <main className="min-h-screen p-10">{children}</main>

        {/* Footer */}
        <footer className="p-5 bg-gray-100 text-center">
          © 2026 Startup Kamu - Built with Next.js
        </footer>
      </body>
    </html>
  );
}