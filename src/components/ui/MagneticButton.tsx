"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { useCursor } from "@/components/providers/CursorProvider";
import { useTier } from "@/components/providers/TierProvider";
import { SPRING_MAGNETIC } from "@/lib/motion";
import clsx from "clsx";

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    className?: string;
    variant?: "primary" | "secondary" | "outline";
}

export default function MagneticButton({ children, className, variant = "primary", ...props }: MagneticButtonProps) {
    const ref = useRef<HTMLButtonElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const { setCursorVariant, setCursorText } = useCursor();
    const { tier } = useTier();

    const handleMouseOver = () => {
        setCursorVariant("button");
    };

    const handleMouseLeave = () => {
        setCursorVariant("default");
        setPosition({ x: 0, y: 0 });
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (tier !== 1) return; // Disable magnetic effect on lower tiers

        const { clientX, clientY } = e;
        const { height, width, left, top } = ref.current!.getBoundingClientRect();
        const middleX = clientX - (left + width / 2);
        const middleY = clientY - (top + height / 2);

        setPosition({ x: middleX * 0.5, y: middleY * 0.5 }); // 0.5 is magnetic pull strength
    };

    const variants = {
        primary: "bg-accent-teal text-bg-primary hover:bg-white",
        secondary: "bg-transparent border border-white/20 text-white hover:border-white hover:bg-white/5",
        outline: "border border-accent-teal text-accent-teal hover:bg-accent-teal hover:text-bg-primary",
    };

    return (
        <motion.button
            ref={ref}
            className={clsx(
                "relative rounded-full px-8 py-4 text-sm uppercase tracking-widest font-bold transition-colors overflow-hidden",
                variants[variant],
                className
            )}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onMouseEnter={handleMouseOver}
            animate={{ x: position.x, y: position.y }}
            transition={{ type: "spring", ...SPRING_MAGNETIC }}
            whileTap={{ scale: 0.95 }}
            {...(props as any)} // framer-motion types vs react types conflict workaround
        >
            <span className="relative z-10">{children}</span>
            {/* Optional: Ripple could be added here */}
        </motion.button>
    );
}
