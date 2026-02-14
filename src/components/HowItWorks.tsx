
'use client';

import { motion, useScroll, useTransform, useSpring, MotionValue } from 'framer-motion';
import { useRef } from 'react';
import { Server, Globe, Shield, Zap, Lock, Terminal as TerminalIcon, CheckCircle2 } from 'lucide-react';

const ProcessingNode = ({ delay, x, y }: { delay: number; x: number; y: number }) => (

    <motion.div
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ delay, duration: 0.5, type: 'spring' }}
        className="absolute w-3 h-3 bg-blue-500 rounded-full shadow-[0_0_10px_#3b82f6]"
        style={{ left: x, top: y }}
    />
);

export function HowItWorks() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    return (
        <section ref={containerRef} className="relative h-[250vh] bg-black text-white">

            <div className="sticky top-0 h-screen flex flex-col items-center justify-start pt-28 pb-10 overflow-hidden">

                {/* Grid Background */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

                <div className="container mx-auto px-4 relative z-10 flex flex-col items-center w-full h-full">

                    <div className="text-center mb-8 shrink-0 transform scale-90 md:scale-100 origin-top">

                        <motion.div
                            style={{ opacity: useTransform(scrollYProgress, [0, 0.1], [0, 1]) }}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-mono mb-4"
                        >
                            <Zap className="w-4 h-4" /> REACTION TIME: &lt; 50ms
                        </motion.div>
                        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50">
                            Global Propagation
                        </h2>
                    </div>

                    {/* Main Visualizer Container */}
                    <ScrollAnimationLogic scrollYProgress={scrollYProgress} />

                </div>
            </div>
        </section>
    );
}

