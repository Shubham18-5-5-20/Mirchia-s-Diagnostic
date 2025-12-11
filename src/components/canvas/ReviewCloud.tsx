"use client";

import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useTier } from "@/components/providers/TierProvider";
import { REVIEWS } from "@/lib/reviews";
import { Html } from "@react-three/drei";

const TEMP_OBJECT = new THREE.Object3D();
const TEMP_COLOR = new THREE.Color();

export default function ReviewCloud() {
    const { tier } = useTier();
    const meshRef = useRef<THREE.InstancedMesh>(null);
    const [hovered, setHover] = useState<number | null>(null);

    // Tier 1: 1205 particles. Tier 2: 300 particles. Tier 3: 0 (Component unmounted by parent)
    const count = tier === 2 ? 300 : REVIEWS.length;

    const particles = useMemo(() => {
        const data = [];
        for (let i = 0; i < count; i++) {
            const x = (Math.random() - 0.5) * 10;
            const y = (Math.random() - 0.5) * 10;
            const z = (Math.random() - 0.5) * 5;
            const factor = 0.5 + Math.random();
            data.push({ x, y, z, factor, speed: Math.random() * 0.2 });
        }
        return data;
    }, [count]);

    useFrame((state) => {
        if (!meshRef.current) return;

        const time = state.clock.getElapsedTime();

        particles.forEach((particle, i) => {
            // Floating animation
            let { x, y, z, factor, speed } = particle;

            // Gentle float
            y += Math.sin(time * speed + x) * 0.01;

            TEMP_OBJECT.position.set(x, y, z);

            // Scale up on hover
            const isHovered = hovered === i;
            const scale = isHovered ? 1.5 : 1;
            TEMP_OBJECT.scale.set(scale, scale, scale);

            TEMP_OBJECT.updateMatrix();
            meshRef.current!.setMatrixAt(i, TEMP_OBJECT.matrix);

            // Color update
            if (isHovered) {
                TEMP_COLOR.set("#FF7F6A"); // Coral
            } else {
                TEMP_COLOR.set("#0DE2D0"); // Teal
            }
            meshRef.current!.setColorAt(i, TEMP_COLOR);
        });

        meshRef.current.instanceMatrix.needsUpdate = true;
        if (meshRef.current.instanceColor) meshRef.current.instanceColor.needsUpdate = true;
    });

    return (
        <>
            <instancedMesh
                ref={meshRef}
                args={[undefined, undefined, count]}
                onPointerOver={(e) => {
                    e.stopPropagation();
                    setHover(e.instanceId!);
                }}
                onPointerOut={(e) => setHover(null)}
            >
                <sphereGeometry args={[0.05, 16, 16]} />
                <meshStandardMaterial toneMapped={false} color="#0DE2D0" transparent opacity={0.8} />
            </instancedMesh>

            {/* HTML filter or overlay tooltip could go here */}
            {hovered !== null && (
                <Html>
                    <div className="bg-bg-primary border border-accent-teal p-2 rounded shadow-lg text-xs w-48 pointer-events-none">
                        <p className="font-bold text-accent-teal">Patient Says:</p>
                        <p className="text-white line-clamp-2">{REVIEWS[hovered]?.text}</p>
                    </div>
                </Html>
            )}
        </>
    );
}
