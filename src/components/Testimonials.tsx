'use client';

import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
    {
        name: 'Kuki',
        role: 'developer',
        quote: "Intent Dashboard is so easy to use that my cat also started making domains."
    },
    {
        name: 'William',
        role: 'Student',
        quote: "I am thankful to Intent that i dont need to pay money for a identity on internet."
    },
    {
        name: 'Osman',
        role: 'Community',
        quote: "it is hard to buy a doamin in africa but intent gives a identity for free."
    },
    {
        name: 'Aaryan',
        role: 'Designer',
        quote: "The UI is very clean and minimal. It took me less than 30 seconds to get my portfolio live."
    },
    {
        name: 'Hassan',
        role: 'Tech Lead',
        quote: "Reliable DNS management with zero downtime so far. Highly recommended for devs."
    }
];

export function Testimonials() {
    return (
        <section className="py-24 relative overflow-hidden bg-black text-white">


            {/* Background Gradient/Image Simulation */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-b from-black via-blue-950/20 to-black" />
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            </div>

            <div className="container mx-auto px-4 relative z-10">

                {/* Header */}
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-bold tracking-tighter mb-4"
                    >
                        Trusted by Developers
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-xl md:text-2xl text-white/60"
                    >
                        Join <span className="text-blue-500 font-bold">700+</span> users and <span className="text-blue-500 font-bold">1500+</span> domains made till now.
                    </motion.p>
                </div>

                {/* Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {testimonials.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-sm hover:bg-white/10 transition-colors relative group"
                        >
                            <div className="flex items-center gap-2 mb-4">
                                <h3 className="text-xl font-bold">{item.name}</h3>
                                <span className="text-white/40 text-sm px-2 py-1 rounded-full bg-white/5 border border-white/5">
                                    {item.role}
                                </span>
                            </div>
                            <p className="text-lg text-white/80 leading-relaxed relative z-10">
                                "{item.quote}"
                            </p>

                            {/* Decorative Quote Icon */}
                            <Quote className="absolute top-6 right-6 w-8 h-8 text-white/5 group-hover:text-white/10 transition-colors" />
                        </motion.div>
                    ))}


                    {/* CTA Card (Last Item) */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 }}
                        className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border border-blue-500/30 p-8 rounded-3xl backdrop-blur-sm flex flex-col justify-center relative overflow-hidden group hover:border-blue-500/50 transition-colors"
                    >
                        <div className="absolute inset-0 bg-blue-500/10 blur-3xl opacity-20 group-hover:opacity-40 transition-opacity" />

                        <div className="relative z-10">
                            <div className="flex items-center gap-2 mb-4">
                                <h3 className="text-xl font-bold text-white">Join the 700+</h3>
                                <span className="text-blue-200 text-sm px-2 py-1 rounded-full bg-blue-500/20 border border-blue-500/30">
                                    Everyone
                                </span>
                            </div>
                            <p className="text-lg text-white/90 leading-relaxed mb-6">
                                "Claim your free identity today and start building the future of the web."
                            </p>
                        </div>
                    </motion.div>

                </div>

            </div>
        </section>
    );
}
