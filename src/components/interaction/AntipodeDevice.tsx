"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { sectionCoordinates, useActiveSection } from "@/lib/useActiveSection";

const deviceMessages = [
  "这里不是菜单。",
  "你触碰的是一个错误的方向。",
  "不是所有装置都负责指引。",
  "方向感不是用来抵达的，是用来迷失的。",
  "继续靠近，页面会开始反向理解你。",
];

export function AntipodeDevice() {
  const activeSection = useActiveSection();
  const [messageIndex, setMessageIndex] = useState<number | null>(null);
  const [pulseKey, setPulseKey] = useState(0);
  const hideTimer = useRef(0);
  const activeLabel = useMemo(
    () => sectionCoordinates.find((section) => section.id === activeSection)?.deviceLabel ?? "未知坐标",
    [activeSection],
  );

  const handleClick = () => {
    const nextIndex = Math.floor(Math.random() * deviceMessages.length);
    setPulseKey((current) => current + 1);
    setMessageIndex(nextIndex);
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setMessageIndex(null), 2000);
  };

  useEffect(() => () => window.clearTimeout(hideTimer.current), []);

  return (
    <div className="antipode-device-shell">
      <motion.button
        key={pulseKey}
        type="button"
        className="antipode-device"
        onClick={handleClick}
        aria-label="Antipode sensing device"
        whileHover={{ scale: 1.035 }}
        animate={{ rotate: [0, -0.6, 0.7, 0] }}
        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="antipode-device-grid" aria-hidden="true" />
        <span className="antipode-device-orbit" aria-hidden="true">
          <span />
        </span>
        <span className="antipode-device-core" aria-hidden="true" />
        <span className="antipode-device-ticks" aria-hidden="true">
          {Array.from({ length: 12 }).map((_, index) => (
            <i key={index} style={{ transform: `rotate(${index * 30}deg)` }} />
          ))}
        </span>
        <span className="antipode-device-readout">
          <strong>ANTIPODE</strong>
          <span>03.21</span>
          <em>偏离中</em>
        </span>
        <span className="antipode-device-details">
          <span>当前位置：{activeLabel}</span>
          <span>状态：正在偏离</span>
          <span>误差：0.03</span>
        </span>
      </motion.button>

      <AnimatePresence>
        {messageIndex !== null ? (
          <motion.div
            className="antipode-device-toast"
            initial={{ opacity: 0, y: 8, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -6, filter: "blur(8px)" }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            {deviceMessages[messageIndex]}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
