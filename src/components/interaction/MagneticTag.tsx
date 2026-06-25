"use client";

import type { ReactNode } from "react";
import { MouseEvent, useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

type MagneticTagProps = {
  children: ReactNode;
  className?: string;
};

export function MagneticTag({ children, className }: MagneticTagProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (event: MouseEvent<HTMLSpanElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;

    setOffset({
      x: (event.clientX - rect.left - rect.width / 2) * 0.18,
      y: (event.clientY - rect.top - rect.height / 2) * 0.18,
    });
  };

  return (
    <motion.span
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      className={cn(
        "glass-panel inline-flex rounded-full px-4 py-2 text-[10px] uppercase tracking-[0.22em] text-white/68",
        className,
      )}
      animate={{ x: offset.x, y: offset.y }}
      whileHover={{ scale: 1.055 }}
      transition={{ type: "spring", stiffness: 260, damping: 18, mass: 0.45 }}
    >
      {children}
    </motion.span>
  );
}
