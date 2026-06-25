import { cn } from "@/lib/cn";

type AmbientBackgroundProps = {
  scene: "hero" | "about" | "works" | "process" | "signature" | "contact";
  className?: string;
};

const sceneClass: Record<AmbientBackgroundProps["scene"], string> = {
  hero: "ambient-hero",
  about: "ambient-about",
  works: "ambient-works",
  process: "ambient-process",
  signature: "ambient-signature",
  contact: "ambient-contact",
};

export function AmbientBackground({ scene, className }: AmbientBackgroundProps) {
  return (
    <div aria-hidden="true" className={cn("ambient-background pointer-events-none absolute inset-0", sceneClass[scene], className)}>
      <div className="ambient-vignette" />
      <div className="ambient-depth-line ambient-depth-line-a" />
      <div className="ambient-depth-line ambient-depth-line-b" />
    </div>
  );
}
