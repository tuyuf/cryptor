import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex-1 flex flex-col justify-center px-6 py-12 md:py-0 md:px-16 lg:px-24">
      <div className="max-w-4xl space-y-8 md:space-y-12">
        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.1] font-dot tracking-tighter text-[#111]">
          KALKULATOR
          <br className="md:hidden" /> {/* Force break on mobile */}
          {' '}KRIPTOGRAFI KLASIK
          <br className="hidden lg:block" />
          {' '}BERBASIS WEB
        </h1>

        <div className="flex flex-col sm:flex-row items-center gap-6 pt-4">
          <Link
            href="/cipher/vigenere"
            className="w-full sm:w-auto px-8 py-4 bg-[#111] text-white font-mono text-sm uppercase tracking-widest hover:bg-[#333] transition-colors text-center"
          >
            Start Encrypting
          </Link>
          <div className="text-sm font-sans text-gray-600 max-w-md leading-relaxed">
            Menyediakan kalkulator Vigenere, Affine, Playfair, Hill, dan Enigma Cipher yang diimplementasikan secara manual.
          </div>
        </div>
      </div>

      {/* Decorative Grid items imitating the image bottom section */}
      <div className="mt-24 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 pt-8 border-t border-[#ccc]">
        {[
          ['VIGENERE', '/cipher/vigenere', 'Substitusi Abjad Majemuk'],
          ['AFFINE', '/cipher/affine', 'Modular Math Linear'],
          ['PLAYFAIR', '/cipher/playfair', 'Grid 5x5 Digraph'],
          ['HILL', '/cipher/hill', 'Aljabar Linear Matriks'],
          ['ENIGMA', '/cipher/enigma', 'Rotor Stepping Machine']
        ].map(([title, href, subtitle], idx) => (
          <Link key={idx} href={href} className="space-y-2 group block cursor-pointer">
            <div className="w-8 h-1 bg-[#111] mb-4 group-hover:w-full transition-all duration-300" />
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#111] group-hover:underline underline-offset-4">{title}</h3>
            <p className="text-xs text-gray-500 font-sans">{subtitle}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
