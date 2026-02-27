'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    const navLinks = [
        ['Home', '/'],
        ['Vigenere', '/cipher/vigenere'],
        ['Affine', '/cipher/affine'],
        ['Playfair', '/cipher/playfair'],
        ['Hill', '/cipher/hill'],
        ['Enigma', '/cipher/enigma'],
    ];

    // Prevent scroll when menu is open on mobile
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => { document.body.style.overflow = 'auto'; }
    }, [isOpen]);

    // Close menu on route change
    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    return (
        <header className="border-b border-[#ccc] bg-[#ececec] sticky top-0 z-50">
            <div className="max-w-[1400px] mx-auto flex items-center h-16 border-l border-r border-[#ccc] relative z-50 bg-[#ececec]">

                {/* Branding Block */}
                <Link
                    href="/"
                    className="h-full bg-[#111] flex-1 md:flex-none text-white flex items-center justify-center md:justify-start px-6 md:px-8 hover:bg-[#333] transition-colors border-r border-[#ccc]"
                    onClick={() => setIsOpen(false)}
                >
                    <span className="font-sans text-lg tracking-tight">Cryp<span className="font-light text-gray-400">Tor</span></span>
                </Link>


                {/* Mobile Menu Toggle */}
                <button
                    className="h-full flex-1 md:hidden flex items-center justify-center font-mono text-sm tracking-widest text-[#111] bg-[#ececec] hover:bg-gray-200 transition-colors"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <div className="flex items-center gap-2">
                        <span className="text-lg leading-none">{isOpen ? '×' : '≡'}</span>
                        <span className={isOpen ? 'underline underline-offset-4 decoration-[1.5px]' : ''}>{isOpen ? 'close' : 'menu'}</span>
                    </div>
                </button>

                {/* Desktop Filler */}
                <div className="flex-1 hidden md:block" />

                {/* Desktop Navigation Links */}
                <nav className="hidden md:flex h-full">
                    {navLinks.slice(1).map(([name, href]) => {
                        const isActive = pathname.startsWith(href);
                        return (
                            <Link
                                key={name}
                                href={href}
                                className={`flex-shrink-0 h-full flex items-center px-6 text-sm font-mono tracking-tighter hover:bg-[#ddd] transition-colors border-l border-[#ccc] ${isActive ? 'underline underline-offset-4 decoration-[1.5px]' : ''}`}
                            >
                                {name.toLowerCase()}
                            </Link>
                        );
                    })}
                </nav>
            </div>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <div className="md:hidden absolute top-16 left-0 right-0 h-[calc(100vh-4rem)] bg-white/90 backdrop-blur-md flex flex-col border-b border-[#ccc] overflow-y-auto z-40">
                    <div className="flex-1 flex flex-col items-center justify-center gap-10 pb-20">
                        {navLinks.map(([name, href]) => {
                            const isActive = href === '/' ? pathname === '/' : pathname.startsWith(href);
                            return (
                                <Link
                                    key={name}
                                    href={href}
                                    className={`font-mono text-xl tracking-widest hover:text-gray-500 transition-colors ${isActive ? 'underline underline-offset-8 decoration-[2px]' : ''}`}
                                    onClick={() => setIsOpen(false)}
                                >
                                    {name.toLowerCase()}
                                </Link>
                            );
                        })}
                    </div>
                </div>
            )}
        </header>
    );
}
