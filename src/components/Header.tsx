
'use client';

import Link from 'next/link';
import { useScroll, useMotionValueEvent } from 'framer-motion';
import { useState } from 'react';
import { cn } from '@/lib/utils'; // Assuming you have a cn utility, if not I'll inline styles

export function Header() {
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        if (latest > 50 && !scrolled) {
            setScrolled(true);
        } else if (latest <= 50 && scrolled) {
            setScrolled(false);
        }
    });




    return (
        <header className={cn(
            "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]",
            scrolled
                ? "py-4 bg-white/20 backdrop-blur-md border-b border-white/10 shadow-sm rounded-b-[2.5rem] mx-4"
                : "py-6 bg-transparent"
        )}>
            <div className="container mx-auto px-4 flex items-center justify-between relative">


                {/* Logo */}
                <Link href="/" className="flex flex-col items-center leading-none group relative z-10 py-1">
                    <div className="flex items-center font-bold text-2xl tracking-widest hover:scale-105 transition-transform duration-300">
                        <span className="text-blue-400 drop-shadow-sm">I</span>
                        <span className="text-red-400 drop-shadow-sm">n</span>
                        <span className="text-green-400 drop-shadow-sm">t</span>
                        <span className="text-yellow-400 drop-shadow-sm">e</span>
                        <span className="text-purple-400 drop-shadow-sm">n</span>
                        <span className="text-pink-400 drop-shadow-sm">t</span>
                    </div>
                    <span className={cn("text-[10px] uppercase font-bold tracking-[0.2em] opacity-70", scrolled ? "text-black" : "text-black")}>
                        FreeDomains
                    </span>
                </Link>










                {/* Navigation - Black Glassy Pill (Centered Docs) */}
                <nav className={cn(
                    "hidden md:grid grid-cols-3 items-center w-[400px] absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 p-2 rounded-full backdrop-blur-md border transition-all duration-500",
                    scrolled
                        ? "bg-black/70 border-white/10 shadow-lg"
                        : "bg-black/50 border-white/5 shadow-md"
                )}>
                    <Link href="#changelog" className={cn("flex items-center justify-center py-2 text-sm font-medium rounded-full transition-all duration-300", scrolled ? "text-white/90 hover:bg-white/10" : "text-white/90 hover:bg-white/10")}>Change Logs</Link>
                    <Link href="#docs" className={cn("flex items-center justify-center py-2 text-sm font-medium rounded-full transition-all duration-300", scrolled ? "text-white/90 hover:bg-white/10" : "text-white/90 hover:bg-white/10")}>Docs</Link>
                    <Link href="#about" className={cn("flex items-center justify-center py-2 text-sm font-medium rounded-full transition-all duration-300", scrolled ? "text-white/90 hover:bg-white/10" : "text-white/90 hover:bg-white/10")}>About</Link>
                </nav>


                {/* Auth Buttons */}
                <div className="flex items-center gap-6">
                    <Link href="#signup" className={cn("relative text-sm font-semibold transition-all hover:text-black/70 group", scrolled ? "text-black" : "text-black")}>
                        Sign Up
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-full" />
                    </Link>

                    <Link
                        href="#login"
                        className="group relative px-6 py-2.5 bg-black text-white text-sm font-bold rounded-full shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5 transition-all duration-300 overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <span className="relative flex items-center gap-2">
                            Login
                            <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>
                        </span>
                    </Link>
                </div>

            </div>
        </header>

    );
}
