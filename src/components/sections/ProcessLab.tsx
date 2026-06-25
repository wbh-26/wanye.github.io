"use client";

import { motion } from "framer-motion";
import { EditorialUI } from "@/components/editorial/EditorialUI";
import { siteContent } from "@/data/siteContent";
import { motionConfig } from "@/data/motionConfig";

const swatches = ["#ff4d4d", "#d8b15a", "#6bdcff", "#9effc9", "#f0e9db"];
const labNotes = ["KEYCAP", "NOTE", "CABLE", "SKETCH", "MELODY", "TODAY"];

export function ProcessLab() {
  return (
    <>
      <div className="chapter-grid-lines process-grid-lines" aria-hidden="true" />
      <div className="process-lab-cinematic remnants-lab-cinematic">
        <EditorialUI
          index="03"
          eyebrow="Object archive / residue index"
          title={siteContent.remnantsTitle}
          body="这些不是普通清单，而是被扫描、编号、悬挂在界面里的遗留物档案。每一项都像一个还没关闭的文件条目。"
          className="process-editorial"
        />
        <div className="process-desk remnants-desk">
          <div className="process-board process-board-large remnants-board">
            <span>archive scan surface</span>
            <div className="process-board-grid">
              {Array.from({ length: 8 }).map((_, index) => (
                <i key={index} />
              ))}
            </div>
          </div>
          <div className="process-board process-board-film remnants-film">
            <span>residue strip</span>
            <strong>v18 / 一点点调对</strong>
          </div>
          <div className="process-type-specimen remnants-specimen">
            <span>object index</span>
            <strong>Z</strong>
            <em>凹陷键帽 / repeated press</em>
          </div>
          <div className="process-swatches">
            {swatches.map((color, index) => (
              <motion.span
                key={color}
                style={{ backgroundColor: color }}
                whileHover={{ y: -8, rotate: index - 2 }}
                transition={{ type: "spring", stiffness: 320, damping: 18 }}
              />
            ))}
          </div>
          <div className="process-annotation-line process-annotation-line-a" />
          <div className="process-annotation-line process-annotation-line-b" />
          <div className="process-note-cloud remnants-note-cloud">
            {labNotes.map((note, index) => (
              <motion.span
                key={note}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.55, ease: motionConfig.easing, delay: index * 0.05 }}
              >
                {note}
              </motion.span>
            ))}
          </div>
          <div className="process-step-column archive-ledger">
            {siteContent.remnants.map((item, index) => (
              <motion.span
                key={item}
                whileHover={{ x: [0, -2, 2, -1, 1, 0], rotate: [0, -0.25, 0.25, 0] }}
                transition={{ duration: 0.24 }}
              >
                <em>{String(index + 1).padStart(2, "0")}</em>
                {item}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
