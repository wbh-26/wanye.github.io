"use client";

import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import { WorkItem } from "@/data/siteContent";
import { motionConfig } from "@/data/motionConfig";
import { MaterialCard } from "@/components/visual/MaterialCard";

type WorkObjectProps = {
  work: WorkItem;
  index: number;
  onOpen: (work: WorkItem) => void;
};

const positions = [
  "lg:col-start-1 lg:row-start-1",
  "lg:col-start-3 lg:row-start-1",
  "lg:col-start-2 lg:row-start-2",
  "lg:col-start-4 lg:row-start-2",
  "lg:col-start-1 lg:row-start-3",
  "lg:col-start-3 lg:row-start-3",
];

const objectOffsets = [
  { x: -10, y: -18, rotate: -3, z: 6 },
  { x: 18, y: 20, rotate: 2.5, z: 8 },
  { x: -22, y: 4, rotate: 1.5, z: 7 },
  { x: 8, y: -26, rotate: -2, z: 9 },
  { x: 16, y: 12, rotate: 3.5, z: 5 },
  { x: -8, y: -8, rotate: -1.5, z: 6 },
];

export function WorkObject({ work, index, onOpen }: WorkObjectProps) {
  const offset = objectOffsets[index % objectOffsets.length];

  return (
    <motion.button
      type="button"
      onClick={() => onOpen(work)}
      initial={{ opacity: 0, x: offset.x, y: offset.y + 44, rotate: offset.rotate, filter: "blur(12px)" }}
      whileInView={{ opacity: 1, x: offset.x, y: offset.y, rotate: offset.rotate, filter: "blur(0px)" }}
      whileHover={{
        y: offset.y - 20,
        rotateX: index % 2 === 0 ? 7 : -7,
        rotateY: index % 2 === 0 ? -8 : 8,
        scale: 1.035,
      }}
      viewport={{ once: true, amount: 0.28 }}
      transition={{ duration: 0.75, ease: motionConfig.easing, delay: index * 0.04 }}
      className={`group relative min-h-[280px] text-left perspective-1000 ${positions[index % positions.length]}`}
      style={
        {
          zIndex: offset.z,
          transformStyle: "preserve-3d",
          "--card-accent": work.accent,
        } as CSSProperties
      }
    >
      <MaterialCard
        material={work.material}
        accent={work.accent}
        className="glow-card h-full min-h-[280px] p-5 transition-shadow duration-500 group-hover:shadow-[0_34px_140px_rgba(255,255,255,0.18)]"
      >
        <div className="absolute inset-4 overflow-hidden border border-white/10">
          <div
            className="work-image-plane absolute inset-0 scale-100 opacity-80 transition-transform duration-700 group-hover:scale-110"
            style={{
              background:
                `radial-gradient(circle at 26% 18%, ${work.accent}66, transparent 28%), ` +
                `linear-gradient(135deg, rgba(255,255,255,0.18), transparent 30%), ` +
                `repeating-linear-gradient(90deg, rgba(255,255,255,0.08) 0 1px, transparent 1px 14px)`,
            }}
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_var(--hover-x,50%)_30%,rgba(255,255,255,0.18),transparent_34%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/65 to-transparent" />
        </div>
        <div className="absolute -right-8 top-10 z-20 rotate-90 text-[8px] uppercase tracking-[0.3em] opacity-0 transition-all duration-500 group-hover:right-0 group-hover:opacity-60">
          sample object / {work.material}
        </div>
        <div className="relative z-20 flex h-full flex-col justify-between">
          <div className="flex items-start justify-between gap-5">
            <span className="text-[10px] uppercase tracking-[0.34em] opacity-75">{work.category}</span>
            <span className="text-xs opacity-60">{work.year}</span>
          </div>
          <div className="translate-y-4 transition-transform duration-500 group-hover:translate-y-0">
            <p className="mb-3 max-w-[16rem] text-[11px] uppercase tracking-[0.22em] opacity-60">
              {work.imageHint}
            </p>
            <h3 className="max-w-[18rem] text-3xl font-black uppercase leading-[0.92] transition-transform duration-500 group-hover:translate-x-2">
              {work.title}
            </h3>
          </div>
        </div>
      </MaterialCard>
    </motion.button>
  );
}
