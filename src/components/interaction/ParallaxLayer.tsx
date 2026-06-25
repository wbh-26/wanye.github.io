"use client";

import { CSSProperties, ReactNode } from "react";
import { useMouseParallax } from "@/lib/useMouseParallax";
import { cn } from "@/lib/cn";

type ParallaxLayerProps = {
  children: ReactNode;
  strength?: number;
  className?: string;
  style?: CSSProperties;
};

export function ParallaxLayer({ children, strength = 16, className, style }: ParallaxLayerProps) {
  const { x, y } = useMouseParallax(strength);

  return (
    <div
      className={cn("will-change-transform", className)}
      style={{ transform: `translate3d(${x}px, ${y}px, 0)`, ...style }}
    >
      {children}
    </div>
  );
}
