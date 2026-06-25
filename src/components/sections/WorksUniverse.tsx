"use client";

import { EditorialUI } from "@/components/editorial/EditorialUI";
import { WorkShowcaseOverlay } from "@/components/editorial/WorkShowcaseOverlay";
import { WorkItem } from "@/data/siteContent";

type WorksUniverseProps = {
  onOpen: (work: WorkItem) => void;
};

const taxonomy = ["井盖", "风扇", "小票", "像素", "问题", "今天"];

export function WorksUniverse({ onOpen }: WorksUniverseProps) {
  return (
    <>
      <div className="chapter-grid-lines works-grid-lines" aria-hidden="true" />
      <div className="works-cinematic-header">
        <EditorialUI
          index="02"
          eyebrow="Specimen wall / fragment archive"
          title="残片样本墙"
          body="这些物件不是作品展示卡，而是被空间暂时收编的视觉样本：金属、胶片、纸面、玻璃、塑料和还没完成的今天。"
          className="works-editorial"
        />
        <div className="works-taxonomy">
          {taxonomy.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
      <WorkShowcaseOverlay onOpen={onOpen} />
    </>
  );
}
