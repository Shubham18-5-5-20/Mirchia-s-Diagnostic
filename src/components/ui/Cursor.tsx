"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useTier } from "@/components/providers/TierProvider";
import { useCursor } from "@/components/providers/CursorProvider";
import { SPRING_MAGNETIC, CURSOR_MAGNET_RADIUS } from "@/lib/motion";
import clsx from "clsx";

export default function Cursor() {
    const { tier } = useTier();
    const { cursorVariant, cursorText } = useCursor();

    const mouseX = useMotionValue(-100);
    const mouseY = useMotionValue(-100);

    // Physics springs
    const springConfig = { damping: 25, stiffness: 120, mass: 0.2 };
    const cursorX = useSpring(mouseX, springConfig);
    const cursorY = useSpring(mouseY, springConfig);

    useEffect(() => {
        if (tier !== 1) return; // Disable custom cursor logic tracking if not Tier 1

        const moveCursor = (e: MouseEvent) => {
            mouseX.set(e.clientX - 16); // Center offset (32px / 2)
            mouseY.set(e.clientY - 16);
        };

        window.addEventListener("mousemove", moveCursor);
        return () => window.removeEventListener("mousemove", moveCursor);
    }, [tier, mouseX, mouseY]);

    // If not Tier 1, return null (use system cursor)
    if (tier !== 1) return null;

    return (
        <>
            <style jsx global>{`
        /* Hide system cursor when custom cursor is active (Tier 1) */
        @media (pointer: fine) {
            body {
                cursor: none;
            }
            a, button, [role="button"] {
                 cursor: none;
            }
        }
      `}</style>

            <motion.div
                className={clsx(
                    "fixed top-0 left-0 w-8 h-8 rounded-full border border-accent-teal pointer-events-none z-[9999] mix-blend-difference flex items-center justify-center",
                    cursorVariant === "button" && "bg-accent-teal border-transparent scale-150 opacity-50",
                    cursorVariant === "text" && "w-1 h-8 rounded-none border-none bg-accent-coral",
                )}
                style={{
                    x: cursorX,
                    y: cursorY,
                }}
            >
                {cursorText && (
                    <span className="absolute top-10 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-widest text-text-primary whitespace-nowrap bg-bg-primary/80 px-2 py-1 rounded">
                        {cursorText}
                    </span>
                )}
            </motion.div>

            {/* Secondary trailing dot */}
            <motion.div
                className="fixed top-0 left-0 w-2 h-2 bg-accent-coral rounded-full pointer-events-none z-[9999] opacity-80"
                style={{
                    x: useSpring(mouseX, { damping: 40, stiffness: 200 }), // Snappier/Laggy relative
                    y: useSpring(mouseY, { damping: 40, stiffness: 200 }),
                    translateX: 12, // Offset to center relative to 32px
                    translateY: 12
                }}
            />
        </>
    );
}
