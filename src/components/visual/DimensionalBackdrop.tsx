"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { visualTokens } from "@/data/visualTokens";
import { useReducedMotionMode } from "@/lib/useReducedMotionMode";

const themeBySection = visualTokens.sectionThemes;

export function DimensionalBackdrop() {
  const reducedMotion = useReducedMotionMode();

  useEffect(() => {
    if (reducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-section]"));
    const triggers = sections.map((section) => {
      const sectionName = section.dataset.section as keyof typeof themeBySection;
      const theme = themeBySection[sectionName] ?? themeBySection.hero;

      return ScrollTrigger.create({
        trigger: section,
        start: "top 68%",
        end: "bottom 38%",
        onEnter: () => {
          gsap.to(document.documentElement, {
            "--site-bg": theme.bg,
            "--site-accent": theme.accent,
            duration: 0.9,
            ease: "power2.out",
          });
        },
        onEnterBack: () => {
          gsap.to(document.documentElement, {
            "--site-bg": theme.bg,
            "--site-accent": theme.accent,
            duration: 0.9,
            ease: "power2.out",
          });
        },
      });
    });

    return () => {
      triggers.forEach((trigger) => trigger.kill());
    };
  }, [reducedMotion]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[var(--site-bg)]">
      <div className="absolute inset-0 dimensional-radial" />
      <div className="absolute inset-0 opacity-[0.045] noise-texture" />
      <div className="absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 blur-[0.3px]" />
    </div>
  );
}
