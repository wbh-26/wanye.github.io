"use client";

import type { CSSProperties } from "react";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SectionFrame } from "@/components/layout/SectionFrame";
import { MagneticTag } from "@/components/interaction/MagneticTag";
import { EditorialUI } from "@/components/editorial/EditorialUI";
import { siteContent } from "@/data/siteContent";
import { motionConfig } from "@/data/motionConfig";
import { useMouseParallax } from "@/lib/useMouseParallax";
import { cn } from "@/lib/cn";

const nodeLabels = [
  "光线记录",
  "井盖节点",
  "海报疲劳",
  "三点风扇",
  "小票归档",
  "像素位置",
  "美的副产物",
  "鼠标延伸",
];

export function AboutSection() {
  const parallax = useMouseParallax(28);
  const [, setBlankClicks] = useState(0);
  const [memoVisible, setMemoVisible] = useState(false);

  useEffect(() => {
    const idleTimer = window.setTimeout(() => setMemoVisible(true), 11000);
    return () => window.clearTimeout(idleTimer);
  }, []);

  useEffect(() => {
    if (!memoVisible) return;

    const retreatTimer = window.setTimeout(() => {
      setMemoVisible(false);
      setBlankClicks(0);
    }, 7200);

    return () => window.clearTimeout(retreatTimer);
  }, [memoVisible]);

  const handleBlankClick = () => {
    setBlankClicks((current) => {
      const next = current + 1;
      if (next >= 3) setMemoVisible(true);
      return next;
    });
  };

  return (
    <SectionFrame id="about" label="无意义堆积" badgeMaterial="glass" className="cinematic-section text-white">
      <div className="chapter-grid-lines" aria-hidden="true" />
      <div className={cn("method-interface consciousness-interface", memoVisible && "meaning-field-dimmed")} onClick={handleBlankClick}>
        <EditorialUI
          index="01"
          eyebrow="Fragment map / floating tag system"
          title="无意义堆积"
          body="这些文字不是文章，它们挂在标签、节点、坐标线和背景影像边缘，像系统还没清理掉的临时注释。"
          className="method-editorial"
        />
        <div className="method-keyword-system fragment-node-system">
          {nodeLabels.map((label, index) => {
            const fragment = siteContent.fragments[index];

            return (
              <MagneticTag key={label} className={`method-keyword method-keyword-${index + 1} fragment-node`}>
                <span className="fragment-node-label">{label}</span>
                <span className="fragment-node-note">{fragment.text}</span>
              </MagneticTag>
            );
          })}

          <div className="fragment-coordinate-layer">
            {siteContent.fragments.map((fragment, index) => (
              <motion.p
                key={fragment.text}
                className={`space-annotation space-annotation-${index + 1}`}
                style={
                  {
                    x: parallax.x * fragment.drift,
                    y: parallax.y * fragment.drift,
                  } as CSSProperties
                }
                initial={{ opacity: 0, y: 12, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.64, ease: motionConfig.easing, delay: index * 0.04 }}
              >
                {fragment.partial ?? fragment.text}
              </motion.p>
            ))}
          </div>
        </div>
        <div className="method-principles fragment-principles">
          {siteContent.fragments.slice(6).map((item, index) => (
            <motion.div
              key={item.text}
              className="method-principle-row"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{ duration: 0.7, ease: motionConfig.easing, delay: index * 0.06 }}
            >
              <span>0{index + 1}</span>
              <strong>{item.partial ?? item.text}</strong>
              <em>trace / node / hover</em>
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {memoVisible ? (
            <motion.div
              className="memo-exposure"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: motionConfig.easing }}
              aria-live="polite"
            >
              <motion.div
                className="memo-lines"
                initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(8px)" }}
                transition={{ duration: 0.9, ease: motionConfig.easing }}
              >
                {siteContent.memoLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </SectionFrame>
  );
}
