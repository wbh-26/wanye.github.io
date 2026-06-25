"use client";

import { useEffect, useRef, useState } from "react";

export type ActiveFilmLayer = "forward" | "reverse";

type ScrollProgressControllerProps = {
  duration?: number;
  onActiveLayerChange?: (layer: ActiveFilmLayer) => void;
  onProgress?: (progress: number) => void;
};

export const videoStops = [
  { id: "hero", stopAt: 0 },
  { id: "about", stopAt: 2.5 },
  { id: "works", stopAt: 5 },
  { id: "process", stopAt: 7.5 },
  { id: "contact", stopAt: 10 },
] as const;

const sectionChapterIds = videoStops.map((stop) => stop.id);
const FORWARD_PLAYBACK_RATE = 2;
const REVERSE_PLAYBACK_RATE = 2;
const DEBUG_UPDATE_INTERVAL = 120;
const STOP_TIME_EPSILON = 0.03;
const IS_DEVELOPMENT = process.env.NODE_ENV === "development";
type SectionChapterId = (typeof videoStops)[number]["id"];
type SegmentDirection = "idle" | ActiveFilmLayer;

type FilmDebugInfo = {
  canonicalTime: number;
  duration: number;
  activeStopIndex: number;
  targetStopIndex: number | null;
  activeLayer: ActiveFilmLayer;
  forwardCurrentTime: number;
  reverseCurrentTime: number;
  isPlaying: boolean;
  direction: SegmentDirection;
};

const initialDebugInfo: FilmDebugInfo = {
  canonicalTime: 0,
  duration: 0,
  activeStopIndex: 0,
  targetStopIndex: null,
  activeLayer: "forward",
  forwardCurrentTime: 0,
  reverseCurrentTime: 0,
  isPlaying: false,
  direction: "idle",
};

function clampProgress(progress: number) {
  return Math.min(1, Math.max(0, progress));
}

function clampVideoTime(time: number, videoDuration: number) {
  if (!videoDuration || !Number.isFinite(videoDuration)) return Math.max(0, time);
  return Math.min(Math.max(0, time), Math.max(0, videoDuration - 0.04));
}

function finiteDuration(...durations: number[]) {
  const finiteDurations = durations.filter((item) => item > 0 && Number.isFinite(item));
  return finiteDurations.length ? Math.min(...finiteDurations) : 0;
}

