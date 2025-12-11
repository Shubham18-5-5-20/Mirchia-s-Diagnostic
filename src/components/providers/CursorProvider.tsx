"use client";

import React, { createContext, useContext, useState } from "react";

interface CursorContextType {
    cursorText: string | null;
    setCursorText: (text: string | null) => void;
    cursorVariant: "default" | "button" | "text" | "card";
    setCursorVariant: (variant: "default" | "button" | "text" | "card") => void;
}

const CursorContext = createContext<CursorContextType>({
    cursorText: null,
    setCursorText: () => { },
    cursorVariant: "default",
    setCursorVariant: () => { },
});

export const useCursor = () => useContext(CursorContext);

export function CursorProvider({ children }: { children: React.ReactNode }) {
    const [cursorText, setCursorText] = useState<string | null>(null);
    const [cursorVariant, setCursorVariant] = useState<"default" | "button" | "text" | "card">("default");

    return (
        <CursorContext.Provider value={{ cursorText, setCursorText, cursorVariant, setCursorVariant }}>
            {children}
        </CursorContext.Provider>
    );
}
