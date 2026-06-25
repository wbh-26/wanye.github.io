"use client";

import { useEffect, useState } from "react";

export const sectionCoordinates = [
  { id: "hero", label: "00 / 着陆点", deviceLabel: "着陆点" },
  { id: "about", label: "01 / 漂浮物", deviceLabel: "漂浮物" },
  { id: "works", label: "02 / 作品残影", deviceLabel: "作品残影" },
  { id: "process", label: "03 / 自我注释", deviceLabel: "自我注释" },
  { id: "contact", label: "04 / 留下坐标", deviceLabel: "留下坐标" },
] as const;

export type SectionCoordinateId = (typeof sectionCoordinates)[number]["id"];

export function useActiveSection() {
  const [activeSection, setActiveSection] = useState<SectionCoordinateId>("hero");

  useEffect(() => {
    const updateActiveSection = () => {
      const centerY = window.innerHeight * 0.5;
      let closest: { id: SectionCoordinateId; distance: number } = {
        id: "hero",
        distance: Number.POSITIVE_INFINITY,
      };

      sectionCoordinates.forEach((section) => {
        const element = document.getElementById(section.id);
        if (!element) return;

        const rect = element.getBoundingClientRect();
        const containsCenter = rect.top <= centerY && rect.bottom >= centerY;
        const sectionCenter = rect.top + rect.height * 0.5;
        const distance = containsCenter ? 0 : Math.abs(sectionCenter - centerY);

        if (distance < closest.distance) {
          closest = { id: section.id, distance };
        }
      });

      setActiveSection(closest.id);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return activeSection;
}
