"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useState } from "react";
import ReviewCloud from "@/components/canvas/ReviewCloud";
import { useTier } from "@/components/providers/TierProvider";
import MagneticButton from "@/components/ui/MagneticButton";

export default function ReviewWall() {
    const { tier } = useTier();
    const [filter, setFilter] = useState("All");

    return (
        <section className="relative h-screen bg-bg-primary overflow-hidden flex flex-col">
            {/* Header / Filters */}
            <div className="relative z-10 container py-12 flex flex-col md:flex-row justify-between items-center pointer-events-none">
                <div className="pointer-events-auto">
                    <h2 className="text-4xl font-display font-bold mb-2">1,205 Patient Stories</h2>
                    <p className="text-text-secondary">Explore real experiences from our community.</p>
                </div>

                <div className="flex gap-2 pointer-events-auto mt-4 md:mt-0">
                    {["All", "HSG", "Pregnancy", "Ultrasound"].map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-4 py-2 rounded-full text-xs uppercase tracking-widest border transition-colors ${filter === f
                                    ? "bg-accent-teal text-bg-primary border-accent-teal"
                                    : "bg-transparent border-white/10 text-text-secondary hover:border-white/30"
                                }`}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            {/* 3D Cloud */}
            <div className="absolute inset-0 top-20 z-0">
                {tier === 3 ? (
                    <div className="w-full h-full flex items-center justify-center">
                        <p className="text-text-secondary">3D Cloud Disabled (Reduced Motion)</p>
                        {/* Fallback Grid of reviews could go here */}
                    </div>
                ) : (
                    <Canvas camera={{ position: [0, 0, 15], fov: 50 }} dpr={[1, 2]}>
                        <ambientLight intensity={0.5} />
                        <pointLight position={[10, 10, 10]} />
                        <Suspense fallback={null}>
                            <ReviewCloud />
                        </Suspense>
                        {/* OrbitControls could be added for exploration, but we want auto-float mostly */}
                    </Canvas>
                )}
            </div>

            <div className="absolute bottom-10 w-full text-center z-10 pointer-events-none">
                <MagneticButton className="pointer-events-auto">Share Your Story</MagneticButton>
            </div>
        </section>
    );
}
