"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { EASING_FLUID } from "@/lib/motion";

import Image from "next/image";

const STORY_POINTS = [
    { id: 1, title: "Trusted by 1,205 Patients", subtitle: "A legacy of precision and care.", color: "bg-bg-primary", image: "/service_pathology.png" },
    { id: 2, title: "Expert Radiologists", subtitle: "Led by Dr. Mirchia with decades of experience.", color: "bg-accent-teal/10", image: "/service_xray.png" },
    { id: 3, title: "Comfortable HSG", subtitle: "Painless, guided procedures that put you at ease.", color: "bg-accent-coral/10", image: "/service_hsg.png" },
    { id: 4, title: "Pregnancy Care", subtitle: "Clear, supportive guidance for every trimester.", color: "bg-bg-primary", image: "/service_ultrasound.png" },
    { id: 5, title: "Modern Facility", subtitle: "Clean, hygienic, and state-of-the-art technology.", color: "bg-accent-teal/5", image: "/service_xray.png" },
];

export default function DataStory() {
    // Calculate horizontal translation based on scroll
    // We want to pin the section for a while.
    // Actually, standard horiz-scroll pattern:
    // Container height = 300vh. Sticky div inside.
    // Transform x from 0 to -100% * (N-1)

    // Refined scroll tracking for sticky behavior
    const stickyRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress: stickyProgress } = useScroll({
        target: stickyRef,
        offset: ["start start", "end end"]
    });

    const x = useTransform(stickyProgress, [0, 1], ["0%", "-80%"]); // -80% because we show 1 slide fully + partials

    return (
        <section ref={stickyRef} className="relative h-[400vh] bg-bg-primary">
            <div className="sticky top-0 flex h-screen items-center overflow-hidden">
                <motion.div
                    style={{ x }}
                    className="flex gap-10 pl-10 md:pl-20"
                >
                    {STORY_POINTS.map((point) => (
                        <div
                            key={point.id}
                            className={`relative w-[80vw] md:w-[60vw] h-[70vh] flex-shrink-0 rounded-3xl border border-white/10 overflow-hidden flex flex-col justify-end p-8 md:p-16 group`}
                        >
                            {/* Background Image */}
                            <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                                <Image
                                    src={point.image}
                                    alt={point.title}
                                    fill
                                    className="object-cover opacity-60"
                                />
                                <div className={`absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/50 to-transparent`} />
                            </div>

                            {/* Content */}
                            <div className="relative z-10 transition-transform duration-500 group-hover:-translate-y-2">
                                <h2 className="text-4xl md:text-6xl font-display font-bold mb-4 text-white">
                                    {point.title}
                                </h2>
                                <p className="text-xl md:text-2xl text-text-secondary font-light max-w-xl">
                                    {point.subtitle}
                                </p>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
