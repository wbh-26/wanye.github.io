"use client";

import { sectionCoordinates, useActiveSection } from "@/lib/useActiveSection";
import { cn } from "@/lib/cn";

export function TopGuideNav() {
  const activeSection = useActiveSection();

  return (
    <nav className="top-guide-nav" aria-label="空间坐标导览">
      <a href="#hero" className="top-guide-mark" aria-label="回到着陆点">
        ANTIPODE MAP
      </a>
      <div className="top-guide-links">
        {sectionCoordinates.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={activeSection === item.id ? "location" : undefined}
            className={cn("top-guide-link", activeSection === item.id && "is-active")}
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
