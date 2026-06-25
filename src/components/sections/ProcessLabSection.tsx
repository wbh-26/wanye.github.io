import { SectionFrame } from "@/components/layout/SectionFrame";
import { ProcessLab } from "@/components/sections/ProcessLab";

export function ProcessLabSection() {
  return (
    <SectionFrame id="process" label="遗留物档案" badgeMaterial="paper" className="cinematic-section text-white">
      <ProcessLab />
    </SectionFrame>
  );
}
