"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { useTier } from "@/components/providers/TierProvider";
import dynamic from "next/dynamic";

const Blob = dynamic(() => import("./Blob"), { ssr: false });

export default function HeroCanvas() {
    const { tier } = useTier();

    if (tier === 3) {
        // TIER 3 FALLBACK: CSS Gradient
        return (
            <div
                className="absolute inset-0 w-full h-full bg-bg-primary overflow-hidden pointer-events-none"
                aria-hidden="true"
            >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-accent-teal/20 blur-[100px] rounded-full animate-pulse" />
                <div className="absolute top-1/3 left-1/3 w-[60vw] h-[60vw] bg-accent-coral/10 blur-[80px] rounded-full mix-blend-screen" />
            </div>
        );
    }

    return (
        <div className="absolute inset-0 w-full h-full z-0">
            <Canvas
                camera={{ position: [0, 0, 5], fov: 45 }}
                dpr={[1, 2]} // limit pixel ratio for performance
                gl={{ antialias: tier === 1 }} // disable AA on tier 2
            >
                <ambientLight intensity={0.5} />
                <directionalLight position={[5, 5, 5]} intensity={1} />
                <Suspense fallback={null}>
                    <Blob />
                </Suspense>
            </Canvas>
        </div>
    );
}
