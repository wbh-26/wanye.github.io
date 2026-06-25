"use client";

import type { CSSProperties } from "react";
import { WorkItem, siteContent } from "@/data/siteContent";

type WorkShowcaseOverlayProps = {
  onOpen: (work: WorkItem) => void;
};

const sampleLayout = [
  { left: "2%", top: "8%", width: "26rem", height: "18rem", rotate: "-4deg" },
  { left: "40%", top: "0%", width: "18rem", height: "24rem", rotate: "5deg" },
  { left: "69%", top: "14%", width: "23rem", height: "15rem", rotate: "-2deg" },
  { left: "10%", top: "48%", width: "20rem", height: "17rem", rotate: "3deg" },
  { left: "44%", top: "43%", width: "28rem", height: "16rem", rotate: "-5deg" },
  { left: "76%", top: "53%", width: "16rem", height: "22rem", rotate: "4deg" },
];

export function WorkShowcaseOverlay({ onOpen }: WorkShowcaseOverlayProps) {
  return (
    <div className="work-showcase-overlay">
      <div className="work-showcase-axis work-showcase-axis-a" />
      <div className="work-showcase-axis work-showcase-axis-b" />
      {siteContent.works.map((work, index) => {
        const layout = sampleLayout[index % sampleLayout.length];

        return (
          <button
            key={work.id}
            type="button"
            onClick={() => onOpen(work)}
            className={`work-sample-object work-sample-${work.material}`}
            style={
              {
                "--sample-accent": work.accent,
                left: layout.left,
                top: layout.top,
                width: layout.width,
                minHeight: layout.height,
                rotate: layout.rotate,
              } as CSSProperties
            }
          >
            <span className="work-sample-image" />
            <span className="work-sample-meta">
              <span>{work.category}</span>
              <span>{work.year}</span>
            </span>
            <strong>{work.title}</strong>
            <em>{work.imageHint}</em>
            <span className="work-sample-note">残片索引 / {work.material}</span>
          </button>
        );
      })}
    </div>
  );
}
