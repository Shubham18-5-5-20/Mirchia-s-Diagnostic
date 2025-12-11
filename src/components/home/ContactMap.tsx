"use client";

import MagneticButton from "@/components/ui/MagneticButton";

export default function ContactMap() {
    return (
        <section className="relative min-h-[80vh] bg-bg-primary border-t border-white/5 flex flex-col md:flex-row">
            {/* Map Visual (Left/Top) */}
            <div className="relative w-full md:w-1/2 h-[50vh] md:h-auto bg-[#0A0E1F] overflow-hidden group">
                {/* Abstract Map Lines/Grid */}
                <div className="absolute inset-0 opacity-20"
                    style={{
                        backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
                        backgroundSize: "30px 30px"
                    }}
                />

                {/* Glowing Marker */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                    <div className="w-4 h-4 bg-accent-teal rounded-full shadow-[0_0_20px_rgba(13,226,208,0.8)] z-10 relative" />
                    <div className="absolute w-12 h-12 bg-accent-teal/30 rounded-full animate-ping" />
                    <div className="absolute w-32 h-32 bg-accent-teal/10 rounded-full animate-pulse" />

                    {/* Location Label */}
                    <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-bg-primary/90 border border-white/10 px-3 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                        Mirchia's Diagnostic
                    </div>
                </div>

                {/* Map UI Controls Mock */}
                <div className="absolute bottom-4 right-4 flex flex-col gap-2">
                    <div className="w-8 h-8 bg-white/5 border border-white/10 rounded flex items-center justify-center text-white text-xl">+</div>
                    <div className="w-8 h-8 bg-white/5 border border-white/10 rounded flex items-center justify-center text-white text-xl">-</div>
                </div>
            </div>

            {/* Info Content (Right/Bottom) */}
            <div className="w-full md:w-1/2 p-12 md:p-24 flex flex-col justify-center">
                <h2 className="text-4xl font-display font-bold mb-8">Visit Us</h2>

                <div className="space-y-8">
                    <div>
                        <h3 className="text-sm font-bold text-accent-teal uppercase tracking-widest mb-2">Address</h3>
                        <p className="text-xl text-text-primary leading-relaxed">
                            NAC Market, SCO 912,<br />
                            NAC Manimajra, Chandigarh 160101
                        </p>
                    </div>

                    <div>
                        <h3 className="text-sm font-bold text-accent-teal uppercase tracking-widest mb-2">Contact</h3>
                        <p className="text-xl text-text-primary">0172 273 3049</p>
                        <p className="text-text-secondary">support@mirchias.com</p>
                    </div>

                    <div>
                        <h3 className="text-sm font-bold text-accent-teal uppercase tracking-widest mb-2">Hours</h3>
                        <p className="text-text-secondary">Mon - Sat: 8:00 AM - 8:00 PM</p>
                        <p className="text-text-secondary">Sun: 9:00 AM - 2:00 PM</p>
                    </div>

                    <div className="pt-8">
                        <MagneticButton variant="primary">Get Directions</MagneticButton>
                    </div>
                </div>
            </div>
        </section>
    );
}
