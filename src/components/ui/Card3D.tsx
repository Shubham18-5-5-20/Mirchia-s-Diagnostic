"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { SPRING_TILT, MAX_TILT } from "@/lib/motion";
import { useTier } from "@/components/providers/TierProvider";

export default function Card3D({ children, className }: { children: React.ReactNode, className?: string }) {
    const { tier } = useTier();
    const ref = useRef<HTMLDivElement>(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x, SPRING_TILT);
    const mouseYSpring = useSpring(y, SPRING_TILT);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [MAX_TILT, -MAX_TILT]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-MAX_TILT, MAX_TILT]);

    const handleMouseMove = (e: React.MouseEvent) => {
        if (tier > 1) return; // Disable tilt on lower tiers

        const rect = ref.current!.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;

        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;

        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    if (tier > 1) {
        return (
            <div className={`relative bg-surface-1 border border-white/5 rounded-2xl p-8 hover:bg-surface-2 transition-colors ${className}`}>
                {children}
            </div>
        );
    }

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            className={`relative bg-surface-1 border border-white/5 rounded-2xl p-8 perspective-1000 group ${className}`}
        >
            <div style={{ transform: "translateZ(20px)" }} className="pointer-events-none">
                {children}
            </div>

            {/* Glow Effect */}
            <motion.div
                style={{
                    opacity: useTransform(mouseXSpring, [-0.5, 0.5], [0, 0.4]),
                    background: "radial-gradient(circle at center, rgba(13, 226, 208, 0.3), transparent 70%)",
                    x: useTransform(mouseXSpring, [-0.5, 0.5], ["-50%", "50%"]), // Move glow opposite?
                }}
                className="absolute inset-0 z-[-1] rounded-2xl opacity-0 transition-opacity"
            />
        </motion.div>
    );
}
