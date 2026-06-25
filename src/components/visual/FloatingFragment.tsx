import { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

type FloatingFragmentProps = {
  className?: string;
  delay?: number;
  duration?: number;
  style?: CSSProperties;
  children?: ReactNode;
};

export function FloatingFragment({
  className,
  delay = 0,
  duration = 12,
  style,
  children,
}: FloatingFragmentProps) {
  return (
    <div
      className={cn("absolute fragment-float will-change-transform", className)}
      style={{ animationDelay: `${delay}s`, animationDuration: `${duration}s`, ...style }}
    >
      {children}
    </div>
  );
}
