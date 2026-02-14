
export function About() {
    return (
        <section id="about" className="py-24 bg-[#0a0a0a] text-white">
            <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">

                <div className="order-2 lg:order-1 relative p-12 bg-white/5 rounded-[3rem] border border-white/5">
                    <div className="text-8xl font-black text-white/5 absolute top-8 left-8">01</div>
                    <h3 className="text-4xl font-bold mb-6 relative z-10">US Non-Profit</h3>
                    <p className="text-xl text-gray-400 leading-relaxed relative z-10">
                        Registered in the United States, Intent is dedicated to keeping the web open and accessible. No hidden fees, no expiration.
                    </p>
                </div>

                <div className="order-1 lg:order-2 space-y-8">

                    <h2 className="text-5xl lg:text-7xl font-bold leading-tight">
                        Trust in <br />
                        <span className="text-blue-400">Usefulness.</span>
                    </h2>

                    <p className="text-lg text-gray-400 max-w-md">
                        We provide the infrastructure so you can focus on building.
                        Secure, fast, and reliable subdomains for your next big idea.
                    </p>

                    <div className="flex gap-4 pt-8">
                        <div className="px-6 py-3 rounded-full border border-white/20 text-white font-mono">
                            &gt; 99.9% Uptime
                        </div>
                        <div className="px-6 py-3 rounded-full border border-white/20 text-white font-mono">
                            &gt; SSL Ready
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
}
