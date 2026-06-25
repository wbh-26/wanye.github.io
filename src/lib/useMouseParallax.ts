"use client";

import { useEffect, useState } from "react";
import { useReducedMotionMode } from "./useReducedMotionMode";

export function useMouseParallax(strength = 18) {
  const reduced = useReducedMotionMode();
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (reduced) return;

    const handleMove = (event: PointerEvent) => {
      const x = (event.clientX / window.innerWidth - 0.5) * strength;
      const y = (event.clientY / window.innerHeight - 0.5) * strength;
      setPosition({ x, y });
    };

    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, [reduced, strength]);

  return reduced ? { x: 0, y: 0 } : position;
}
