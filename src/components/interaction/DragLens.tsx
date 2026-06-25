"use client";

import { PointerEvent, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type DragLensProps = {
  className?: string;
};

export function DragLens({ className }: DragLensProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 58, y: 45 });

  const updatePosition = (event: PointerEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;

    setPosition({
      x: Math.max(12, Math.min(88, ((event.clientX - rect.left) / rect.width) * 100)),
      y: Math.max(12, Math.min(88, ((event.clientY - rect.top) / rect.height) * 100)),
    });
  };

  return (
    <div
      ref={ref}
      onPointerMove={updatePosition}
      className={cn("relative overflow-hidden border border-white/15 bg-black/20", className)}
    >
      <div className="absolute inset-0 process-map" />
      <div
        className="absolute h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/45 bg-white/[0.08] shadow-[0_0_42px_rgba(255,255,255,0.22)] backdrop-blur-sm"
        style={{ left: `${position.x}%`, top: `${position.y}%` }}
      >
        <div className="absolute inset-4 rounded-full border border-white/25" />
        <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/20" />
        <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-white/20" />
      </div>
    </div>
  );
}
