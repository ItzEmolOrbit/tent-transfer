
'use client';

import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Globe, Cpu, Zap, ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useRef } from 'react';

const features = [
    {
        domain: '.int.yt',
        desc: 'International organizations & global reach.',
        icon: Globe,
        color: '#3b82f6',
        gradient: 'from-blue-500/20 to-blue-500/5',
        delay: 0.1
    },
    {
        domain: '.i11.eu',
        desc: 'European innovation & tech startups.',
        icon: Cpu,
        color: '#a855f7',
        gradient: 'from-purple-500/20 to-purple-500/5',
        delay: 0.2
    },
    {
        domain: '.n8.to',
        desc: 'Short, distinct links for modern apps.',
        icon: Zap,
        color: '#f59e0b',
        gradient: 'from-amber-500/20 to-amber-500/5',
        delay: 0.3
    }
];

export function Features() {
    const containerRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const springProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
    const y = useTransform(springProgress, [0, 1], [100, -100]); // Parallax effect for cards

    return (
        <section ref={containerRef} className="py-24 bg-[#050505] text-white relative overflow-hidden">

            {/* Subtle Grid Background */}
            <div className="absolute inset-0 z-0 opacity-20">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
            </div>

            <div className="container mx-auto px-4 z-10 relative">

                {/* Header Section */}
                <div className="mb-20 text-center max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs font-mono text-gray-300 mb-6 backdrop-blur-sm"
                    >
                        <Sparkles className="w-3 h-3 text-yellow-300" />
                        <span>PREMIUM SELECTION</span>
                    </motion.div>


                    <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
                        Identity <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Refined.</span>
                    </h2>
                    <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
                        Choose a namespace that defines your project. Instantly recognizable, forever free.
                    </p>
                </div>

                {/* Cards Grid with Scroll Interactions */}
                <div className="grid md:grid-cols-3 gap-6 px-4">
                    {features.map((item, index) => (
                        <motion.div
                            key={item.domain}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
                            className="group relative h-[450px] flex flex-col justify-between rounded-3xl bg-[#0a0a0a] border border-white/10 overflow-hidden hover:border-white/20 transition-colors"
                        >

                            {/* Hover Gradient Background */}
                            <div className={`absolute inset-0 bg-gradient-to-b ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                            {/* Top Content */}
                            <div className="relative z-10 p-8">
                                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-white group-hover:bg-white/10 group-hover:scale-110 transition-all duration-300">
                                    <item.icon className="w-7 h-7" />
                                </div>
                                <h3 className="text-4xl font-mono font-bold text-white mb-2 tracking-tight group-hover:translate-x-1 transition-transform">{item.domain}</h3>
                                <p className="text-neutral-400 text-sm font-medium uppercase tracking-widest opacity-70 group-hover:opacity-100 transition-opacity">{item.desc}</p>
                            </div>

                            {/* Bottom Action Area */}
                            <div className="relative z-10 p-8 pt-0 mt-auto">
                                <div className="w-full h-[1px] bg-white/10 mb-6 group-hover:bg-white/30 transition-colors" />

                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-mono text-neutral-500 group-hover:text-white/70 transition-colors">AVAILABLE NOW</span>
                                    <Link href={`https://${item.domain}`} className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 hover:bg-gray-200 transition-all shadow-lg">
                                        <ArrowRight className="w-5 h-5 -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                                    </Link>
                                </div>
                            </div>

                            {/* Decorative Glow */}
                            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-white/5 blur-[80px] rounded-full group-hover:bg-white/10 transition-colors duration-500" />

                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
