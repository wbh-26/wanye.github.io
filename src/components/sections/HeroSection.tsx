"use client";

import { motion } from "framer-motion";
import { SectionFrame } from "@/components/layout/SectionFrame";
import { MagneticButton } from "@/components/interaction/MagneticButton";
import { EditorialUI } from "@/components/editorial/EditorialUI";
import { siteContent } from "@/data/siteContent";
import { motionConfig } from "@/data/motionConfig";

export function HeroSection() {
  return (
    <SectionFrame id="hero" label="着陆点" badgeMaterial="metal" className="cinematic-section text-white">
      <div className="hero-title-frame">
        <motion.div
          initial={{ opacity: 0, y: 26, filter: "blur(18px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, ease: motionConfig.easing, delay: 0.15 }}
        >
          <EditorialUI
            index="00"
            eyebrow="Antipode coordinate / opening field"
            title={siteContent.spaceName}
            body={siteContent.manifesto}
            className="hero-editorial"
          >
            <motion.div
              className="hero-manifesto-strip hero-landing-whisper"
              initial={{ opacity: 0, filter: "blur(10px)" }}
              animate={{ opacity: [0, 0.54, 0.3], filter: ["blur(10px)", "blur(0px)", "blur(3px)"] }}
              transition={{ duration: 4.8, ease: motionConfig.easing, delay: 0.8, times: [0, 0.42, 1] }}
            >
              {siteContent.landingLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </motion.div>
            <div className="hero-command-row hero-coordinate-row">
              <MagneticButton href="#about">进入残片层</MagneticButton>
              <MagneticButton href="#works" className="border-[#d8b15a]/40 text-[#f3d58a]">
                读取协议
              </MagneticButton>
            </div>
          </EditorialUI>
        </motion.div>
      </div>
      <div className="film-interface-panel hero-interface-panel" aria-hidden="true">
        <span>MAP NODE / 00</span>
        <span>FOCAL FIELD 对跖点</span>
        <span>UNCERTAINTY LOCK 03S</span>
      </div>
      <div className="hero-timecode" aria-hidden="true">
        <span>00:00:00</span>
        <span>VISUAL SPACE / TEXT TRACE</span>
      </div>
    </SectionFrame>
  );
}
