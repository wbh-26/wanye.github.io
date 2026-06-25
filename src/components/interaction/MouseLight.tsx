"use client";

import { useEffect } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { useReducedMotionMode } from "@/lib/useReducedMotionMode";

export function MouseLight() {
  const reducedMotion = useReducedMotionMode();
  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(-400);
  const x = useSpring(rawX, { stiffness: 90, damping: 28, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 90, damping: 28, mass: 0.45 });
  const background = useMotionTemplate`radial-gradient(420px circle at ${x}px ${y}px, rgba(255,255,255,0.115), rgba(216,177,90,0.055) 28%, transparent 62%)`;

  useEffect(() => {
    if (reducedMotion) return;

    const handlePointerMove = (event: PointerEvent) => {
      rawX.set(event.clientX);
      rawY.set(event.clientY);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [rawX, rawY, reducedMotion]);

  if (reducedMotion) return null;

  return <motion.div aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 mix-blend-screen" style={{ background }} />;
}
