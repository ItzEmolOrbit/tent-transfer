
'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '@/lib/utils'; // We'll just assume this exists or use inline, sticking to inline for now to be safe.

const steps = [
    {
        number: '01',
        title: 'Register Identity',
        desc: 'Claim your unique namespace on the open web. Instant verification.',
        icon: (
            <svg className="w-6 h-6 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
        )
    },
    {
        number: '02',
        title: 'Point Infrastructure',
        desc: 'Connect your VPS, Vercel, or Netlify project with a single A Record.',
        icon: (
            <svg className="w-6 h-6 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        )
    },
    {
        number: '03',
        title: 'Automatic SSL',
        desc: 'Security is standard. We provision certificates instantly upon propagation.',
        icon: (
            <svg className="w-6 h-6 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        )
    },
];

export const Steps = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end center"]
    });

    const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    return (
        <section ref={containerRef} className="py-40 bg-[#050505] text-white relative overflow-hidden">


            {/* Ambient Background Glow */}
            <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">

                <div className="text-center mb-32">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm font-mono text-gray-400 mb-6 backdrop-blur-sm"
                    >
                        DEPLOYMENT PIPELINE
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
                    >
                        Streamlined <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Execution.</span>
                    </motion.h2>
                </div>

                <div className="relative max-w-5xl mx-auto">

                    {/* Vertical Connecting Line (Desktop) */}
                    <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/10 hidden md:block -translate-x-1/2">
                        <motion.div
                            style={{ height: lineHeight }}
                            className="w-full bg-gradient-to-b from-blue-400 via-blue-500 to-cyan-500 box-shadow-[0_0_20px_#60a5fa]"
                        />
                    </div>

                    <div className="space-y-24 md:space-y-48">
                        {steps.map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.8 }}
                                className={`flex flex-col md:flex-row items-center gap-12 md:gap-24 ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
                            >

                                {/* Text Content */}
                                <div className={`flex-1 text-center ${i % 2 === 1 ? 'md:text-left' : 'md:text-right'}`}>
                                    <div className="text-blue-400 font-mono text-lg mb-4 tracking-wider">STEP {step.number}</div>
                                    <h3 className="text-3xl md:text-4xl font-bold mb-4">{step.title}</h3>
                                    <p className="text-gray-400 text-lg leading-relaxed">{step.desc}</p>
                                </div>

                                {/* Center Node */}
                                <div className="relative z-10">
                                    <div className="w-16 h-16 rounded-full bg-[#111] border border-white/10 flex items-center justify-center relative group">
                                        <div className="absolute inset-0 bg-blue-500 rounded-full opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500" />
                                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-black font-bold relative z-10 shadow-[0_0_20px_rgba(255,255,255,0.3)] group-hover:scale-110 transition-transform duration-300">
                                            {step.icon}
                                        </div>
                                    </div>
                                </div>

                                {/* Visual/Card Placeholder - Could be an image or code snippet */}
                                <div className="flex-1 w-full">
                                    <div className="aspect-video bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-2xl p-6 backdrop-blur-md relative overflow-hidden group hover:border-white/20 transition-colors duration-500">
                                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                        {/* Fake Code UI for "tech" feel */}
                                        <div className="space-y-3 font-mono text-xs md:text-sm text-gray-500">
                                            <div className="flex gap-2">
                                                <span className="text-purple-400">const</span>
                                                <span className="text-cyan-400">status</span>
                                                <span className="text-white">=</span>
                                                <span className="text-blue-400">await</span>
                                                <span className="text-yellow-300">deploy</span>
                                                <span className="text-white">();</span>
                                            </div>
                                            <div className="w-3/4 h-2 bg-white/10 rounded" />
                                            <div className="w-1/2 h-2 bg-white/10 rounded" />
                                        </div>

                                    </div>
                                </div>

                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};
