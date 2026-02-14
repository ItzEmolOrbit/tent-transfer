
'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Github } from 'lucide-react';
import Link from 'next/link';

export const CTA = () => {
    return (
        <section className="py-40 bg-black text-white relative overflow-hidden">

            {/* Dynamic Pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#222_0%,_transparent_70%)] opacity-30" />

            <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >

                    <h2 className="text-5xl md:text-8xl font-black mb-8 tracking-tighter">
                        Claim Yours <br />
                        <span className="text-blue-400">Today.</span>
                    </h2>

                    <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto font-light">
                        Join the open web. Secure, fast, and free forever.
                        No credit card required.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <Link
                            href="/register"
                            className="group flex items-center gap-3 px-8 py-4 bg-white text-black font-bold text-lg rounded-full hover:bg-blue-400 transition-colors duration-300 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(59,130,246,0.4)]"
                        >
                            Start Now
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>

                        <Link
                            href="https://github.com/intent-project"
                            className="flex items-center gap-3 px-8 py-4 bg-white/5 border border-white/10 text-white font-medium text-lg rounded-full hover:bg-white/10 transition-colors"
                        >
                            <Github className="w-5 h-5" />
                            Open Source
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
