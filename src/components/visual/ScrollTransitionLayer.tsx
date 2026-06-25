"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotionMode } from "@/lib/useReducedMotionMode";

const transitionNotes = [
  "glass fragments become method tags",
  "keywords scatter into visual samples",
  "floating works flatten into desk layers",
  "materials converge to contact light",
];

export function ScrollTransitionLayer() {
  const reducedMotion = useReducedMotionMode();
  const { scrollYProgress } = useScroll();

  const heroToAbout = useTransform(scrollYProgress, [0.04, 0.14, 0.23], [0, 0.72, 0]);
  const aboutToWorks = useTransform(scrollYProgress, [0.23, 0.33, 0.43], [0, 0.78, 0]);
  const worksToProcess = useTransform(scrollYProgress, [0.48, 0.58, 0.68], [0, 0.82, 0]);
  const processToContact = useTransform(scrollYProgress, [0.72, 0.84, 0.96], [0, 0.76, 0]);
  const glassScale = useTransform(scrollYProgress, [0.05, 0.22], [1.18, 0.82]);
  const deskRotate = useTransform(scrollYProgress, [0.48, 0.68], [-8, 0]);

  if (reducedMotion) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[8] overflow-hidden">
      <motion.div className="dimension-transition dimension-transition-glass" style={{ opacity: heroToAbout, scale: glassScale }}>
        <div className="dimension-glass-pane left-[14%] top-[18%] h-48 w-32 rotate-[-18deg]" />
        <div className="dimension-glass-pane right-[17%] top-[16%] h-56 w-40 rotate-[14deg]" />
        <div className="dimension-tag-cloud left-[32%] top-[42%]">Brand System</div>
        <div className="dimension-tag-cloud right-[30%] top-[52%]">Motion Narrative</div>
      </motion.div>

      <motion.div className="dimension-transition dimension-transition-works" style={{ opacity: aboutToWorks }}>
        {Array.from({ length: 16 }).map((_, index) => (
          <span
            key={index}
            className="dimension-work-dot"
            style={{
              left: `${8 + ((index * 17) % 84)}%`,
              top: `${18 + ((index * 23) % 62)}%`,
              animationDelay: `${index * -0.35}s`,
            }}
          />
        ))}
      </motion.div>

      <motion.div className="dimension-transition dimension-transition-desk" style={{ opacity: worksToProcess, rotate: deskRotate }}>
        <div className="dimension-desk-sheet left-[18%] top-[24%] h-40 w-56 rotate-[-8deg]" />
        <div className="dimension-desk-sheet right-[20%] top-[32%] h-32 w-64 rotate-[5deg]" />
        <div className="dimension-desk-line left-[24%] top-[55%] w-[52%]" />
      </motion.div>

      <motion.div className="dimension-transition dimension-transition-contact" style={{ opacity: processToContact }}>
        <div className="dimension-contact-core" />
        {transitionNotes.map((note, index) => (
          <span
            key={note}
            className="dimension-closing-note"
            style={{
              left: `${18 + index * 18}%`,
              top: `${28 + (index % 2) * 30}%`,
              animationDelay: `${index * -0.8}s`,
            }}
          >
            {note}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
