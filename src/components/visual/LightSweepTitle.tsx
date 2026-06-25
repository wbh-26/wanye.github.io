"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { motionConfig } from "@/data/motionConfig";
import { cn } from "@/lib/cn";

type LightSweepTitleProps = {
  children: ReactNode;
  className?: string;
};

export function LightSweepTitle({ children, className }: LightSweepTitleProps) {
  return (
    <motion.h1
      initial={{ opacity: 0, y: 34, filter: "blur(16px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 1.15, ease: motionConfig.easing }}
      className={cn("light-sweep relative text-balance font-black uppercase leading-[0.78]", className)}
    >
      {children}
    </motion.h1>
  );
}
