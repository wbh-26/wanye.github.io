"use client";

import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import { useMouseParallax } from "@/lib/useMouseParallax";
import { useReducedMotionMode } from "@/lib/useReducedMotionMode";
import { cn } from "@/lib/cn";

type FloatingFragmentsProps = {
  scene?: "hero" | "works" | "contact";
  className?: string;
};

const fragments = [
  { kind: "glass", className: "left-[12%] top-[14%] h-28 w-20 rotate-[-14deg]", x: 16, y: -14, delay: 0 },
  { kind: "label", className: "right-[18%] top-[16%] h-12 w-48 rotate-[10deg]", x: -18, y: 12, delay: -3 },
  { kind: "film", className: "bottom-[22%] right-[26%] h-32 w-24 rotate-[17deg]", x: 14, y: 20, delay: -5 },
  { kind: "line", className: "bottom-[16%] left-[10%] h-10 w-64 rotate-[-8deg]", x: -12, y: -14, delay: -7 },
  { kind: "paper", className: "left-[38%] top-[23%] h-20 w-32 rotate-[5deg]", x: 10, y: 18, delay: -2 },
];

const sceneOpacity: Record<NonNullable<FloatingFragmentsProps["scene"]>, string> = {
  hero: "opacity-80",
  works: "opacity-55",
  contact: "opacity-40",
};

function fragmentClass(kind: string) {
  if (kind === "glass") return "hero-glass-fragment";
  if (kind === "film") return "film-panel";
  if (kind === "paper") return "paper-panel";
  return "hero-design-fragment";
}

export function FloatingFragments({ scene = "hero", className }: FloatingFragmentsProps) {
  const parallax = useMouseParallax(scene === "hero" ? 18 : 9);
  const reducedMotion = useReducedMotionMode();

  return (
    <motion.div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0", sceneOpacity[scene], className)}
      style={{ x: parallax.x, y: parallax.y }}
    >
      {fragments.map((fragment, index) => (
        <motion.div
          key={`${fragment.kind}-${fragment.className}`}
          className={cn("absolute", fragmentClass(fragment.kind), fragment.className)}
          style={
            {
              "--float-x": `${fragment.x}px`,
              "--float-y": `${fragment.y}px`,
              "--float-rotate": index % 2 ? "8deg" : "-8deg",
              animationDelay: `${fragment.delay}s`,
            } as CSSProperties
          }
          animate={reducedMotion ? undefined : { opacity: [0.42, 0.85, 0.42] }}
          transition={{ duration: 7 + index, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </motion.div>
  );
}
