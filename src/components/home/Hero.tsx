"use client";

import { motion } from "framer-motion";
import HeroCanvas from "@/components/canvas/HeroCanvas";
import MagneticButton from "@/components/ui/MagneticButton";
import { fadeUpVariant, staggerContainer } from "@/lib/motion";
import { useRouter } from "next/navigation";

export default function Hero() {
    const router = useRouter();
    return (
        <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
            {/* 3D Background */}
            <HeroCanvas />

            {/* Logo */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="absolute top-8 left-8 md:top-12 md:left-12 z-50 pointer-events-auto"
            >
                <img src="/logo.png" alt="Mirchia's Diagnostic" className="h-12 md:h-16 w-auto" />
            </motion.div>

            {/* DOM Overlay */}
            <div className="container relative z-10 flex flex-col items-center text-center pointer-events-none">
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    className="flex flex-col items-center gap-8 pointer-events-auto"
                >
                    {/* Rating Pill */}
                    <motion.div
                        variants={fadeUpVariant}
                        className="px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-sm font-medium tracking-wide text-accent-teal uppercase"
                    >
                        ★ 4.7 Rated by 1,205 Patients
                    </motion.div>

                    {/* Headline - Kinetic Typography */}
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[0.9] text-balance">
                        <motion.span className="block" variants={fadeUpVariant}>Science in Motion.</motion.span>
                        <motion.span className="block text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70" variants={fadeUpVariant}>
                            Care in Every Frame.
                        </motion.span>
                    </h1>

                    {/* Subheadline */}
                    <motion.p
                        variants={fadeUpVariant}
                        className="max-w-2xl text-lg md:text-xl text-text-secondary font-body font-light"
                    >
                        Radiology, Ultrasound, HSG & Pregnancy Care. <br className="hidden md:block" />
                        Experience a new standard of diagnostic precision.
                    </motion.p>

                    {/* CTAs */}
                    <motion.div
                        variants={fadeUpVariant}
                        className="flex flex-col sm:flex-row items-center gap-6 mt-4"
                    >
                        <MagneticButton variant="primary" onClick={() => router.push("/book")}>
                            Book an Appointment
                        </MagneticButton>

                        <MagneticButton variant="secondary">
                            Call 0172 273 3049
                        </MagneticButton>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 text-xs tracking-widest uppercase"
            >
                <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-white/40 to-transparent" />
                Scroll to Explore
            </motion.div>
        </section>
    );
}
