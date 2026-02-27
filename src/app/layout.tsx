import type { Metadata } from 'next';
import { Inter, Space_Mono, DotGothic16 } from 'next/font/google';
import Link from 'next/link';
import './globals.css';
import { ByteEffect } from '@/components/ui/ByteEffect';
import { Navbar } from '@/components/layout/Navbar';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const spaceMono = Space_Mono({ weight: ['400', '700'], subsets: ['latin'], variable: '--font-mono' });
const dotGothic = DotGothic16({ weight: '400', subsets: ['latin'], variable: '--font-dot' });

export const metadata: Metadata = {
  title: 'Kalkulator Kriptografi Klasik',
  description: 'Implementasi Vigenere, Affine, Playfair, Hill, dan Enigma Cipher',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${inter.variable} ${spaceMono.variable} ${dotGothic.variable} font-sans min-h-screen flex flex-col antialiased bg-[#ececec] text-[#111] relative z-0`}>
        <ByteEffect />

        {/* Hidden Watermark */}
        <div className="fixed inset-0 z-[-5] pointer-events-none overflow-hidden flex flex-wrap content-start text-[6rem] md:text-[10rem] font-black leading-none select-text break-normal text-transparent selection:bg-[#111] selection:text-[#ececec]">
          {Array(30).fill("fayyadh's original ").join("")}
        </div>

        {/* Top Navbar */}
        <Navbar />

        {/* Main Content Area framed by grid lines */}
        <div className="flex-1 flex max-w-[1400px] w-full mx-auto border-l border-r border-[#ccc]">
          <main className="flex-1 flex flex-col min-w-0">
            {children}
          </main>
        </div>

        {/* Footer */}
        <footer className="border-t border-[#ccc] bg-[#ececec]">
          <div className="max-w-[1400px] mx-auto py-6 px-8 border-l border-r border-[#ccc] text-sm text-gray-500 font-mono text-center">
            <p>
              Program dibuat untuk memenuhi tugas Implementasi Algoritma Kriptografi Klasik Semester Genap 2025/2026. 
            </p>
            <p>
              Dibuat oleh: Fayyadh M Habibie
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
