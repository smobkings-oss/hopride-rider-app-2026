import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "HopRide | A2B Rides - Instant & Scheduled Rides",
  description: "Premium local ride-hailing for NW Ohio. Hop on for instant rides or schedule ahead. Tesla fleet. Better for drivers and riders.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${geist.className} bg-black text-white antialiased`}>
        <header className="border-b border-gold/20 sticky top-0 z-50 bg-black/80 backdrop-blur-md">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold gold-text">
              HopRide
            </Link>
            <nav className="flex gap-6 text-sm">
              <Link href="/book" className="hover:text-gold transition">Book Ride</Link>
              <Link href="/rides" className="hover:text-gold transition">My Rides</Link>
              <Link href="/login" className="px-4 py-2 border border-gold/50 rounded-lg hover:bg-gold/10 transition">Sign In</Link>
            </nav>
          </div>
        </header>
        <main className="min-h-[calc(100vh-80px)]">
          {children}
        </main>
        <footer className="border-t border-gold/20 py-8 text-center text-sm text-gray-500">
          <p>© 2026 A2B Rides / HopRide. Serving NW Ohio. Driver-first. Premium for riders.</p>
        </footer>
      </body>
    </html>
  );
}
