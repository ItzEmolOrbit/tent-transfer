
'use client';

import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export function Hero() {
    const containerRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });


    const yText = useTransform(scrollYProgress, [0, 1], [0, 50]);
    const yBlob = useTransform(scrollYProgress, [0, 1], [0, -100]);
    const opacityHero = useTransform(scrollYProgress, [0, 0.5], [1, 0]);



    return (
        <section ref={containerRef} className="relative min-h-[90vh] flex flex-col justify-start pt-16 lg:pt-24 pb-32 overflow-hidden bg-[#fefce8]">


            {/* Container */}
            <motion.div
                style={{ y: yText, opacity: opacityHero } as any}
                className="container mx-auto px-4 z-10 flex flex-col items-center text-center"
            >



                {/* Top Tagline Pill */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="mb-8 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/40 backdrop-blur-md border border-black/5 shadow-sm hover:shadow-md transition-all text-sm font-semibold text-black/70"
                >
                    <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                    <span className="tracking-wide">NOW AVAILABLE</span>
                </motion.div>


                {/* Main Heading */}
                <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-extrabold text-black/90 leading-[0.95] tracking-tighter mx-auto max-w-7xl mb-8 relative z-10">
                    <motion.span
                        initial={{ y: 100, opacity: 0, rotate: 5 }}
                        animate={{ y: 0, opacity: 1, rotate: 0 }}
                        transition={{ duration: 0.8, ease: "circOut" }}
                        className="block drop-shadow-sm origin-bottom-left"
                    >
                        Building Trust of
                    </motion.span>
                    <motion.span
                        initial={{ y: 100, opacity: 0, rotate: -5 }}
                        animate={{ y: 0, opacity: 1, rotate: 0 }}
                        transition={{ duration: 0.8, delay: 0.1, ease: "circOut" }}
                        className="block italic font-serif text-black/80 drop-shadow-sm pr-12 origin-bottom-right"
                    >
                        Your Online Identity
                    </motion.span>
                </h1>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="max-w-xl mx-auto text-lg md:text-xl text-black/60 font-medium mb-10 leading-relaxed"
                >
                    Intent provides free, secure subdomains for developers and non-profits.
                    Claim your perfect identity on intent.int.yt today.
                </motion.p>


                {/* Action Buttons Removed */}


            </motion.div>



            {/* Massive Organic Shape - Fluid Blob Container */}
            <div className="absolute bottom-0 left-0 right-0 h-[25vh] md:h-[35vh] z-0 pointer-events-none translate-y-[40%]">

                {/* CSS Shape Implementation for the smooth wave/blob effect */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[150%] h-full bg-black rounded-t-[100%] shadow-[0_-20px_60px_-15px_rgba(0,0,0,0.3)] relative overflow-hidden flex items-center justify-center">

                    {/* Inner Content of Shape - Abstract spheres/glassmorphism */}
                    <div className="absolute inset-0 opacity-50">
                        <div className="absolute top-[20%] left-[20%] w-[40vw] h-[40vw] rounded-full bg-gradient-to-br from-gray-800 to-black blur-[100px]" />
                        <div className="absolute top-[10%] right-[10%] w-[30vw] h-[30vw] rounded-full bg-gradient-to-bl from-gray-900 to-black blur-[80px]" />

                        {/* Simulated 3D Elements floating inside */}
                        <div className="relative w-full h-full max-w-7xl mx-auto flex items-end justify-between px-12 pb-24">

                            {/* Left Element */}
                            <div className="w-64 h-64 bg-gradient-to-br from-gray-800 to-black rounded-[3rem] border border-white/5 shadow-2xl skew-y-6 rotate-12 opacity-80 backdrop-blur-xl animate-float delay-100 hidden md:flex items-center justify-center">
                                <div className="text-white/20 text-6xl font-black font-mono">.int</div>
                            </div>

                            {/* Center Element - Main visual focus inside blob */}
                            <div className="w-96 h-96 bg-black/60 rounded-full border border-white/10 shadow-[0_0_100px_rgba(255,255,255,0.05)] backdrop-blur-3xl animate-pulse hidden lg:flex items-center justify-center relative">
                                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent rounded-full animate-spin-slow opacity-30" />
                                <div className="text-center space-y-2">
                                    <div className="text-4xl font-bold text-white tracking-widest">INTENT</div>
                                    <div className="text-sm text-gray-500 uppercase tracking-widest">Global Network</div>
                                </div>
                            </div>

                            {/* Right Element */}
                            <div className="w-56 h-56 bg-gradient-to-bl from-gray-800 to-black rounded-[2.5rem] border border-white/5 shadow-2xl -skew-y-6 -rotate-12 opacity-80 backdrop-blur-xl animate-float delay-300 hidden md:flex items-center justify-center">
                                <div className="text-white/20 text-6xl font-black font-mono">.yt</div>
                            </div>

                        </div>

                        {/* Overlay Gradient at very bottom to fade out if needed */}
                        {/* Overlay Gradient at very bottom to fade out if needed */}
                        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />

                    </div>
                </div>
            </div>
        </section>



    );
}
