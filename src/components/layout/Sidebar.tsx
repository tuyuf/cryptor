'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const CIPHERS = [
    { name: 'Vigenere', path: '/cipher/vigenere' },
    { name: 'Affine', path: '/cipher/affine' },
    { name: 'Playfair', path: '/cipher/playfair' },
    { name: 'Hill', path: '/cipher/hill' },
    { name: 'Enigma', path: '/cipher/enigma' },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-64 flex-shrink-0 h-fit sticky top-6 bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] rounded-3xl p-6 mr-6 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
            <nav className="relative z-10 space-y-2">
                <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-200 to-white mb-6 px-2">Ciphers</h2>
                {CIPHERS.map((cipher) => {
                    const isActive = pathname === cipher.path;
                    return (
                        <Link key={cipher.name} href={cipher.path} className="block w-full">
                            <Button
                                variant={isActive ? 'secondary' : 'ghost'}
                                className={cn(
                                    'w-full justify-start text-left text-base rounded-xl transition-all duration-300',
                                    isActive
                                        ? 'bg-white/20 text-white shadow-lg border border-white/20'
                                        : 'text-slate-300 hover:text-white hover:bg-white/10'
                                )}
                            >
                                {cipher.name}
                            </Button>
                        </Link>
                    );
                })}
            </nav>
        </aside>
    );
}
