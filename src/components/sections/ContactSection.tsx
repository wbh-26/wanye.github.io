"use client";

import { motion } from "framer-motion";
import { SectionFrame } from "@/components/layout/SectionFrame";
import { EditorialUI } from "@/components/editorial/EditorialUI";
import { siteContent } from "@/data/siteContent";
import { motionConfig } from "@/data/motionConfig";

export function ContactSection() {
  return (
    <SectionFrame id="contact" label="出口" badgeMaterial="metal" className="cinematic-section text-white">
      <div className="contact-final-frame exit-final-frame">
        <div className="contact-light-core" aria-hidden="true" />
        <div className="exit-map-ghost" aria-hidden="true">
          <span className="exit-map-node exit-map-node-a" />
          <span className="exit-map-node exit-map-node-b" />
          <span className="exit-map-node exit-map-node-c" />
          <span className="exit-map-line exit-map-line-a" />
          <span className="exit-map-line exit-map-line-b" />
        </div>
        <EditorialUI
          index="04"
          eyebrow="Exit coordinate / faint collision"
          title="出口"
          body="坐标线开始退场，标签还剩一点残影。这里不需要按钮，只留下屏幕两端轻轻碰过的证据。"
          align="center"
          className="contact-editorial exit-editorial"
        >
          <motion.div
            className="exit-copy exit-system-copy"
            initial={{ opacity: 0, y: 20, filter: "blur(12px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1, ease: motionConfig.easing }}
          >
            {siteContent.exitLines.map((line, index) => (
              <p key={`${line}-${index}`}>{line}</p>
            ))}
          </motion.div>
        </EditorialUI>
      </div>
    </SectionFrame>
  );
}
