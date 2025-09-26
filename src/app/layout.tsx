import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Retro Site",
  description: "A retro styled Next.js site",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <header className="bg-teal-400 text-red-600 font-bold text-center py-4">
          <nav className="flex justify-center space-x-8">
            <Link href="/" className="hover:underline">Home</Link>
            <Link href="/about" className="hover:underline">About</Link>
            <Link href="/contact" className="hover:underline">Contact</Link>
          </nav>
        </header>
        {children}
        <footer className="bg-yellow-400 text-red-600 text-center py-4 border-t-4 border-dashed border-red-600">
          <p>&copy; 2025 Retro Site</p>
        </footer>
      </body>
    </html>
  );
}
