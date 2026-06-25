"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";
import { useReducedMotionMode } from "@/lib/useReducedMotionMode";

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

export function IdentityPendantBadge() {
  const reducedMotion = useReducedMotionMode();
  const swing = useMotionValue(0);
  const rotate = useSpring(swing, {
    stiffness: 150,
    damping: 13,
    mass: 0.52,
  });
  const nudgeFromX = (clientX: number, rect: DOMRect) => {
    if (reducedMotion) return;

    const localX = clientX - rect.left;
    const offset = (localX / rect.width - 0.5) * 12;
    swing.set(clamp(offset, -6, 6));
  };

  useEffect(() => {
    if (reducedMotion) return;

    let lastScrollY = window.scrollY;
    let settleTimer = 0;

    const onScroll = () => {
      const delta = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      swing.set(clamp(delta * 0.18, -8, 8));
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => swing.set(0), 110);
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(settleTimer);
    };
  }, [reducedMotion, swing]);

  return (
    <div
      className="identity-pendant"
      aria-label="floating map badge"
      onMouseEnter={() => {
        if (!reducedMotion) swing.set(-4);
      }}
      onMouseMove={(event) => nudgeFromX(event.clientX, event.currentTarget.getBoundingClientRect())}
      onPointerMove={(event) => {
        nudgeFromX(event.clientX, event.currentTarget.getBoundingClientRect());
      }}
      onPointerLeave={() => swing.set(0)}
      onMouseLeave={() => swing.set(0)}
    >
      <div className="identity-pendant-anchor" aria-hidden="true">
        <span />
      </div>
      <div className="identity-pendant-chain" aria-hidden="true" />
      <motion.a
        href="#about"
        className="identity-hanging-tag"
        style={{ rotate }}
        initial={reducedMotion ? false : { opacity: 0, y: -12, rotate: -4 }}
        animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, rotate: 0 }}
        whileHover={
          reducedMotion
            ? undefined
            : {
                y: 5,
                scale: 1.035,
                transition: { type: "spring", stiffness: 320, damping: 12 },
              }
        }
        whileTap={reducedMotion ? undefined : { y: 8, scale: 0.98 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Jump to fragment field"
      >
        <span className="identity-tag-ring" aria-hidden="true" />
        <span className="identity-tag-kicker">MAP NODE</span>
        <span className="identity-tag-title">对跖点</span>
        <span className="identity-tag-line" aria-hidden="true" />
      </motion.a>
    </div>
  );
}
