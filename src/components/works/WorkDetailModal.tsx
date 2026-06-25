"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { WorkItem } from "@/data/siteContent";
import { MaterialCard } from "@/components/visual/MaterialCard";

type WorkDetailModalProps = {
  work: WorkItem | null;
  onClose: () => void;
};

export function WorkDetailModal({ work, onClose }: WorkDetailModalProps) {
  return (
    <AnimatePresence>
      {work ? (
        <motion.div
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/72 px-5 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 36, scale: 0.96, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 36, scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-4xl"
            onClick={(event) => event.stopPropagation()}
          >
            <MaterialCard material={work.material} accent={work.accent} className="min-h-[540px] p-6 sm:p-8">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close work detail"
                className="absolute right-5 top-5 z-30 grid h-10 w-10 place-items-center border border-white/20 bg-black/30 text-white backdrop-blur transition-colors hover:bg-white/15"
              >
                <X size={18} />
              </button>
              <div className="relative z-20 grid min-h-[470px] gap-8 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="relative overflow-hidden border border-white/15 bg-black/35">
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        `radial-gradient(circle at 32% 22%, ${work.accent}88, transparent 31%), ` +
                        `radial-gradient(circle at 72% 66%, rgba(255,255,255,0.28), transparent 24%), ` +
                        `linear-gradient(135deg, rgba(255,255,255,0.12), rgba(0,0,0,0.22)), ` +
                        `repeating-linear-gradient(0deg, rgba(255,255,255,0.08) 0 1px, transparent 1px 18px)`,
                    }}
                  />
                  <div className="absolute inset-8 border border-white/20" />
                  <div className="absolute bottom-6 left-6 text-[10px] uppercase tracking-[0.28em] text-white/65">
                    visual study surface
                  </div>
                </div>
                <div className="flex flex-col justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.32em] opacity-65">{work.category} / {work.year}</p>
                    <h2 className="mt-6 text-5xl font-black uppercase leading-[0.9] sm:text-7xl">
                      {work.title}
                    </h2>
                    <p className="mt-8 max-w-xl text-base leading-8 opacity-75">{work.summary}</p>
                  </div>
                  <div className="mt-10 grid grid-cols-2 gap-3 text-xs uppercase tracking-[0.22em] opacity-70">
                    <span>Material: {work.material}</span>
                    <span>Accent: {work.accent}</span>
                    <span>Direction System</span>
                    <span>Visual Surface</span>
                  </div>
                </div>
              </div>
            </MaterialCard>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