export function ScrollProgressController({
  duration = 0,
  onActiveLayerChange,
  onProgress,
}: ScrollProgressControllerProps) {
  const activeLayer = useRef<ActiveFilmLayer>("forward");
  const activeStopIndex = useRef(0);
  const canonicalTime = useRef(0);
  const debugLastUpdatedAt = useRef(0);
  const direction = useRef<SegmentDirection>("idle");
  const hasInitializedVideo = useRef(false);
  const isPlaying = useRef(false);
  const rafId = useRef<number | null>(null);
  const segmentToken = useRef(0);
  const targetStopIndex = useRef<number | null>(null);
  const [debugInfo, setDebugInfo] = useState<FilmDebugInfo>(initialDebugInfo);

  useEffect(() => {
    const forwardVideo = document.querySelector<HTMLVideoElement>("[data-background-film-video='forward']");
    const reverseVideo = document.querySelector<HTMLVideoElement>("[data-background-film-video='reverse']");
    const videoDuration = finiteDuration(duration, forwardVideo?.duration ?? 0, reverseVideo?.duration ?? 0);

    const emitProgressFromTime = (time: number) => {
      const clamped = videoDuration ? clampProgress(time / videoDuration) : 0;
      document.documentElement.style.setProperty("--film-progress", clamped.toFixed(4));
      window.dispatchEvent(new CustomEvent("film-progress", { detail: clamped }));
      onProgress?.(clamped);
    };

    const setActiveLayer = (layer: ActiveFilmLayer) => {
      activeLayer.current = layer;
      forwardVideo?.classList.toggle("active", layer === "forward");
      reverseVideo?.classList.toggle("active", layer === "reverse");
      if (forwardVideo) forwardVideo.style.opacity = layer === "forward" ? "1" : "0";
      if (reverseVideo) reverseVideo.style.opacity = layer === "reverse" ? "1" : "0";
      onActiveLayerChange?.(layer);
    };

    const syncDebugInfo = (force = false) => {
      if (!IS_DEVELOPMENT) return;

      const now = performance.now();
      if (!force && now - debugLastUpdatedAt.current < DEBUG_UPDATE_INTERVAL) return;

      debugLastUpdatedAt.current = now;
      setDebugInfo({
        canonicalTime: canonicalTime.current,
        duration: videoDuration,
        activeStopIndex: activeStopIndex.current,
        targetStopIndex: targetStopIndex.current,
        activeLayer: activeLayer.current,
        forwardCurrentTime: forwardVideo?.currentTime ?? 0,
        reverseCurrentTime: reverseVideo?.currentTime ?? 0,
        isPlaying: isPlaying.current,
        direction: direction.current,
      });
    };

    if (!forwardVideo || !reverseVideo || !videoDuration) {
      emitProgressFromTime(0);
      syncDebugInfo(true);
      return;
    }

    const stopTimeAt = (index: number) => {
      const stop = videoStops[Math.min(index, videoStops.length - 1)];
      return clampVideoTime(stop.stopAt, videoDuration);
    };

    const reverseTimeFromCanonical = (time: number) => {
      return clampVideoTime(videoDuration - clampVideoTime(time, videoDuration), videoDuration);
    };

    const canonicalFromReverseTime = (time: number) => {
      return clampVideoTime(videoDuration - clampVideoTime(time, videoDuration), videoDuration);
    };

    const syncVideoTimes = (time: number) => {
      const clampedTime = clampVideoTime(time, videoDuration);
      forwardVideo.currentTime = clampedTime;
      reverseVideo.currentTime = reverseTimeFromCanonical(clampedTime);
    };

    const currentCanonicalTime = () => {
      if (activeLayer.current === "reverse") {
        return canonicalFromReverseTime(reverseVideo.currentTime);
      }

      return clampVideoTime(forwardVideo.currentTime, videoDuration);
    };

    const cancelSegmentFrame = () => {
      if (rafId.current === null) return;
      window.cancelAnimationFrame(rafId.current);
      rafId.current = null;
    };

    const cancelCurrentAnimation = () => {
      segmentToken.current += 1;
      cancelSegmentFrame();
      canonicalTime.current = currentCanonicalTime();
      forwardVideo.pause();
      reverseVideo.pause();
      targetStopIndex.current = null;
      direction.current = "idle";
      isPlaying.current = false;
      syncDebugInfo(true);
    };

    const finishForwardSegment = (index: number, targetTime: number) => {
      cancelSegmentFrame();
      forwardVideo.pause();
      forwardVideo.currentTime = targetTime;
      canonicalTime.current = targetTime;
      activeStopIndex.current = index;
      targetStopIndex.current = null;
      direction.current = "idle";
      isPlaying.current = false;

      reverseVideo.pause();
      reverseVideo.currentTime = reverseTimeFromCanonical(targetTime);

      emitProgressFromTime(targetTime);
      syncDebugInfo(true);
    };

    const finishReverseSegment = (index: number, targetForwardTime: number, targetReverseTime: number) => {
      cancelSegmentFrame();
      reverseVideo.pause();
      reverseVideo.currentTime = targetReverseTime;
      canonicalTime.current = targetForwardTime;
      activeStopIndex.current = index;
      targetStopIndex.current = null;
      direction.current = "idle";
      isPlaying.current = false;

      forwardVideo.pause();
      forwardVideo.currentTime = targetForwardTime;

      emitProgressFromTime(targetForwardTime);
      syncDebugInfo(true);
    };

    const playForwardToStop = async (index: number) => {
      const stop = videoStops[index];
      if (!stop) return;

      cancelCurrentAnimation();
      const token = segmentToken.current;
      const startTime = clampVideoTime(canonicalTime.current, videoDuration);
      const targetTime = stopTimeAt(index);

      setActiveLayer("forward");
      syncVideoTimes(startTime);

      if (startTime >= targetTime - STOP_TIME_EPSILON) {
        finishForwardSegment(index, targetTime);
        return;
      }

      forwardVideo.playbackRate = FORWARD_PLAYBACK_RATE;
      reverseVideo.pause();
      targetStopIndex.current = index;
      direction.current = "forward";
      isPlaying.current = true;
      syncDebugInfo(true);

      try {
        await forwardVideo.play();
      } catch (error) {
        console.warn("forward video play failed", error);
        if (token === segmentToken.current) {
          targetStopIndex.current = null;
          direction.current = "idle";
          isPlaying.current = false;
          syncDebugInfo(true);
        }
        return;
      }

      if (token !== segmentToken.current) return;

      const tick = () => {
        if (token !== segmentToken.current) return;

        canonicalTime.current = clampVideoTime(forwardVideo.currentTime, videoDuration);
        emitProgressFromTime(canonicalTime.current);
        syncDebugInfo();

        if (forwardVideo.currentTime >= targetTime - STOP_TIME_EPSILON || forwardVideo.ended) {
          finishForwardSegment(index, targetTime);
          return;
        }

        rafId.current = window.requestAnimationFrame(tick);
      };

      rafId.current = window.requestAnimationFrame(tick);
    };

    const playReverseToStop = async (index: number) => {
      const stop = videoStops[index];
      if (!stop) return;

      cancelCurrentAnimation();
      const token = segmentToken.current;
      const startForwardTime = clampVideoTime(canonicalTime.current, videoDuration);
      const targetForwardTime = stopTimeAt(index);
      const reverseStartTime = reverseTimeFromCanonical(startForwardTime);
      const reverseTargetTime = reverseTimeFromCanonical(targetForwardTime);

      setActiveLayer("reverse");
      forwardVideo.pause();
      forwardVideo.currentTime = startForwardTime;
      reverseVideo.currentTime = reverseStartTime;

      if (reverseStartTime >= reverseTargetTime - STOP_TIME_EPSILON) {
        finishReverseSegment(index, targetForwardTime, reverseTargetTime);
        return;
      }

      reverseVideo.playbackRate = REVERSE_PLAYBACK_RATE;
      targetStopIndex.current = index;
      direction.current = "reverse";
      isPlaying.current = true;
      syncDebugInfo(true);

      try {
        await reverseVideo.play();
      } catch (error) {
        console.warn("reverse video play failed", error);
        if (token === segmentToken.current) {
          targetStopIndex.current = null;
          direction.current = "idle";
          isPlaying.current = false;
          syncDebugInfo(true);
        }
        return;
      }

      if (token !== segmentToken.current) return;

      const tick = () => {
        if (token !== segmentToken.current) return;

        canonicalTime.current = canonicalFromReverseTime(reverseVideo.currentTime);
        emitProgressFromTime(canonicalTime.current);
        syncDebugInfo();

        if (reverseVideo.currentTime >= reverseTargetTime - STOP_TIME_EPSILON || reverseVideo.ended) {
          finishReverseSegment(index, targetForwardTime, reverseTargetTime);
          return;
        }

        rafId.current = window.requestAnimationFrame(tick);
      };

      rafId.current = window.requestAnimationFrame(tick);
    };

    const playToStop = (index: number) => {
      const stop = videoStops[index];
      if (!stop) return;

      const comparisonIndex = targetStopIndex.current ?? activeStopIndex.current;
      if (index === comparisonIndex) {
        syncDebugInfo(true);
        return;
      }

      if (index > comparisonIndex) {
        void playForwardToStop(index);
        return;
      }

      void playReverseToStop(index);
    };

    const findCenteredChapter = () => {
      const centerY = window.innerHeight * 0.5;
      let bestMatch: { id: SectionChapterId; index: number; distance: number } = {
        id: videoStops[0].id,
        index: 0,
        distance: Number.POSITIVE_INFINITY,
      };

      sectionChapterIds.forEach((id, index) => {
        const section = document.getElementById(id);
        if (!section) return;

        const rect = section.getBoundingClientRect();
        const containsCenter = rect.top <= centerY && rect.bottom >= centerY;
        const sectionCenter = rect.top + rect.height * 0.5;
        const distance = containsCenter ? 0 : Math.abs(sectionCenter - centerY);

        if (distance < bestMatch.distance) {
          bestMatch = { id, index, distance };
        }
      });

      return bestMatch;
    };

    if (!hasInitializedVideo.current) {
      canonicalTime.current = stopTimeAt(0);
      activeStopIndex.current = 0;
      targetStopIndex.current = null;
      direction.current = "idle";
      isPlaying.current = false;
      hasInitializedVideo.current = true;
      setActiveLayer("forward");
      syncVideoTimes(canonicalTime.current);
      forwardVideo.pause();
      reverseVideo.pause();
      emitProgressFromTime(canonicalTime.current);
      syncDebugInfo(true);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const enteringChapter = entries
          .filter((entry) => entry.isIntersecting && entry.target instanceof HTMLElement)
          .map((entry) => {
            const rect = entry.target.getBoundingClientRect();
            return {
              id: entry.target.id as SectionChapterId,
              distance: Math.abs(rect.top + rect.height * 0.5 - window.innerHeight * 0.5),
            };
          })
          .sort((a, b) => a.distance - b.distance)[0];

        if (!enteringChapter) return;

        const index = videoStops.findIndex((stop) => stop.id === enteringChapter.id);
        if (index >= 0) playToStop(index);
      },
      {
        root: null,
        rootMargin: "-45% 0px -45% 0px",
        threshold: 0,
      },
    );

    sectionChapterIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    const initialFrame = window.requestAnimationFrame(() => {
      const initialChapter = findCenteredChapter();
      playToStop(initialChapter.index);
    });

    return () => {
      cancelCurrentAnimation();
      window.cancelAnimationFrame(initialFrame);
      observer.disconnect();
    };
  }, [duration, onActiveLayerChange, onProgress]);

  if (!IS_DEVELOPMENT) return null;

  return (
    <details className="film-debug-panel">
      <summary>Film debug</summary>
      <dl>
        <div>
          <dt>canonicalTime</dt>
          <dd>{debugInfo.canonicalTime.toFixed(2)}</dd>
        </div>
        <div>
          <dt>duration</dt>
          <dd>{debugInfo.duration.toFixed(2)}</dd>
        </div>
        <div>
          <dt>activeStopIndex</dt>
          <dd>{debugInfo.activeStopIndex}</dd>
        </div>
        <div>
          <dt>targetStopIndex</dt>
          <dd>{debugInfo.targetStopIndex ?? "none"}</dd>
        </div>
        <div>
          <dt>activeLayer</dt>
          <dd>{debugInfo.activeLayer}</dd>
        </div>
        <div>
          <dt>forwardVideo.currentTime</dt>
          <dd>{debugInfo.forwardCurrentTime.toFixed(2)}</dd>
        </div>
        <div>
          <dt>reverseVideo.currentTime</dt>
          <dd>{debugInfo.reverseCurrentTime.toFixed(2)}</dd>
        </div>
        <div>
          <dt>isPlaying</dt>
          <dd>{String(debugInfo.isPlaying)}</dd>
        </div>
        <div>
          <dt>direction</dt>
          <dd>{debugInfo.direction}</dd>
        </div>
      </dl>
    </details>
  );
}
