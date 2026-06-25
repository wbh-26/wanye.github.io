import { CSSProperties, ReactNode } from "react";
import { MaterialKind } from "@/data/siteContent";
import { cn } from "@/lib/cn";

type MaterialCardProps = {
  material?: MaterialKind;
  accent?: string;
  className?: string;
  children: ReactNode;
  style?: CSSProperties;
};

const materialClass: Record<MaterialKind, string> = {
  glass: "material-glass border-white/20 text-white",
  metal: "material-metal border-white/15 text-stone-100",
  paper: "material-paper border-black/10 text-stone-950",
  film: "material-film border-red-200/20 text-stone-100",
  plastic: "material-plastic border-white/20 text-white",
  poster: "material-poster border-blue-200/20 text-white",
};

export function MaterialCard({
  material = "glass",
  accent = "var(--site-accent)",
  className,
  children,
  style,
}: MaterialCardProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden border shadow-2xl backdrop-blur-xl",
        "before:pointer-events-none before:absolute before:inset-0 before:z-10 before:bg-[linear-gradient(120deg,rgba(255,255,255,0.22),transparent_30%,transparent_68%,rgba(255,255,255,0.12))]",
        "after:pointer-events-none after:absolute after:inset-x-0 after:top-0 after:h-px after:bg-white/50",
        materialClass[material],
        className,
      )}
      style={{ "--card-accent": accent, ...style } as CSSProperties}
    >
      {children}
    </div>
  );
}
