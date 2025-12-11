"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, shaderMaterial } from "@react-three/drei";
import * as THREE from "three";
// @ts-ignore
import { extend } from "@react-three/fiber";
import { useTier } from "@/components/providers/TierProvider";

// --- Custom Shader Material (Tier 1) ---
const BlobShaderMaterial = shaderMaterial(
    {
        uTime: 0,
        uColorA: new THREE.Color("#0C1022"),
        uColorB: new THREE.Color("#0DE2D0"),
        uColorC: new THREE.Color("#FF7F6A"),
        uMouse: new THREE.Vector2(0, 0),
    },
    // Vertex Shader
    `
    varying vec2 vUv;
    varying float vDisplacement;
    uniform float uTime;
    uniform vec2 uMouse;

    // Simplex Noise (simplified for brevity)
    // Source: https://gist.github.com/patriciogonzalezvivo/670c22f3966e662d2f83
    vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
    float snoise(vec2 v){
      const vec4 C = vec4(0.211324865405187, 0.366025403784439,
               -0.577350269189626, 0.024390243902439);
      vec2 i  = floor(v + dot(v, C.yy) );
      vec2 x0 = v -   i + dot(i, C.xx);
      vec2 i1;
      i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
      vec4 x12 = x0.xyxy + C.xxzz;
      x12.xy -= i1;
      i = mod(i, 289.0);
      vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
      + i.x + vec3(0.0, i1.x, 1.0 ));
      vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
      m = m*m ;
      m = m*m ;
      vec3 x = 2.0 * fract(p * C.www) - 1.0;
      vec3 h = abs(x) - 0.5;
      vec3 ox = floor(x + 0.5);
      vec3 a0 = x - ox;
      m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
      vec3 g;
      g.x  = a0.x  * x0.x  + h.x  * x0.y;
      g.yz = a0.yz * x12.xz + h.yz * x12.yw;
      return 130.0 * dot(m, g);
    }

    void main() {
      vUv = uv;
      vec3 pos = position;
      
      // Noise displacement
      float noise = snoise(uv * 3.0 + uTime * 0.2);
      
      // Mouse influence
      float dist = distance(uv, uMouse);
      float mouseEffect = smoothlyStep(0.5, 0.0, dist) * 0.2;
      
      pos += normal * (noise * 0.5 + mouseEffect);
      vDisplacement = noise;

      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
    
    // Polyfill for older GLSL versions if needed, but smoothlyStep isn't standard function name? 
    // Using standard smoothstep:
    float smoothlyStep(float edge0, float edge1, float x) {
      return smoothstep(edge0, edge1, x);
    }
  `,
    // Fragment Shader
    `
    varying vec2 vUv;
    varying float vDisplacement;
    uniform vec3 uColorA;
    uniform vec3 uColorB;
    uniform vec3 uColorC;

    void main() {
      // Mix colors based on displacement
      vec3 color = mix(uColorA, uColorB, vDisplacement + 0.5);
      color = mix(color, uColorC, vDisplacement * 0.5); // Add coral accents
      
      gl_FragColor = vec4(color, 1.0);
    }
  `
);

extend({ BlobShaderMaterial });

export default function Blob() {
    const meshRef = useRef<THREE.Mesh>(null);
    const materialRef = useRef<any>(null);
    const { tier } = useTier();

    useFrame((state) => {
        if (!materialRef.current) return;

        // Update time
        if (tier === 1) {
            materialRef.current.uTime = state.clock.getElapsedTime();
            // lerp mouse for smoothness? For now direct map
            const mouse = state.pointer; // normalized -1 to 1
            // Map to 0-1 for UV space approx
            materialRef.current.uMouse = new THREE.Vector2((mouse.x + 1) / 2, (mouse.y + 1) / 2);
        }
    });

    // TIER 2: MeshDistortMaterial (Cheaper than custom shader with noise sometimes, or just optimized)
    // Actually r3f's MeshDistortMaterial is quite heavy too. 
    // Let's use MeshWobbleMaterial or just standard MeshPhysicalMaterial for Tier 2 if we want real savings.
    // But user plan said "MeshDistortMaterial". We'll stick to plan.

    if (tier === 2) {
        return (
            <mesh ref={meshRef} position={[0, 0, 0]} scale={2.5}>
                <sphereGeometry args={[1, 64, 64]} />
                <MeshDistortMaterial
                    color="#0DE2D0"
                    attach="material"
                    distort={0.4}
                    speed={2}
                    roughness={0.2}
                />
            </mesh>
        );
    }

    // TIER 1: Custom Shader
    return (
        <mesh ref={meshRef} position={[0, 0, 0]} scale={2.8}>
            <sphereGeometry args={[1, 128, 128]} />
            {/* @ts-ignore */}
            <blobShaderMaterial
                ref={materialRef}
                transparent
            />
        </mesh>
    );
}
