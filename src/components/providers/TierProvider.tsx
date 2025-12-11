"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type PerformanceTier = 1 | 2 | 3;

interface TierContextType {
    tier: PerformanceTier;
    isLowPower: boolean;
}

const TierContext = createContext<TierContextType>({
    tier: 1,
    isLowPower: false,
});

export const useTier = () => useContext(TierContext);

export function TierProvider({ children }: { children: React.ReactNode }) {
    const [tier, setTier] = useState<PerformanceTier>(1);
    const [isLowPower, setIsLowPower] = useState(false);

    useEffect(() => {
        // 1. Check for Reduced Motion (Tier 3)
        const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
        if (mediaQuery.matches) {
            setTier(3);
            return;
        }

        // 2. Hardware Heuristics
        const concurrency = navigator.hardwareConcurrency || 4;
        // @ts-ignore - deviceMemory is experimental but useful
        const memory = (navigator as any).deviceMemory || 8;

        let detectedTier: PerformanceTier = 1;

        // Detect Low End Device
        if (concurrency < 4 || memory < 4) {
            detectedTier = 2;
        }

        // Very Low End
        if (concurrency <= 2 || memory <= 2) {
            detectedTier = 3;
        }

        // 3. Battery / Low Power Mode (Experimental)
        // @ts-ignore
        if (navigator.getBattery) {
            // @ts-ignore
            navigator.getBattery().then((battery) => {
                if (battery.saveMode) { // specific to some browsers mock
                    setIsLowPower(true);
                    if (detectedTier < 2) setTier(2);
                }
            });
        }

        setTier(detectedTier);

        console.log(`[Mirchia] Performance Tier Detected: ${detectedTier} (CPU: ${concurrency}, RAM: ${memory})`);

    }, []);

    return (
        <TierContext.Provider value={{ tier, isLowPower }}>
            {children}
        </TierContext.Provider>
    );
}