function ScrollAnimationLogic({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {

    // Smooth out the scroll progress
    const springScroll = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

    // Adjusted phases for shorter scroll distance
    const opacityInput = useTransform(springScroll, [0, 0.2], [0, 1]);
    const scaleCore = useTransform(springScroll, [0.2, 0.4, 0.6], [0.8, 1.2, 1]);
    const glowCore = useTransform(springScroll, [0.3, 0.5], [0, 1]);
    const opacityOutput = useTransform(springScroll, [0.6, 0.8], [0, 1]);

    // Laser Paths
    const pathInput = useTransform(springScroll, [0.1, 0.3], [0, 1]);
    const pathFanOut = useTransform(springScroll, [0.55, 0.75], [0, 1]);

    return (
        <div className="relative w-full max-w-6xl flex-grow md:flex-grow-0 md:h-[600px] bg-[#050505] border border-white/10 rounded-[3rem] shadow-2xl overflow-hidden backdrop-blur-sm">

            {/* SVG Layer for Beams - With Responsive ViewBox */}
            <svg
                className="absolute inset-0 w-full h-full pointer-events-none z-10"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
            >

                <defs>
                    <linearGradient id="beam-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
                        <stop offset="50%" stopColor="#60a5fa" />
                        <stop offset="100%" stopColor="#3b82f6" />
                    </linearGradient>
                    <filter id="glow-beam">
                        <feGaussianBlur stdDeviation="0.5" result="blur" />
                        <feFlood floodColor="#3b82f6" result="color" />
                        <feComposite in="color" in2="blur" operator="in" result="shadow" />
                        <feMerge>
                            <feMergeNode in="shadow" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* Input Beam: Left -> Center */}
                {/* Mobile Path */}
                <motion.path
                    d="M 10 50 L 45 50"
                    stroke="url(#beam-gradient)"
                    strokeWidth="0.5"
                    fill="none"
                    style={{ pathLength: pathInput, opacity: pathInput }}
                    vectorEffect="non-scaling-stroke"
                    className="md:hidden"
                />
                {/* Desktop Path */}
                <motion.path
                    d="M 20 50 L 45 50"
                    stroke="url(#beam-gradient)"
                    strokeWidth="0.5"
                    fill="none"
                    style={{ pathLength: pathInput, opacity: pathInput }}
                    vectorEffect="non-scaling-stroke"
                    className="hidden md:block"
                />

                {/* Fan Out Beams: Center -> Right (Top, Mid, Bot) */}
                <g className="hidden md:block">
                    {/* Top Beam - Connects to Top Right Node (approx 25% Y) */}
                    <motion.path
                        d="M 55 50 C 65 50, 65 25, 85 25"
                        stroke="url(#beam-gradient)"
                        strokeWidth="0.3"
                        fill="none"
                        style={{ pathLength: pathFanOut, opacity: pathFanOut }}
                        vectorEffect="non-scaling-stroke"
                    />
                    {/* Middle Beam - Connects to Mid Right Node (approx 50% Y) */}
                    <motion.path
                        d="M 55 50 C 65 50, 65 50, 85 50"
                        stroke="url(#beam-gradient)"
                        strokeWidth="0.3"
                        fill="none"
                        style={{ pathLength: pathFanOut, opacity: pathFanOut }}
                        vectorEffect="non-scaling-stroke"
                    />
                    {/* Bottom Beam - Connects to Bot Right Node (approx 75% Y) */}
                    <motion.path
                        d="M 55 50 C 65 50, 65 75, 85 75"
                        stroke="url(#beam-gradient)"
                        strokeWidth="0.3"
                        fill="none"
                        style={{ pathLength: pathFanOut, opacity: pathFanOut }}
                        vectorEffect="non-scaling-stroke"
                    />
                </g>
            </svg>

            {/* Step 1: Input Terminal (Left) */}
            <motion.div
                style={{ opacity: opacityInput, x: useTransform(springScroll, [0, 0.2], [-50, 0]) }}
                className="absolute left-6 md:left-20 top-1/2 -translate-y-1/2 w-64 md:w-80 bg-[#0a0a0a] border border-white/10 rounded-xl p-4 font-mono text-xs z-20 shadow-2xl"
            >
                <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-2">
                    <TerminalIcon className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-400">user@local:~$</span>
                </div>

                <div className="space-y-2">
                    <div className="text-blue-400">$ intent claim my-app</div>
                    <div className="text-gray-500">Authenticating...</div>
                    <motion.div
                        style={{ opacity: useTransform(springScroll, [0.1, 0.25], [0, 1]) }}
                        className="text-cyan-400"
                    >
                        &gt; Encryption Key Generated
                    </motion.div>
                    <motion.div
                        style={{ opacity: useTransform(springScroll, [0.2, 0.35], [0, 1]) }}
                        className="text-white"
                    >
                        &gt; Payload Sent
                    </motion.div>
                </div>
                {/* Scanning Bar Effect */}
                <motion.div
                    className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/10 to-transparent pointer-events-none"
                    animate={{ top: ['-100%', '200%'] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                />
            </motion.div>


            {/* Step 2: The Core (Center) */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30">
                <motion.div
                    style={{ scale: scaleCore }}
                    className="relative w-32 h-32 md:w-48 md:h-48"
                >
                    {/* Outer Rings */}
                    <motion.div
                        style={{ opacity: glowCore }}
                        className="absolute inset-0 rounded-full border-2 border-blue-500/30 border-dashed"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    />
                    <motion.div
                        style={{ opacity: glowCore }}
                        className="absolute inset-4 rounded-full border border-blue-500/20"
                        animate={{ rotate: -360 }}
                        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    />

                    {/* Core Sphere */}
                    <div className="absolute inset-8 bg-black rounded-full border border-white/10 flex items-center justify-center shadow-[0_0_50px_rgba(59,130,246,0.2)]">
                        <Server className="w-12 h-12 md:w-16 md:h-16 text-white" />
                        <motion.div
                            className="absolute inset-0 rounded-full bg-blue-500/20 mix-blend-screen"
                            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        />
                    </div>

                    {/* Status Pucks floating around */}
                    <div className="hidden md:block">
                        <ProcessingNode delay={0} x={-20} y={0} />
                        <ProcessingNode delay={0.2} x={180} y={40} />
                        <ProcessingNode delay={0.4} x={80} y={180} />
                    </div>

                </motion.div>
            </div>

            {/* Step 3: Edge Nodes (Right) */}
            <div className="absolute right-6 md:right-20 top-0 bottom-0 flex flex-col justify-center gap-6 md:gap-12 z-20">


                {/* Node 1: Security */}
                <motion.div
                    style={{ opacity: opacityOutput, x: useTransform(springScroll, [0.6, 0.75], [50, 0]) }}
                    className="w-64 md:w-72 bg-[#111] border border-white/10 rounded-2xl p-4 flex items-start gap-4 transform scale-90 md:scale-100 origin-right"
                >
                    <div className="p-2 bg-blue-900/20 rounded-lg text-blue-400">
                        <Shield className="w-6 h-6" />
                    </div>
                    <div>
                        <h4 className="font-bold text-sm">Threat Analysis</h4>
                        <div className="flex gap-2 mt-2">
                            <span className="text-[10px] bg-blue-900/40 text-blue-400 px-2 py-0.5 rounded">CLEAN</span>
                        </div>
                    </div>
                </motion.div>

                {/* Node 2: Routing */}
                <motion.div
                    style={{ opacity: opacityOutput, x: useTransform(springScroll, [0.65, 0.8], [50, 0]) }}
                    className="w-64 md:w-72 bg-[#111] border border-blue-500/30 rounded-2xl p-4 flex items-start gap-4 shadow-[0_0_20px_rgba(59,130,246,0.1)] transform scale-90 md:scale-100 origin-right"
                >
                    <div className="p-2 bg-blue-900/20 rounded-lg text-blue-400">
                        <Globe className="w-6 h-6" />
                    </div>
                    <div>
                        <h4 className="font-bold text-sm">Route Optimized</h4>
                        <div className="text-xs text-gray-500 mt-1 font-mono">10,000+ Edge Nodes</div>
                    </div>
                </motion.div>

                {/* Node 3: SSL */}
                <motion.div
                    style={{ opacity: opacityOutput, x: useTransform(springScroll, [0.7, 0.85], [50, 0]) }}
                    className="w-64 md:w-72 bg-[#111] border border-white/10 rounded-2xl p-4 flex items-start gap-4 transform scale-90 md:scale-100 origin-right"
                >
                    <div className="p-2 bg-purple-900/20 rounded-lg text-purple-400">
                        <Lock className="w-6 h-6" />
                    </div>
                    <div>
                        <h4 className="font-bold text-sm">Certificate Issued</h4>
                        <div className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3 text-blue-500" /> Let's Encrypt R3
                        </div>
                    </div>
                </motion.div>

            </div>

        </div>
    );
}
