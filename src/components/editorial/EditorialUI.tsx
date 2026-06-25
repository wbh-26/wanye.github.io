import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type EditorialUIProps = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  body?: ReactNode;
  align?: "left" | "center" | "split";
  children?: ReactNode;
  className?: string;
};

export function EditorialUI({
  index,
  eyebrow,
  title,
  body,
  align = "left",
  children,
  className,
}: EditorialUIProps) {
  return (
    <article className={cn("editorial-ui", `editorial-ui-${align}`, className)}>
      <div className="editorial-meta">
        <span>{index}</span>
        <span>{eyebrow}</span>
      </div>
      <div className="editorial-body">
        <h2>{title}</h2>
        {body ? <p>{body}</p> : null}
        {children}
      </div>
    </article>
  );
}
