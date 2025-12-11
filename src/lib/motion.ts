export const EASING_FLUID = [0.25, 0.4, 0.25, 0.9] as const; // Smooth CSS-like bezier
export const SPRING_MAGNETIC = { stiffness: 150, damping: 15, mass: 0.1 };
export const SPRING_TILT = { stiffness: 120, damping: 18 };
export const SPRING_BLOB = { stiffness: 40, damping: 10 };

export const DURATION_MORPH = 0.8;
export const DURATION_FADE = 0.4;

export const MAX_TILT = 12; // degrees
export const CURSOR_MAGNET_RADIUS = 80; // px

export const MOTION_REDUCED = {
    opacity: 1,
    transform: "none",
    transition: { duration: 0.2 },
};

// Animation variants for Framer Motion
export const fadeUpVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { ease: EASING_FLUID, duration: 0.8 }
    }
};

export const staggerContainer = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.1 }
    }
};
