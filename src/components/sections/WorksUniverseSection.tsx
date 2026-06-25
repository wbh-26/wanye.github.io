"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionFrame } from "@/components/layout/SectionFrame";
import { WorkDetailModal } from "@/components/works/WorkDetailModal";
import { WorksUniverse } from "@/components/sections/WorksUniverse";
import { WorkItem, siteContent } from "@/data/siteContent";
import { motionConfig } from "@/data/motionConfig";

export function WorksUniverseSection() {
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);

  return (
    <SectionFrame id="works" label="对跖点协议" badgeMaterial="glass" className="cinematic-section text-white">
      <WorksUniverse onOpen={setSelectedWork} />
      <motion.article
        className="protocol-system-panel"
        initial={{ opacity: 0, y: 34, filter: "blur(14px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.95, ease: motionConfig.easing }}
      >
        <div className="protocol-panel-meta">
          <span>PROTOCOL / 02</span>
          <span>COORDINATE DECLARATION</span>
        </div>
        <div className="protocol-panel-grid">
          <h2>{siteContent.protocolTitle}</h2>
          <div className="protocol-lines">
            {siteContent.protocolLines.map((line, index) => (
              <p key={line} className={`protocol-line protocol-line-${index + 1}`}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {line}
              </p>
            ))}
          </div>
        </div>
        <div className="protocol-panel-axis" aria-hidden="true" />
      </motion.article>
      <WorkDetailModal work={selectedWork} onClose={() => setSelectedWork(null)} />
    </SectionFrame>
  );
}
