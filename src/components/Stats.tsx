
'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const stats = [
    { label: 'Domains Registered', value: '15,000+' },
    { label: 'Uptime', value: '99.9%' },
    { label: 'Global Nodes', value: '120+' },
];

export const Stats = () => {
    return (
        <section className="py-24 bg-black text-white relative">
            <div className="container mx-auto px-4">

                <div className="grid lg:grid-cols-2 gap-16 items-start">

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="text-sm font-mono text-gray-500 mb-4 uppercase tracking-wider">Metrics</div>
                        <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-8">
                            Scale without <br />
                            <span className="text-white/20">Compromise.</span>
                        </h2>
                        <div className="flex gap-4">
                            <button className="px-6 py-3 border border-white/10 rounded-full hover:bg-white hover:text-black transition-colors duration-300 flex items-center gap-2">
                                View Status <ArrowUpRight className="w-4 h-4" />
                            </button>
                        </div>
                    </motion.div>

                    <div className="space-y-12">
                        {stats.map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.6 }}

                                className="group border-b border-white/10 pb-8 hover:border-blue-400 transition-colors duration-500"
                            >
                                <div className="flex items-baseline justify-between">
                                    <h3 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500 group-hover:from-blue-400 group-hover:to-white transition-all duration-500">
                                        {stat.value}
                                    </h3>
                                    <span className="text-sm font-mono text-gray-500 uppercase tracking-widest group-hover:text-white transition-colors duration-300">
                                        {stat.label}
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
};
