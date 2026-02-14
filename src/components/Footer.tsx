
export function Footer() {
    return (
        <footer className="py-24 bg-black text-white px-4">
            <div className="container mx-auto grid md:grid-cols-4 gap-12">
                <div className="space-y-6 md:col-span-2">
                    <h2 className="text-4xl font-bold tracking-tight">Intent.</h2>
                    <p className="text-xl text-gray-500 max-w-sm font-medium">
                        Democratizing the internet, one subdomain at a time.
                    </p>
                </div>


                <div>
                    <h4 className="font-bold mb-4 uppercase text-xs tracking-wider text-gray-500">Domains</h4>
                    <ul className="space-y-3 text-gray-300 font-medium">
                        <li className="hover:text-blue-400 transition-colors cursor-pointer">.int.yt</li>
                        <li className="hover:text-blue-400 transition-colors cursor-pointer">.i11.eu</li>
                        <li className="hover:text-blue-400 transition-colors cursor-pointer">.n8.to</li>
                    </ul>
                </div>


                <div>
                    <h4 className="font-bold mb-4 uppercase text-xs tracking-wider text-gray-500">Legal</h4>
                    <ul className="space-y-3 text-gray-300 font-medium">
                        <li className="hover:text-white transition-colors cursor-pointer">Privacy</li>
                        <li className="hover:text-white transition-colors cursor-pointer">Terms</li>
                        <li className="hover:text-white transition-colors cursor-pointer">Non-Profit Status</li>
                        <li className="hover:text-white transition-colors cursor-pointer">Abuse</li>
                        <li className="hover:text-white transition-colors cursor-pointer">Contact</li>
                    </ul>
                </div>
            </div>

            <div className="container mx-auto mt-24 pt-8 border-t border-white/10 flex justify-between text-sm text-gray-600 font-medium">
                <div>&copy; 2026 Intent Organization.</div>
                <div>Crafted with purpose.</div>
            </div>
        </footer>
    );
}
