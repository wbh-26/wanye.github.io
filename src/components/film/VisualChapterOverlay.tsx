"use client";

import { useEffect, useState } from "react";

const chapters = [
  { range: "00-20", id: "着陆点", label: "误入 / opening field" },
  { range: "20-40", id: "无意义堆积", label: "残片 / tag field" },
  { range: "40-65", id: "对跖点协议", label: "声明 / system panel" },
  { range: "65-85", id: "遗留物", label: "档案 / object index" },
  { range: "85-100", id: "出口", label: "轻微告别 / fade map" },
];

function chapterFromProgress(progress: number) {
  if (progress < 0.2) return 0;
  if (progress < 0.4) return 1;
  if (progress < 0.65) return 2;
  if (progress < 0.85) return 3;
  return 4;
}

export function VisualChapterOverlay() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleProgress = (event: Event) => {
      setProgress((event as CustomEvent<number>).detail);
    };

    window.addEventListener("film-progress", handleProgress);
    return () => window.removeEventListener("film-progress", handleProgress);
  }, []);

  const active = chapters[chapterFromProgress(progress)];

  return (
    <aside className="visual-chapter-overlay" aria-label="章节坐标进度">
      <div className="visual-chapter-index">{active.range}</div>
      <div className="visual-chapter-copy">
        <span>{active.id}</span>
        <strong>{active.label}</strong>
      </div>
      <div className="visual-chapter-rail">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
    </aside>
  );
}
