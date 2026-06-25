import { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionFrameProps = {
  id: string;
  label: string;
  badgeMaterial: string;
  className?: string;
  children: ReactNode;
};

export function SectionFrame({ id, label, badgeMaterial, className, children }: SectionFrameProps) {
  return (
    <section
      id={id}
      data-section={id}
      data-badge-material={badgeMaterial}
      aria-label={label}
      className={cn(
        "relative isolate flex min-h-screen w-full overflow-hidden px-5 py-24 sm:px-8 lg:px-12",
        className,
      )}
    >
      <div className="mx-auto flex w-full max-w-[1500px] flex-col">{children}</div>
    </section>
  );
}
