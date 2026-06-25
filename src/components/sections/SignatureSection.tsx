import { SectionFrame } from "@/components/layout/SectionFrame";
import { AmbientBackground } from "@/components/visual/AmbientBackground";
import { MaterialCard } from "@/components/visual/MaterialCard";
import { siteContent } from "@/data/siteContent";

export function SignatureSection() {
  return (
    <SectionFrame id="signature" label="Signature identity badge system" badgeMaterial="plastic" className="bg-[#080908] text-white">
      <AmbientBackground scene="signature" />
      <div className="noise-layer" aria-hidden="true" />
      <div className="grid min-h-[calc(100vh-12rem)] gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.44em] text-white/45">Signature Object</p>
          <h2 className="mt-5 text-6xl font-black uppercase leading-[0.82] sm:text-8xl lg:text-[7rem]">
            identity badge as visual memory
          </h2>
          <p className="mt-8 max-w-xl text-lg leading-8 text-white/62">
            右上角的黑色身份挂件像真实工牌一样悬在页面上：扁平黑色吊带、白色细线装饰、金属铭牌和轻微回弹，作为贯穿全站的个人记忆点。
          </p>
        </div>
        <div className="relative min-h-[620px]">
          <div className="absolute left-[18%] top-0 h-full w-px bg-white/10" />
          <div className="absolute left-[18%] top-14 h-5 w-5 -translate-x-1/2 rounded-full border border-white/50 bg-black" />
          <MaterialCard material="metal" className="absolute left-[6%] top-28 w-[46%] p-6">
            <p className="text-[10px] uppercase tracking-[0.34em] opacity-60">black metal id</p>
            <h3 className="mt-16 text-5xl font-black uppercase leading-none">{siteContent.symbol}</h3>
          </MaterialCard>
          <MaterialCard material="glass" className="absolute right-0 top-8 w-[48%] p-6">
            <p className="text-[10px] uppercase tracking-[0.34em] opacity-60">object details</p>
            <div className="mt-10 space-y-3">
              {["flat strap", "white stitch line", "metal badge", "drag rebound"].map((item) => (
                <div key={item} className="border-t border-white/15 pt-3 text-sm uppercase tracking-[0.22em] text-white/76">
                  {item}
                </div>
              ))}
            </div>
          </MaterialCard>
          <div className="absolute bottom-10 left-[14%] right-[8%] grid grid-cols-3 gap-3">
            {["matte black", "thin white", "hard metal"].map((material) => (
              <div key={material} className="h-28 border border-white/15 bg-white/[0.04] p-3 text-[10px] uppercase tracking-[0.28em] text-white/58 backdrop-blur">
                {material}
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}
