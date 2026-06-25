import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { TopGuideNav } from "@/components/layout/TopGuideNav";
import { HangingBadge } from "@/components/interaction/HangingBadge";
import { MouseLight } from "@/components/interaction/MouseLight";
import { BackgroundFilmLayer } from "@/components/film/BackgroundFilmLayer";
import { CinematicMaskLayer } from "@/components/film/CinematicMaskLayer";
import { VisualChapterOverlay } from "@/components/film/VisualChapterOverlay";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProcessLabSection } from "@/components/sections/ProcessLabSection";
import { WorksUniverseSection } from "@/components/sections/WorksUniverseSection";

export default function Home() {
  return (
    <>
      <SmoothScrollProvider>
        <BackgroundFilmLayer />
        <CinematicMaskLayer />
        <MouseLight />
        <VisualChapterOverlay />
        <main className="relative z-10 overflow-hidden">
          <HeroSection />
          <AboutSection />
          <WorksUniverseSection />
          <ProcessLabSection />
          <ContactSection />
        </main>
      </SmoothScrollProvider>
      <TopGuideNav />
      <HangingBadge />
    </>
  );
}
