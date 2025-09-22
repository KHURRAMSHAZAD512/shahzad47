import "./globals.css";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ultra Elegant Portfolio",
  description: "A VIP style portfolio made with Next.js 15 & TailwindCSS",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {/* Navbar */}
        <nav className="sticky top-0 z-50 bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-700 text-white shadow-2xl">
          <div className="max-w-6xl mx-auto flex justify-between items-center p-6">
            <h1 className="text-2xl font-extrabold glow-text">🌟 My VIP Portfolio</h1>
            <div className="space-x-8 text-lg font-medium">
              <Link href="/" className="hover:text-yellow-300">Home</Link>
              <Link href="/about" className="hover:text-yellow-300">About</Link>
              <Link href="/contact" className="hover:text-yellow-300">Contact</Link>
            </div>
          </div>
        </nav>

        <main className="max-w-6xl mx-auto p-10">{children}</main>

        {/* Footer */}
        <footer className="bg-gradient-to-r from-indigo-700 to-purple-700 text-white text-center p-6 mt-12 rounded-t-2xl shadow-inner">
          <p className="font-medium">© 2025 Khurram | Built with ❤️ in Next.js</p>
        </footer>
      </body>
    </html>
  );
}
