"use client";

import { useCallback, useRef, useState } from "react";
import { ActiveFilmLayer, ScrollProgressController } from "@/components/film/ScrollProgressController";
import { assetPath } from "@/lib/assetPath";

const fallbackChapters = [
  { id: "hero", label: "00-20 / 着陆点" },
  { id: "about", label: "20-40 / 无意义堆积" },
  { id: "works", label: "40-65 / 对跖点协议" },
  { id: "process", label: "65-85 / 遗留物档案" },
  { id: "contact", label: "85-100 / 出口" },
];

export function BackgroundFilmLayer() {
  const forwardVideoRef = useRef<HTMLVideoElement | null>(null);
  const reverseVideoRef = useRef<HTMLVideoElement | null>(null);
  const [activeLayer, setActiveLayer] = useState<ActiveFilmLayer>("forward");
  const [forwardDuration, setForwardDuration] = useState(0);
  const [forwardReady, setForwardReady] = useState(false);
  const [reverseReady, setReverseReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const videoReady = forwardReady && reverseReady;

  const handleProgress = useCallback((progress: number) => {
    document.documentElement.style.setProperty("--film-progress", progress.toFixed(4));
  }, []);

  return (
    <div className="background-film-layer" aria-hidden="true">
      <video
        ref={forwardVideoRef}
        data-background-film-video="forward"
        className={`background-film-video ${videoReady && !videoFailed ? "is-ready" : ""} ${
          videoReady && !videoFailed && activeLayer === "forward" ? "active" : ""
        }`}
        style={{ opacity: videoReady && !videoFailed && activeLayer === "forward" ? 1 : 0 }}
        src={assetPath("/visual-bg/scroll-film.mp4")}
        muted
        playsInline
        preload="auto"
        onLoadedMetadata={(event) => {
          const video = event.currentTarget;
          video.pause();
          setForwardDuration(video.duration || 0);
          setForwardReady(true);
        }}
        onCanPlay={() => setForwardReady(true)}
        onError={() => setVideoFailed(true)}
      />
      <video
        ref={reverseVideoRef}
        data-background-film-video="reverse"
        className={`background-film-video ${videoReady && !videoFailed ? "is-ready" : ""} ${
          videoReady && !videoFailed && activeLayer === "reverse" ? "active" : ""
        }`}
        style={{ opacity: videoReady && !videoFailed && activeLayer === "reverse" ? 1 : 0 }}
        src={assetPath("/visual-bg/scroll-film-reverse.mp4")}
        muted
        playsInline
        preload="auto"
        onLoadedMetadata={(event) => {
          event.currentTarget.pause();
          setReverseReady(true);
        }}
        onCanPlay={() => setReverseReady(true)}
        onError={() => setVideoFailed(true)}
      />
      <div className={`background-film-fallback ${videoReady && !videoFailed ? "is-hidden" : ""}`}>
        {fallbackChapters.map((chapter, index) => (
          <div key={chapter.id} className={`film-fallback-scene film-fallback-scene-${index + 1}`}>
            <div className="film-fallback-depth" />
            <div className="film-fallback-specimen film-fallback-specimen-a" />
            <div className="film-fallback-specimen film-fallback-specimen-b" />
            <span className="film-fallback-label">{chapter.label}</span>
          </div>
        ))}
      </div>
      <ScrollProgressController duration={videoReady ? forwardDuration : 0} onActiveLayerChange={setActiveLayer} onProgress={handleProgress} />
    </div>
  );
}
