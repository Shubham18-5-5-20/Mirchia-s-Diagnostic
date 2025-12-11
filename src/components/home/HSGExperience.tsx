"use client";

import { motion } from "framer-motion";
import { EASING_FLUID } from "@/lib/motion";

export default function HSGExperience() {
    return (
        <section className="relative py-32 bg-bg-primary overflow-hidden">
            <div className="container relative z-10 grid md:grid-cols-2 gap-12 items-center">
                {/* Left: Text Content */}
                <div className="order-2 md:order-1">
                    <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                        Redefining the <span className="text-accent-coral">HSG Experience</span>
                    </h2>
                    <p className="text-xl text-text-secondary font-light mb-8">
                        "Fear → Confusion → Understanding → Comfort" <br />
                        We've turned one of the most anxious diagnostic tests into a guided, supportive journey.
                    </p>
                    <div className="flex gap-4">
                        <div className="pl-4 border-l-2 border-accent-teal">
                            <p className="text-3xl font-bold text-white">100%</p>
                            <span className="text-sm text-text-secondary uppercase tracking-widest">Female Technicians</span>
                        </div>
                    </div>
                </div>

                {/* Right: Visual Story (Fear -> Comfort) */}
                <div className="order-1 md:order-2 flex justify-center items-center h-[400px]">
                    <motion.div
                        initial={{
                            scale: 0.8,
                            rotate: 0,
                            borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%",
                            backgroundColor: "#FF7F6A" // Fear (Coral/Red-ish)
                        }}
                        whileInView={{
                            scale: 1,
                            rotate: 180,
                            borderRadius: "50%", // Stable circle
                            backgroundColor: "#0DE2D0" // Comfort (Teal)
                        }}
                        transition={{
                            duration: 2,
                            ease: EASING_FLUID,
                            repeat: Infinity,
                            repeatType: "reverse", // Breathe effect once stable? Or just one-way for story? 
                            // User story: "Fear -> Comfort". Better to settle. 
                            // Let's do a sequence or just settled state with scroll.
                            // For loop effect:
                            repeatDelay: 1
                        }}
                        className="w-64 h-64 blur-2xl opacity-80"
                    />
                    <div className="absolute">
                        <p className="text-center font-bold text-white uppercase tracking-widest text-sm">
                            Comfort First
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
