"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock,
  Code2,
  Columns2,
  Download,
  ExternalLink,
  FileText,
  Film,
  FlaskConical,
  HelpCircle,
  Link2,
  ListVideo,
  Maximize2,
  Moon,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Search,
  Sparkles,
  Sun,
  Terminal,
  Volume2,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { InteractiveDotBackground } from "@/components/slides/InteractiveDotBackground";
import { SlideRenderer } from "@/components/slides/SlideRenderer";
import { KHMER_MODULE_VIDEOS } from "@/data/khmer-videos";
import { MODULES, SLIDES } from "@/data/slides";
import {
  consumePendingVideoTarget,
  readLastSlideNumber,
  readStoredTheme,
  readVideoStudioPrefs,
  readWatchedVideos,
  saveLastSlideNumber,
  saveThemePreference,
  saveVideoStudioPrefs,
  saveWatchedVideos,
} from "@/lib/course-storage";
import {
  getPrimarySlideForChapter,
  getSlidesForChapter,
  getVideoMatchForSlide,
} from "@/lib/video-slide-sync";
import { cn } from "@/lib/utils";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
const SPEEDS = [0.75, 0.9, 1, 1.25, 1.5] as const;

interface TranscriptCue {
  index: number;
  start: number;
  end: number;
  timeLabel: string;
  text: string;
}

const transcriptCache = new Map<string, TranscriptCue[]>();

function parseTimestampToSeconds(raw: string): number {
  const parts = raw.trim().split(":");
  if (parts.length === 3) {
    const h = parseFloat(parts[0]) || 0;
    const m = parseFloat(parts[1]) || 0;
    const s = parseFloat(parts[2].replace(",", ".")) || 0;
    return h * 3600 + m * 60 + s;
  }
  if (parts.length === 2) {
    const m = parseFloat(parts[0]) || 0;
    const s = parseFloat(parts[1].replace(",", ".")) || 0;
    return m * 60 + s;
  }
  return 0;
}

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const whole = Math.floor(sec);
  const mins = Math.floor(whole / 60);
  const secs = whole % 60;
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

function parseVtt(raw: string): TranscriptCue[] {
  const blocks = raw
    .replace(/\r\n/g, "\n")
    .replace(/^\uFEFF/, "")
    .split(/\n{2,}/);

  const cues: TranscriptCue[] = [];
  for (const block of blocks) {
    const lines = block
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0 || lines[0].startsWith("WEBVTT")) continue;

    const arrowLineIdx = lines.findIndex((l) => l.includes("-->"));
    if (arrowLineIdx === -1) continue;

    const [startRaw, endRaw] = lines[arrowLineIdx].split("-->");
    const start = parseTimestampToSeconds(startRaw ?? "0:00");
    const end = parseTimestampToSeconds((endRaw ?? "0:00").split(/\s+/)[0]);
    const text = lines.slice(arrowLineIdx + 1).join(" ").trim();
    if (!text) continue;

    cues.push({
      index: cues.length,
      start,
      end,
      timeLabel: formatSeconds(start),
      text,
    });
  }
  return cues;
}

function resolveModuleId(token: string | null | undefined): string | null {
  if (!token) return null;
  const cleaned = token.trim().toLowerCase().replace(/^module-/, "");
  const byId = MODULES.find((m) => m.id === cleaned);
  if (byId) return byId.id;
  const byNum = MODULES.find(
    (m) => m.number === cleaned || m.number === cleaned.padStart(2, "0")
  );
  return byNum ? byNum.id : null;
}

function parseLocationTarget(): { moduleId: string | null; seekSec: number | null } {
  if (typeof window === "undefined") {
    return { moduleId: null, seekSec: null };
  }

  const hash = window.location.hash.replace(/^#/, "").trim();
  if (hash) {
    const [modPart, timePart] = hash.split("@");
    const resolved = resolveModuleId(modPart);
    const seek =
      timePart !== undefined && Number.isFinite(parseFloat(timePart))
        ? Math.max(0, parseFloat(timePart))
        : null;
    if (resolved) {
      return { moduleId: resolved, seekSec: seek };
    }
  }

  const params = new URLSearchParams(window.location.search);
  const queryMod = resolveModuleId(params.get("module") ?? params.get("m"));
  const tParam = params.get("t");
  const querySeek =
    tParam !== null && Number.isFinite(parseFloat(tParam))
      ? Math.max(0, parseFloat(tParam))
      : null;

  return { moduleId: queryMod, seekSec: querySeek };
}

const DEFAULT_MODULE_ID = MODULES[0]?.id ?? "ch01";

function getVideoByModuleId(moduleId: string) {
  return (
    KHMER_MODULE_VIDEOS[moduleId] ??
    KHMER_MODULE_VIDEOS[DEFAULT_MODULE_ID] ??
    Object.values(KHMER_MODULE_VIDEOS)[0]
  );
}

function findChapterIndexAtTime(moduleId: string, sec: number): number {
  const v = getVideoByModuleId(moduleId);
  if (!v) return 0;
  let idx = 0;
  for (let i = 0; i < v.chapters.length; i++) {
    if (sec >= v.chapters[i].start - 0.25) {
      idx = i;
    }
  }
  return idx;
}

type StudyTab = "chapters" | "transcript";

export function KhmerVideosWorkspace() {
  const [activeModuleId, setActiveModuleId] = useState<string>(DEFAULT_MODULE_ID);
  const [activeChapterIdx, setActiveChapterIdx] = useState<number>(0);
  const [syncedSlideNumber, setSyncedSlideNumber] = useState<number>(1);
  const [syncSlides, setSyncSlides] = useState<boolean>(true);
  const [studyTab, setStudyTab] = useState<StudyTab>("chapters");
  const [speed, setSpeed] = useState<number>(1);
  const [autoAdvance, setAutoAdvance] = useState<boolean>(true);
  const [theater, setTheater] = useState<boolean>(false);
  const [watchedIds, setWatchedIds] = useState<string[]>([]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [cues, setCues] = useState<TranscriptCue[]>([]);
  const [cuesLoading, setCuesLoading] = useState<boolean>(false);
  const [transcriptQuery, setTranscriptQuery] = useState<string>("");
  const [isDark, setIsDark] = useState<boolean>(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const playerSectionRef = useRef<HTMLDivElement | null>(null);
  const slideCompanionRef = useRef<HTMLDivElement | null>(null);
  const chaptersContainerRef = useRef<HTMLDivElement | null>(null);
  const transcriptContainerRef = useRef<HTMLDivElement | null>(null);
  const pendingSeekRef = useRef<number | null>(null);
  const pendingAutoPlayRef = useRef<boolean>(false);
  const hasHydratedRef = useRef<boolean>(false);

  const activeModuleIndex = useMemo(() => {
    const idx = MODULES.findIndex((m) => m.id === activeModuleId);
    return idx === -1 ? 0 : idx;
  }, [activeModuleId]);

  const activeModule = MODULES[activeModuleIndex] ?? MODULES[0];
  const prevModule = activeModuleIndex > 0 ? MODULES[activeModuleIndex - 1] : null;
  const nextModule =
    activeModuleIndex < MODULES.length - 1 ? MODULES[activeModuleIndex + 1] : null;

  const video = getVideoByModuleId(activeModule.id);
  const effectiveDuration = duration > 0 ? duration : video.durationSec;

  const fullVideoUrl = `${BASE_PATH}${video.videoSrc}`;
  const fullPosterUrl = `${BASE_PATH}${video.posterSrc}`;
  const fullVttUrl = `${BASE_PATH}${video.vttSrc}`;

  // Module slides & active synced slide
  const moduleSlides = useMemo(
    () =>
      SLIDES.map((s, idx) => ({ slide: s, slideNumber: idx + 1 })).filter(
        (entry) => entry.slide.moduleId === activeModule.id
      ),
    [activeModule.id]
  );

  const syncedSlide = useMemo(() => {
    const candidate = SLIDES[syncedSlideNumber - 1];
    if (candidate && candidate.moduleId === activeModule.id) {
      return candidate;
    }
    return moduleSlides[0]?.slide ?? SLIDES[0];
  }, [activeModule.id, moduleSlides, syncedSlideNumber]);

  const effectiveSyncedSlideNumber = useMemo(() => {
    const idx = SLIDES.findIndex((s) => s.id === syncedSlide.id);
    return idx === -1 ? 1 : idx + 1;
  }, [syncedSlide.id]);

  const syncedSlideVideoMatch = useMemo(
    () => getVideoMatchForSlide(syncedSlide, effectiveSyncedSlideNumber),
    [effectiveSyncedSlideNumber, syncedSlide]
  );

  const totalCourseSeconds = useMemo(
    () =>
      Object.values(KHMER_MODULE_VIDEOS).reduce(
        (acc, v) => acc + v.durationSec,
        0
      ),
    []
  );
  const totalCourseChapters = useMemo(
    () =>
      Object.values(KHMER_MODULE_VIDEOS).reduce(
        (acc, v) => acc + v.chapters.length,
        0
      ),
    []
  );
  const totalCourseMinutes = Math.round(totalCourseSeconds / 60);

  const isCurrentWatched = watchedIds.includes(activeModule.id);
  const watchedPct = Math.round((watchedIds.length / MODULES.length) * 100);
  const backHref = `/#slide-${effectiveSyncedSlideNumber}`;

  const markModuleWatched = useCallback((moduleId: string) => {
    setWatchedIds((prev) => {
      if (prev.includes(moduleId)) return prev;
      const next = [...prev, moduleId];
      saveWatchedVideos(next);
      return next;
    });
  }, []);

  const toggleWatched = useCallback((moduleId: string) => {
    setWatchedIds((prev) => {
      const next = prev.includes(moduleId)
        ? prev.filter((id) => id !== moduleId)
        : [...prev, moduleId];
      saveWatchedVideos(next);
      return next;
    });
  }, []);

  const updateSyncedSlideForChapter = useCallback(
    (moduleId: string, chapterIdx: number, force = false) => {
      setSyncedSlideNumber((prevNum) => {
        const currentSlide = SLIDES[prevNum - 1];
        if (
          !force &&
          currentSlide &&
          currentSlide.moduleId === moduleId &&
          getVideoMatchForSlide(currentSlide, prevNum).chapterIdx === chapterIdx
        ) {
          return prevNum;
        }
        const primary = getPrimarySlideForChapter(moduleId, chapterIdx);
        saveLastSlideNumber(primary.slideNumber);
        return primary.slideNumber;
      });
    },
    []
  );

  const selectModule = useCallback(
    (
      nextModuleId: string,
      options?: {
        autoPlay?: boolean;
        seekSec?: number | null;
        slideNumber?: number | null;
        scroll?: boolean;
      }
    ) => {
      const resolved = resolveModuleId(nextModuleId) ?? DEFAULT_MODULE_ID;
      const targetSec = options?.seekSec ?? null;
      const chIdx =
        targetSec !== null ? findChapterIndexAtTime(resolved, targetSec) : 0;

      pendingSeekRef.current = targetSec;
      pendingAutoPlayRef.current = Boolean(options?.autoPlay);
      setActiveModuleId(resolved);
      setActiveChapterIdx(chIdx);
      setCurrentTime(targetSec ?? 0);
      setDuration(0);
      setIsPlaying(false);
      setTranscriptQuery("");

      if (
        options?.slideNumber &&
        options.slideNumber >= 1 &&
        options.slideNumber <= SLIDES.length &&
        SLIDES[options.slideNumber - 1]?.moduleId === resolved
      ) {
        setSyncedSlideNumber(options.slideNumber);
        saveLastSlideNumber(options.slideNumber);
      } else {
        const primary = getPrimarySlideForChapter(resolved, chIdx);
        setSyncedSlideNumber(primary.slideNumber);
        saveLastSlideNumber(primary.slideNumber);
      }

      if (typeof window !== "undefined") {
        const hashSuffix =
          targetSec && Math.floor(targetSec) > 0
            ? `#${resolved}@${Math.floor(targetSec)}`
            : `#${resolved}`;
        if (window.location.hash !== hashSuffix) {
          window.history.replaceState(null, "", hashSuffix);
        }
      }

      if (options?.scroll && playerSectionRef.current) {
        playerSectionRef.current.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    },
    []
  );

  // Hydrate client preferences, theme, pending slide->video target, and URL target
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const storedTheme = readStoredTheme();
      const dark =
        storedTheme !== null
          ? storedTheme === "dark"
          : document.documentElement.classList.contains("dark");
      document.documentElement.classList.toggle("dark", dark);
      setIsDark(dark);

      setWatchedIds(readWatchedVideos());

      const prefs = readVideoStudioPrefs();
      if (prefs) {
        if (
          typeof prefs.speed === "number" &&
          SPEEDS.includes(prefs.speed as (typeof SPEEDS)[number])
        ) {
          setSpeed(prefs.speed);
        }
        if (typeof prefs.autoAdvance === "boolean") {
          setAutoAdvance(prefs.autoAdvance);
        }
        if (typeof prefs.theater === "boolean") {
          setTheater(prefs.theater);
        }
        if (typeof prefs.syncSlides === "boolean") {
          setSyncSlides(prefs.syncSlides);
        }
      }

      // Priority 1: Explicit handoff from a Slide in SlideDeck / SlideRenderer
      const pending = consumePendingVideoTarget();
      if (pending) {
        const mod = resolveModuleId(pending.moduleId) ?? DEFAULT_MODULE_ID;
        const chIdx = findChapterIndexAtTime(mod, pending.seekSec);
        pendingSeekRef.current = pending.seekSec;
        pendingAutoPlayRef.current = Boolean(pending.autoPlay);
        setActiveModuleId(mod);
        setActiveChapterIdx(chIdx);
        setCurrentTime(pending.seekSec);
        setSyncedSlideNumber(pending.slideNumber);
        saveLastSlideNumber(pending.slideNumber);
        hasHydratedRef.current = true;

        const hashSuffix =
          Math.floor(pending.seekSec) > 0
            ? `#${mod}@${Math.floor(pending.seekSec)}`
            : `#${mod}`;
        window.history.replaceState(null, "", hashSuffix);
        return;
      }

      // Priority 2: URL hash/query (#loops@24 or #loops) + remembered slide
      const savedSlide = readLastSlideNumber();
      const locTarget = parseLocationTarget();
      let initialMod = locTarget.moduleId;
      if (!initialMod && savedSlide && savedSlide >= 1 && savedSlide <= SLIDES.length) {
        initialMod = SLIDES[savedSlide - 1]?.moduleId ?? null;
      }
      if (!initialMod && prefs?.lastModuleId) {
        initialMod = resolveModuleId(prefs.lastModuleId);
      }
      const finalMod = initialMod ?? DEFAULT_MODULE_ID;

      const seekSec = locTarget.seekSec;
      const initialChIdx =
        seekSec !== null ? findChapterIndexAtTime(finalMod, seekSec) : 0;

      if (seekSec !== null) {
        pendingSeekRef.current = seekSec;
        pendingAutoPlayRef.current = true;
        setCurrentTime(seekSec);
      }

      setActiveModuleId(finalMod);
      setActiveChapterIdx(initialChIdx);

      if (
        savedSlide &&
        savedSlide >= 1 &&
        savedSlide <= SLIDES.length &&
        SLIDES[savedSlide - 1]?.moduleId === finalMod &&
        seekSec === null
      ) {
        const matched = getVideoMatchForSlide(SLIDES[savedSlide - 1], savedSlide);
        setSyncedSlideNumber(savedSlide);
        setActiveChapterIdx(matched.chapterIdx);
        if (matched.chapter.start > 0) {
          pendingSeekRef.current = matched.chapter.start;
          setCurrentTime(matched.chapter.start);
        }
      } else {
        const primary = getPrimarySlideForChapter(finalMod, initialChIdx);
        setSyncedSlideNumber(primary.slideNumber);
        saveLastSlideNumber(primary.slideNumber);
      }

      hasHydratedRef.current = true;

      if (!window.location.hash) {
        window.history.replaceState(null, "", `#${finalMod}`);
      }
    });

    const handleHashChange = () => {
      const target = parseLocationTarget();
      if (target.moduleId) {
        selectModule(target.moduleId, {
          seekSec: target.seekSec,
          autoPlay: target.seekSec !== null,
        });
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [selectModule]);

  // Persist Studio preferences whenever they change
  useEffect(() => {
    if (!hasHydratedRef.current) return;
    saveVideoStudioPrefs({
      lastModuleId: activeModuleId,
      speed,
      autoAdvance,
      theater,
      syncSlides,
    });
  }, [activeModuleId, speed, autoAdvance, theater, syncSlides]);

  // Load & parse Khmer WebVTT transcript for the active module
  useEffect(() => {
    let cancelled = false;
    const cached = transcriptCache.get(video.moduleId);

    const raf = requestAnimationFrame(() => {
      if (cancelled) return;
      if (cached) {
        setCues(cached);
        setCuesLoading(false);
        return;
      }

      setCues([]);
      setCuesLoading(true);
      fetch(fullVttUrl)
        .then((res) => (res.ok ? res.text() : ""))
        .then((text) => {
          if (cancelled) return;
          const parsed = text ? parseVtt(text) : [];
          transcriptCache.set(video.moduleId, parsed);
          setCues(parsed);
          setCuesLoading(false);
        })
        .catch(() => {
          if (cancelled) return;
          setCues([]);
          setCuesLoading(false);
        });
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
    };
  }, [video.moduleId, fullVttUrl]);

  // Compute active transcript cue index from current playback time
  const activeCueIdx = useMemo(() => {
    if (cues.length === 0) return -1;
    for (let i = cues.length - 1; i >= 0; i--) {
      if (currentTime >= cues[i].start - 0.15) {
        return i;
      }
    }
    return 0;
  }, [cues, currentTime]);

  const filteredCues = useMemo(() => {
    const q = transcriptQuery.trim().toLowerCase();
    if (!q) return cues;
    return cues.filter(
      (c) =>
        c.text.toLowerCase().includes(q) || c.timeLabel.toLowerCase().includes(q)
    );
  }, [cues, transcriptQuery]);

  // Keep active slide chapter gently visible inside the chapters scroll box
  useEffect(() => {
    if (studyTab !== "chapters" || theater) return;
    const container = chaptersContainerRef.current;
    if (!container) return;
    const activeEl = container.querySelector<HTMLElement>(
      `[data-chapter-idx="${activeChapterIdx}"]`
    );
    if (!activeEl) return;

    const top = activeEl.offsetTop - container.offsetTop;
    const targetScroll =
      top - container.clientHeight / 2 + activeEl.clientHeight / 2;
    container.scrollTo({
      top: Math.max(0, targetScroll),
      behavior: "smooth",
    });
  }, [activeChapterIdx, studyTab, theater]);

  // Keep active transcript line gently visible inside the transcript scroll box
  useEffect(() => {
    if (studyTab !== "transcript" || transcriptQuery.trim() !== "") return;
    if (activeCueIdx < 0) return;
    const container = transcriptContainerRef.current;
    if (!container) return;
    const activeEl = container.querySelector<HTMLElement>(
      `[data-cue-idx="${activeCueIdx}"]`
    );
    if (!activeEl) return;

    const top = activeEl.offsetTop - container.offsetTop;
    const targetScroll = top - container.clientHeight / 2 + activeEl.clientHeight / 2;
    container.scrollTo({
      top: Math.max(0, targetScroll),
      behavior: "smooth",
    });
  }, [activeCueIdx, studyTab, transcriptQuery]);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      saveThemePreference(next);
      return next;
    });
  }, []);

  const seekTo = useCallback(
    (targetSec: number, autoPlay = true, syncSlide = true) => {
      const clamped = Math.max(0, Math.min(effectiveDuration, targetSec));
      setCurrentTime(clamped);

      const chIdx = findChapterIndexAtTime(activeModule.id, clamped);
      setActiveChapterIdx(chIdx);

      if (syncSlide && syncSlides) {
        updateSyncedSlideForChapter(activeModule.id, chIdx);
      }

      const el = videoRef.current;
      if (el) {
        el.currentTime = clamped;
        el.playbackRate = speed;
        if (autoPlay) {
          void el.play().catch(() => {});
        }
      }
    },
    [
      activeModule.id,
      effectiveDuration,
      speed,
      syncSlides,
      updateSyncedSlideForChapter,
    ]
  );

  const jumpToChapter = useCallback(
    (idx: number, autoPlay = true) => {
      const clampedIdx = Math.max(0, Math.min(video.chapters.length - 1, idx));
      const targetSec = video.chapters[clampedIdx]?.start ?? 0;
      setActiveChapterIdx(clampedIdx);
      if (syncSlides) {
        updateSyncedSlideForChapter(activeModule.id, clampedIdx, true);
      }
      seekTo(targetSec, autoPlay, false);
    },
    [
      activeModule.id,
      seekTo,
      syncSlides,
      updateSyncedSlideForChapter,
      video.chapters,
    ]
  );

  const selectSlideInStudio = useCallback(
    (slideNum: number, syncVideoChapter = true) => {
      const clampedNum = Math.max(1, Math.min(SLIDES.length, slideNum));
      const targetSlide = SLIDES[clampedNum - 1];
      if (!targetSlide) return;

      if (targetSlide.moduleId !== activeModule.id) {
        const match = getVideoMatchForSlide(targetSlide, clampedNum);
        selectModule(targetSlide.moduleId, {
          seekSec: match.chapter.start,
          slideNumber: clampedNum,
          autoPlay: isPlaying,
        });
        return;
      }

      setSyncedSlideNumber(clampedNum);
      saveLastSlideNumber(clampedNum);

      if (syncVideoChapter && syncSlides) {
        const match = getVideoMatchForSlide(targetSlide, clampedNum);
        if (match.chapterIdx !== activeChapterIdx) {
          setActiveChapterIdx(match.chapterIdx);
          seekTo(match.chapter.start, isPlaying, false);
        }
      }
    },
    [activeChapterIdx, activeModule.id, isPlaying, seekTo, selectModule, syncSlides]
  );

  const togglePlayPause = useCallback(() => {
    const el = videoRef.current;
    if (!el) return;
    el.playbackRate = speed;
    if (el.paused) {
      void el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [speed]);

  const skipBy = useCallback(
    (deltaSec: number) => {
      const el = videoRef.current;
      const base = el ? el.currentTime : currentTime;
      seekTo(base + deltaSec, isPlaying, true);
    },
    [currentTime, isPlaying, seekTo]
  );

  const handleSpeedChange = useCallback((nextSpeed: number) => {
    setSpeed(nextSpeed);
    if (videoRef.current) {
      videoRef.current.playbackRate = nextSpeed;
    }
  }, []);

  const handleLoadedMetadata = () => {
    const el = videoRef.current;
    if (!el) return;
    el.playbackRate = speed;
    if (Number.isFinite(el.duration) && el.duration > 0) {
      setDuration(el.duration);
    }

    if (pendingSeekRef.current !== null) {
      el.currentTime = pendingSeekRef.current;
      setCurrentTime(pendingSeekRef.current);
      pendingSeekRef.current = null;
    }

    if (pendingAutoPlayRef.current) {
      pendingAutoPlayRef.current = false;
      void el.play().catch(() => {});
    }
  };

  const handleTimeUpdate = () => {
    const el = videoRef.current;
    if (!el) return;
    const t = el.currentTime;
    setCurrentTime(t);

    const current = findChapterIndexAtTime(activeModule.id, t);
    if (current !== activeChapterIdx) {
      setActiveChapterIdx(current);
      if (syncSlides) {
        updateSyncedSlideForChapter(activeModule.id, current);
      }
    }

    const total = el.duration > 0 ? el.duration : video.durationSec;
    if (total > 0 && t / total >= 0.88) {
      markModuleWatched(activeModule.id);
    }
  };

  const handleVideoEnded = () => {
    setIsPlaying(false);
    markModuleWatched(activeModule.id);
    if (autoAdvance && nextModule) {
      selectModule(nextModule.id, { autoPlay: true });
    }
  };

  // Studio keyboard shortcuts (safe when editing code in CodePlayground / ExerciseLab)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if (isInput || e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === " " || e.key === "k" || e.key === "K") {
        if (
          e.key === " " &&
          target &&
          (target.tagName === "VIDEO" ||
            target.tagName === "BUTTON" ||
            target.tagName === "A" ||
            Boolean(target.closest("button, a")))
        ) {
          return;
        }
        e.preventDefault();
        togglePlayPause();
      } else if (e.key === "j" || e.key === "J" || e.key === "ArrowLeft") {
        if (target?.tagName === "VIDEO" && e.key === "ArrowLeft") return;
        e.preventDefault();
        skipBy(-5);
      } else if (e.key === "l" || e.key === "L" || e.key === "ArrowRight") {
        if (target?.tagName === "VIDEO" && e.key === "ArrowRight") return;
        e.preventDefault();
        skipBy(5);
      } else if (e.key === "[") {
        e.preventDefault();
        jumpToChapter(activeChapterIdx - 1, true);
      } else if (e.key === "]") {
        e.preventDefault();
        jumpToChapter(activeChapterIdx + 1, true);
      } else if (e.key === "w" || e.key === "W") {
        e.preventDefault();
        setTheater((prev) => !prev);
      } else if (e.key === "t" || e.key === "T") {
        e.preventDefault();
        toggleTheme();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeChapterIdx, jumpToChapter, skipBy, togglePlayPause, toggleTheme]);

  // Chapter segment geometry for the proportional timeline bar
  const chapterSegments = useMemo(() => {
    const total = Math.max(effectiveDuration, 1);
    return video.chapters.map((ch, idx) => {
      const start = ch.start;
      const end =
        idx < video.chapters.length - 1 ? video.chapters[idx + 1].start : total;
      const segLen = Math.max(0.5, end - start);
      const widthPct = (segLen / total) * 100;
      const fillPct =
        currentTime <= start
          ? 0
          : currentTime >= end
          ? 100
          : ((currentTime - start) / segLen) * 100;

      return {
        ...ch,
        idx,
        start,
        end,
        segLen,
        widthPct,
        fillPct,
      };
    });
  }, [currentTime, effectiveDuration, video.chapters]);

  const firstModuleSlideNum = moduleSlides[0]?.slideNumber ?? 1;
  const lastModuleSlideNum =
    moduleSlides[moduleSlides.length - 1]?.slideNumber ?? SLIDES.length;

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Sticky Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-13 max-w-7xl items-center justify-between gap-3 px-4">
          <div className="flex items-center gap-2 min-w-0">
            <Link
              href={backHref}
              onClick={() => saveLastSlideNumber(effectiveSyncedSlideNumber)}
              className="flex items-center gap-2 rounded-lg px-1.5 py-1 hover:bg-muted/80 transition-colors"
              title="Back to Synced Slide in Course Deck"
            >
              <div className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-xs">
                <Terminal className="size-3.5" />
              </div>
              <span className="font-semibold tracking-tight text-sm hidden sm:inline">
                Python Course
              </span>
            </Link>

            <span className="text-muted-foreground/40 text-sm select-none">
              /
            </span>

            <div className="flex items-center gap-1.5 rounded-md bg-blue-500/10 px-2.5 py-1 text-xs font-semibold text-blue-700 dark:text-blue-300 min-w-0">
              <Film className="size-3.5 shrink-0" />
              <span className="truncate">
                វីដេអូមេរៀនខ្មែរ • Video Studio
              </span>
            </div>

            <span className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-muted/50 px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground">
              <CheckCircle2
                className={cn(
                  "size-3",
                  watchedIds.length === MODULES.length
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-blue-600 dark:text-blue-400"
                )}
              />
              {watchedIds.length}/{MODULES.length} Watched
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    type="button"
                    variant={theater ? "secondary" : "ghost"}
                    size="sm"
                    onClick={() => setTheater((prev) => !prev)}
                    className="hidden lg:inline-flex"
                  />
                }
              >
                {theater ? <Columns2 /> : <Maximize2 />}
                <span>{theater ? "Standard" : "Theater"}</span>
              </TooltipTrigger>
              <TooltipContent>Toggle Wide Cinema View (W)</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger
                render={
                  <Link
                    href="/scratchpad/"
                    onClick={() => saveLastSlideNumber(effectiveSyncedSlideNumber)}
                    className={cn(
                      buttonVariants({ variant: "ghost", size: "sm" })
                    )}
                  />
                }
              >
                <Code2 />
                <span className="hidden sm:inline">Scratchpad</span>
              </TooltipTrigger>
              <TooltipContent>Open Live Python IDE Scratchpad</TooltipContent>
            </Tooltip>

            <Link
              href={backHref}
              onClick={() => saveLastSlideNumber(effectiveSyncedSlideNumber)}
              className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
            >
              <ArrowLeft />
              <span>Slide #{String(effectiveSyncedSlideNumber).padStart(2, "0")}</span>
            </Link>

            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={toggleTheme}
                    aria-label="Toggle light and dark theme"
                  />
                }
              >
                {isDark ? <Sun /> : <Moon />}
              </TooltipTrigger>
              <TooltipContent>Toggle Theme (T)</TooltipContent>
            </Tooltip>
          </div>
        </div>

        <Progress
          value={watchedPct}
          className="rounded-none [&_[data-slot=progress-track]]:h-[2px] [&_[data-slot=progress-track]]:rounded-none [&_[data-slot=progress-indicator]]:bg-blue-600 dark:[&_[data-slot=progress-indicator]]:bg-blue-400"
        />
      </header>

      {/* Main Video + Synced Slide Learning Studio Stage */}
      <main className="bg-dot-stage relative flex-1 px-3 py-4 sm:px-5 sm:py-6">
        <InteractiveDotBackground accentColor={activeModule.color} />

        <div
          ref={playerSectionRef}
          className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-5 scroll-mt-16"
        >
          {/* Top Page Banner + 7-Module Quick Selector Strip */}
          <section className="rounded-2xl border border-border/80 bg-card/95 p-4 shadow-2xs backdrop-blur-xs sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge
                    variant="secondary"
                    className="gap-1.5 border border-blue-500/25 bg-blue-500/10 px-2.5 py-0.5 text-[11.5px] font-bold text-blue-700 dark:text-blue-300"
                  >
                    <Volume2 className="size-3.5" />
                    វីដេអូមេរៀនជាភាសាខ្មែរ • Khmer Video & Slide Studio
                  </Badge>
                  <span className="text-xs font-medium text-muted-foreground">
                    {MODULES.length} Chapters • {totalCourseChapters} Slide-by-Slide Chapters • ~
                    {totalCourseMinutes} min Full-HD
                  </span>
                </div>
                <h1 className="font-heading text-lg font-extrabold tracking-tight text-foreground sm:text-xl">
                  ទស្សនាវីដេអូពន្យល់ជាភាសាខ្មែរ អមជាមួយស្លាយមេរៀន និងកូដអនុវត្តផ្ទាល់ (Chapters 01–11)
                </h1>
              </div>

              <div className="flex items-center gap-1.5 self-start sm:self-center">
                <Button
                  type="button"
                  variant="outline"
                  size="xs"
                  disabled={!prevModule}
                  onClick={() =>
                    prevModule && selectModule(prevModule.id, { autoPlay: true })
                  }
                >
                  <ChevronLeft />
                  Prev Module
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="xs"
                  disabled={!nextModule}
                  onClick={() =>
                    nextModule && selectModule(nextModule.id, { autoPlay: true })
                  }
                >
                  Next Module
                  <ChevronRight />
                </Button>
              </div>
            </div>

            {/* 7 Module Selector Pills */}
            <div className="mt-3.5 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
              {MODULES.map((mod) => {
                const isSelected = mod.id === activeModule.id;
                const isWatched = watchedIds.includes(mod.id);
                const modVideo = KHMER_MODULE_VIDEOS[mod.id];

                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => selectModule(mod.id, { autoPlay: false })}
                    className={cn(
                      "group inline-flex shrink-0 items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-all cursor-pointer",
                      isSelected
                        ? "border-blue-600 bg-blue-600 text-white shadow-xs dark:border-blue-500 dark:bg-blue-600"
                        : "border-border/85 bg-background/80 text-foreground/85 hover:border-primary/40 hover:bg-muted/70 hover:text-foreground"
                    )}
                  >
                    {isWatched ? (
                      <CheckCircle2
                        className={cn(
                          "size-3.5 shrink-0",
                          isSelected
                            ? "text-emerald-200"
                            : "text-emerald-600 dark:text-emerald-400"
                        )}
                      />
                    ) : (
                      <span
                        className={cn(
                          "size-2.5 shrink-0 rounded-full",
                          isSelected && "ring-2 ring-white/80"
                        )}
                        style={{ backgroundColor: mod.color }}
                      />
                    )}
                    <span
                      className={cn(
                        "font-mono text-[11px]",
                        isSelected ? "text-blue-100" : "text-muted-foreground"
                      )}
                    >
                      {mod.number}
                    </span>
                    <span>{mod.title}</span>
                    {modVideo && (
                      <span
                        className={cn(
                          "rounded px-1.5 py-0.5 font-mono text-[10px]",
                          isSelected
                            ? "bg-white/15 text-white"
                            : "bg-muted text-muted-foreground"
                        )}
                      >
                        {modVideo.durationLabel}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Studio Grid: Video Player (Left) + Chapters & Transcript (Right) */}
          <div className="grid gap-5 lg:grid-cols-12 lg:items-start">
            {/* Cinema Player Column */}
            <div
              className={cn(
                "relative overflow-hidden rounded-2xl border border-border/80 bg-card shadow-[0_8px_30px_rgb(15_23_42_/_0.06)] dark:shadow-[0_10px_32px_rgb(0_0_0_/_0.35)]",
                theater ? "lg:col-span-12" : "lg:col-span-8"
              )}
            >
              {/* Module Accent Bar */}
              <div
                aria-hidden="true"
                className="h-1 w-full transition-colors duration-300"
                style={{ backgroundColor: activeModule.color }}
              />

              {/* 16:9 Full-HD Video Stage */}
              <div className="bg-slate-950">
                <video
                  key={fullVideoUrl}
                  ref={videoRef}
                  controls
                  playsInline
                  preload="metadata"
                  poster={fullPosterUrl}
                  onLoadedMetadata={handleLoadedMetadata}
                  onTimeUpdate={handleTimeUpdate}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={handleVideoEnded}
                  className={cn(
                    "aspect-video w-full bg-slate-950",
                    theater && "max-h-[74vh] object-contain"
                  )}
                >
                  <source src={fullVideoUrl} type="video/mp4" />
                </video>
              </div>

              {/* Studio Scrubber & Transport Controls */}
              <div className="space-y-3 border-b border-border/75 bg-muted/35 px-4 py-3 sm:px-5">
                {/* Proportional Chapter Segmented Timeline */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-[11.5px]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-foreground/85 truncate">
                      <span
                        className="size-2 shrink-0 rounded-full"
                        style={{ backgroundColor: activeModule.color }}
                      />
                      <span className="truncate">
                        {video.chapters[activeChapterIdx]?.title} —{" "}
                        <span className="text-muted-foreground font-normal">
                          {video.chapters[activeChapterIdx]?.heading}
                        </span>
                      </span>
                    </span>
                    <span className="shrink-0 font-mono text-[11px] font-semibold tabular-nums text-muted-foreground">
                      {formatSeconds(currentTime)} / {formatSeconds(effectiveDuration)}
                    </span>
                  </div>

                  <div
                    className="flex h-2.5 w-full items-center gap-1"
                    role="group"
                    aria-label="Video chapter timeline"
                  >
                    {chapterSegments.map((seg) => {
                      const isActiveSeg = seg.idx === activeChapterIdx;
                      return (
                        <Tooltip key={seg.title}>
                          <TooltipTrigger
                            render={
                              <button
                                type="button"
                                style={{ width: `${seg.widthPct}%` }}
                                onClick={(e) => {
                                  const rect = e.currentTarget.getBoundingClientRect();
                                  const ratio =
                                    rect.width > 0
                                      ? Math.max(
                                          0,
                                          Math.min(
                                            1,
                                            (e.clientX - rect.left) / rect.width
                                          )
                                        )
                                      : 0;
                                  seekTo(seg.start + ratio * seg.segLen, true, true);
                                }}
                                aria-label={`Jump to ${seg.title} (${seg.timeLabel})`}
                                className={cn(
                                  "group relative h-2 overflow-hidden rounded-full bg-foreground/12 transition-all hover:h-2.5 cursor-pointer",
                                  isActiveSeg && "h-2.5 ring-1 ring-blue-500/35"
                                )}
                              />
                            }
                          >
                            <span
                              className="block h-full rounded-full bg-blue-600 transition-[width] duration-150 dark:bg-blue-400"
                              style={{ width: `${seg.fillPct}%` }}
                            />
                          </TooltipTrigger>
                          <TooltipContent>
                            {seg.title} ({seg.timeLabel})
                          </TooltipContent>
                        </Tooltip>
                      );
                    })}
                  </div>
                </div>

                {/* Transport & Speed Controls Row */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <Button
                      type="button"
                      size="xs"
                      onClick={togglePlayPause}
                      className="gap-1.5 bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="size-3 fill-current" />
                          Pause
                        </>
                      ) : (
                        <>
                          <Play className="size-3 fill-current" />
                          Play
                        </>
                      )}
                    </Button>

                    <Button
                      type="button"
                      variant="outline"
                      size="xs"
                      onClick={() => skipBy(-5)}
                      title="Rewind 5 seconds (J)"
                    >
                      <RotateCcw className="size-3" />
                      -5s
                    </Button>

                    <Button
                      type="button"
                      variant="outline"
                      size="xs"
                      onClick={() => skipBy(5)}
                      title="Forward 5 seconds (L)"
                    >
                      +5s
                      <RotateCw className="size-3" />
                    </Button>

                    <div className="hidden sm:flex items-center gap-1 pl-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="xs"
                        disabled={activeChapterIdx === 0}
                        onClick={() => jumpToChapter(activeChapterIdx - 1, true)}
                        title="Previous Chapter ([)"
                      >
                        <ChevronLeft className="size-3" />
                        Chapter
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="xs"
                        disabled={activeChapterIdx >= video.chapters.length - 1}
                        onClick={() => jumpToChapter(activeChapterIdx + 1, true)}
                        title="Next Chapter (])"
                      >
                        Chapter
                        <ChevronRight className="size-3" />
                      </Button>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <div className="flex items-center gap-1">
                      <span className="text-[11px] font-semibold text-muted-foreground mr-0.5">
                        ល្បឿន:
                      </span>
                      {SPEEDS.map((sp) => (
                        <button
                          key={sp}
                          type="button"
                          onClick={() => handleSpeedChange(sp)}
                          className={cn(
                            "rounded-md border px-1.5 py-0.5 font-mono text-[11px] font-bold transition-colors cursor-pointer",
                            speed === sp
                              ? "border-blue-600 bg-blue-600 text-white"
                              : "border-border/75 bg-background/80 text-foreground/80 hover:bg-muted"
                          )}
                        >
                          {sp}x
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setAutoAdvance((prev) => !prev)}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-semibold transition-colors cursor-pointer",
                        autoAdvance
                          ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                          : "border-border/75 bg-background/80 text-muted-foreground hover:text-foreground"
                      )}
                      title="Automatically advance to the next module when this video ends"
                    >
                      <Sparkles className="size-3" />
                      Auto-Next {autoAdvance ? "On" : "Off"}
                    </button>
                  </div>
                </div>
              </div>

              {/* Lesson Title & Course Actions */}
              <div className="space-y-3.5 p-4 sm:p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 font-mono text-[11px] font-bold text-white"
                        style={{ backgroundColor: activeModule.color }}
                      >
                        MODULE {activeModule.number}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md border border-border/75 bg-muted/50 px-2 py-0.5 font-mono text-[11px] font-semibold text-muted-foreground">
                        <Clock className="size-3 text-primary" />
                        {video.durationLabel} • Animated HD
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleWatched(activeModule.id)}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11.5px] font-semibold transition-colors cursor-pointer",
                          isCurrentWatched
                            ? "border-emerald-500/40 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"
                            : "border-border/75 bg-background hover:bg-muted text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {isCurrentWatched ? (
                          <>
                            <CheckCircle2 className="size-3.5" />
                            បានទស្សនារួច (Watched)
                          </>
                        ) : (
                          <>
                            <Circle className="size-3.5" />
                            សម្គាល់ថាបានទស្សនា
                          </>
                        )}
                      </button>
                    </div>

                    <h2 className="text-lg font-extrabold leading-snug text-foreground sm:text-xl">
                      {video.titleKh}
                    </h2>
                    <p className="text-sm font-medium text-muted-foreground">
                      {video.titleEn}
                    </p>
                  </div>

                  {/* Direct Course Links & Download */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        slideCompanionRef.current?.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        })
                      }
                      className="gap-1.5"
                    >
                      <BookOpen className="size-3.5 text-blue-600 dark:text-blue-400" />
                      Synced Slide #{String(effectiveSyncedSlideNumber).padStart(2, "0")}
                    </Button>

                    <Link
                      href={backHref}
                      onClick={() => saveLastSlideNumber(effectiveSyncedSlideNumber)}
                      className={cn(
                        buttonVariants({ variant: "default", size: "sm" }),
                        "bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 gap-1.5"
                      )}
                    >
                      <ExternalLink className="size-3.5" />
                      Full Slide Deck
                    </Link>

                    <a
                      href={fullVideoUrl}
                      download={`python-${video.moduleId}-khmer.mp4`}
                      className={cn(
                        buttonVariants({ variant: "outline", size: "sm" }),
                        "gap-1.5"
                      )}
                      title="Download Full-HD MP4 video for offline study"
                    >
                      <Download className="size-3.5" />
                      MP4
                    </a>
                  </div>
                </div>

                {/* Prev / Next Module Lesson Strip */}
                <div className="grid gap-2.5 border-t border-border/70 pt-3.5 sm:grid-cols-2">
                  {prevModule ? (
                    <button
                      type="button"
                      onClick={() =>
                        selectModule(prevModule.id, { autoPlay: true })
                      }
                      className="group flex items-center gap-3 rounded-xl border border-border/75 bg-muted/30 px-3.5 py-2 text-left transition-all hover:border-primary/40 hover:bg-muted/60 cursor-pointer"
                    >
                      <ChevronLeft className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-0.5 group-hover:text-foreground" />
                      <div className="min-w-0">
                        <div className="text-[10.5px] font-bold uppercase tracking-wider text-muted-foreground">
                          មេរៀនមុន • Previous Module
                        </div>
                        <div className="truncate text-xs font-bold text-foreground">
                          {prevModule.number} — {prevModule.title}
                        </div>
                      </div>
                    </button>
                  ) : (
                    <div className="hidden sm:block" />
                  )}

                  {nextModule ? (
                    <button
                      type="button"
                      onClick={() =>
                        selectModule(nextModule.id, { autoPlay: true })
                      }
                      className="group flex items-center justify-between gap-3 rounded-xl border border-blue-500/30 bg-blue-500/[0.06] px-3.5 py-2 text-left transition-all hover:border-blue-500/60 hover:bg-blue-500/[0.12] cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="text-[10.5px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300">
                          មេរៀនបន្ទាប់ • Up Next
                        </div>
                        <div className="truncate text-xs font-bold text-foreground">
                          {nextModule.number} —{" "}
                          {KHMER_MODULE_VIDEOS[nextModule.id]?.titleKh ??
                            nextModule.title}
                        </div>
                      </div>
                      <ArrowRight className="size-4 shrink-0 text-blue-600 transition-transform group-hover:translate-x-0.5 dark:text-blue-400" />
                    </button>
                  ) : (
                    <Link
                      href="/scratchpad/"
                      onClick={() => saveLastSlideNumber(effectiveSyncedSlideNumber)}
                      className="group flex items-center justify-between gap-3 rounded-xl border border-emerald-500/35 bg-emerald-500/[0.07] px-3.5 py-2 text-left transition-all hover:border-emerald-500/60 hover:bg-emerald-500/[0.13]"
                    >
                      <div className="min-w-0">
                        <div className="text-[10.5px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                          បញ្ចប់វគ្គវីដេអូ • Course Complete
                        </div>
                        <div className="truncate text-xs font-bold text-foreground">
                          អនុវត្តកូដផ្ទាល់ក្នុង Python Scratchpad IDE
                        </div>
                      </div>
                      <ArrowRight className="size-4 shrink-0 text-emerald-600 transition-transform group-hover:translate-x-0.5 dark:text-emerald-400" />
                    </Link>
                  )}
                </div>
              </div>
            </div>

            {/* Right Interactive Study Sidebar: Chapters (with Slide Badges!) + Live Khmer Transcript */}
            <aside
              className={cn(
                "flex flex-col overflow-hidden rounded-2xl border border-border/80 bg-card shadow-2xs",
                theater ? "lg:col-span-12" : "lg:col-span-4"
              )}
            >
              {/* Segmented Tab Switcher */}
              <div className="grid grid-cols-2 gap-1 border-b border-border/75 bg-muted/45 p-1.5">
                <button
                  type="button"
                  onClick={() => setStudyTab("chapters")}
                  className={cn(
                    "flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition-all cursor-pointer",
                    studyTab === "chapters"
                      ? "bg-background text-foreground shadow-2xs"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <ListVideo className="size-3.5 text-blue-600 dark:text-blue-400" />
                  <span>មាតិកា • Chapters</span>
                  <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px]">
                    {activeChapterIdx + 1}/{video.chapters.length}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setStudyTab("transcript")}
                  className={cn(
                    "flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition-all cursor-pointer",
                    studyTab === "transcript"
                      ? "bg-background text-foreground shadow-2xs"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <FileText className="size-3.5 text-blue-600 dark:text-blue-400" />
                  <span>អត្ថបទ • Transcript</span>
                  {cues.length > 0 && (
                    <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px]">
                      {cues.length}
                    </span>
                  )}
                </button>
              </div>

              {studyTab === "chapters" ? (
                <div
                  ref={chaptersContainerRef}
                  className={cn(
                    "p-3.5",
                    theater
                      ? "grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3"
                      : "flex max-h-[465px] flex-col gap-2 overflow-y-auto"
                  )}
                >
                  {video.chapters.map((ch, idx) => {
                    const isCurrent = idx === activeChapterIdx;
                    const isPassed = idx < activeChapterIdx;
                    const primarySlide = getPrimarySlideForChapter(
                      activeModule.id,
                      idx
                    );
                    const chapterSlides = getSlidesForChapter(
                      activeModule.id,
                      idx
                    );

                    return (
                      <div
                        key={ch.title}
                        data-chapter-idx={idx}
                        className={cn(
                          "flex flex-col gap-1.5 rounded-xl border p-3 transition-all",
                          isCurrent
                            ? "border-blue-500/55 bg-blue-500/[0.09] ring-1 ring-blue-500/20"
                            : "border-border/75 bg-background/75 hover:border-primary/40 hover:bg-muted/40"
                        )}
                      >
                        <button
                          type="button"
                          onClick={() => jumpToChapter(idx, true)}
                          className="flex flex-col gap-1 text-left cursor-pointer"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                              <span
                                className={cn(
                                  "flex size-5 shrink-0 items-center justify-center rounded-full font-mono text-[10.5px] font-bold",
                                  isCurrent
                                    ? "bg-blue-600 text-white"
                                    : isPassed
                                    ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                                    : "bg-muted text-muted-foreground"
                                )}
                              >
                                {idx + 1}
                              </span>
                              <span
                                className={cn(
                                  "text-[13.5px] font-bold leading-snug",
                                  isCurrent
                                    ? "text-blue-700 dark:text-blue-300"
                                    : "text-foreground"
                                )}
                              >
                                {ch.title}
                              </span>
                            </div>

                            <span
                              className={cn(
                                "shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[10.5px] font-bold",
                                isCurrent
                                  ? "bg-blue-600 text-white"
                                  : "bg-muted text-muted-foreground"
                              )}
                            >
                              {ch.timeLabel}
                            </span>
                          </div>

                          <p className="pl-7 text-[12px] leading-relaxed text-muted-foreground">
                            {ch.heading}
                          </p>
                        </button>

                        {/* Linked Course Slide Badge(s) for this Chapter */}
                        <div className="flex flex-wrap items-center gap-1.5 pl-7 pt-0.5">
                          <button
                            type="button"
                            onClick={() => {
                              jumpToChapter(idx, true);
                              selectSlideInStudio(primarySlide.slideNumber, false);
                            }}
                            className="inline-flex items-center gap-1 rounded-md border border-border/70 bg-card px-2 py-0.5 text-[10.5px] font-semibold text-foreground/80 transition-colors hover:border-blue-500/50 hover:text-blue-700 dark:hover:text-blue-300 cursor-pointer"
                          >
                            <BookOpen className="size-2.5 text-blue-600 dark:text-blue-400" />
                            <span>
                              Slide #{String(primarySlide.slideNumber).padStart(2, "0")}
                            </span>
                            {chapterSlides.length > 1 && (
                              <span className="text-muted-foreground">
                                (+{chapterSlides.length - 1})
                              </span>
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="flex flex-col">
                  {/* Search / Filter Khmer Transcript */}
                  <div className="border-b border-border/70 p-3">
                    <div className="relative flex items-center">
                      <Search className="pointer-events-none absolute left-2.5 size-3.5 text-muted-foreground" />
                      <input
                        type="text"
                        value={transcriptQuery}
                        onChange={(e) => setTranscriptQuery(e.target.value)}
                        placeholder="ស្វែងរកពាក្យគន្លឹះក្នុងមេរៀន... (Search)"
                        aria-label="Search Khmer transcript"
                        className="h-8 w-full rounded-lg border border-border bg-background pl-8 pr-8 text-xs outline-none focus:border-primary"
                      />
                      {transcriptQuery && (
                        <button
                          type="button"
                          onClick={() => setTranscriptQuery("")}
                          aria-label="Clear search"
                          className="absolute right-2 rounded p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer"
                        >
                          <X className="size-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Scrollable Cue List */}
                  <div
                    ref={transcriptContainerRef}
                    className="flex max-h-[420px] flex-col gap-1.5 overflow-y-auto p-3"
                  >
                    {cuesLoading ? (
                      <div className="py-10 text-center text-xs text-muted-foreground">
                        កំពុងផ្ទុកអត្ថបទមេរៀន... (Loading transcript...)
                      </div>
                    ) : filteredCues.length === 0 ? (
                      <div className="py-10 text-center text-xs text-muted-foreground">
                        រកមិនឃើញអត្ថបទដែលត្រូវនឹងការស្វែងរកទេ។
                      </div>
                    ) : (
                      filteredCues.map((cue) => {
                        const isActiveCue = cue.index === activeCueIdx;
                        return (
                          <button
                            key={`${cue.index}-${cue.start}`}
                            type="button"
                            data-cue-idx={cue.index}
                            onClick={() => seekTo(cue.start, true, true)}
                            className={cn(
                              "flex items-start gap-2.5 rounded-lg border px-2.5 py-2 text-left transition-colors cursor-pointer",
                              isActiveCue
                                ? "border-blue-500/50 bg-blue-500/[0.09] text-foreground"
                                : "border-transparent hover:border-border/75 hover:bg-muted/50 text-foreground/85"
                            )}
                          >
                            <span
                              className={cn(
                                "mt-0.5 shrink-0 rounded px-1.5 py-0.5 font-mono text-[10.5px] font-bold",
                                isActiveCue
                                  ? "bg-blue-600 text-white"
                                  : "bg-muted text-muted-foreground"
                              )}
                            >
                              {cue.timeLabel}
                            </span>
                            <span className="text-[12.5px] leading-relaxed">
                              {cue.text}
                            </span>
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>
              )}

              {/* Sidebar Shortcut Hint Footer */}
              <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-border/70 bg-muted/25 px-3.5 py-2.5 text-[11px] text-muted-foreground">
                <span>
                  <kbd className="rounded border bg-background px-1.5 py-0.5 font-mono text-[10px]">
                    Space
                  </kbd>{" "}
                  Play/Pause
                </span>
                <span>
                  <kbd className="rounded border bg-background px-1.5 py-0.5 font-mono text-[10px]">
                    J
                  </kbd>{" "}
                  <kbd className="rounded border bg-background px-1.5 py-0.5 font-mono text-[10px]">
                    L
                  </kbd>{" "}
                  ±5s
                </span>
                <span>
                  <kbd className="rounded border bg-background px-1.5 py-0.5 font-mono text-[10px]">
                    [
                  </kbd>{" "}
                  <kbd className="rounded border bg-background px-1.5 py-0.5 font-mono text-[10px]">
                    ]
                  </kbd>{" "}
                  Chapter
                </span>
              </div>
            </aside>
          </div>

          {/* LIVE INTERACTIVE COURSE SLIDE COMPANION (Synced Bidirectionally with Video!) */}
          <section
            ref={slideCompanionRef}
            className="relative overflow-hidden rounded-2xl border border-border/80 bg-card shadow-[0_8px_30px_rgb(15_23_42_/_0.05)] dark:shadow-[0_10px_32px_rgb(0_0_0_/_0.35)] scroll-mt-16"
          >
            <div
              aria-hidden="true"
              className="h-1 w-full transition-colors duration-300"
              style={{ backgroundColor: activeModule.color }}
            />

            {/* Companion Toolbar */}
            <div className="flex flex-col gap-3 border-b border-border/75 bg-muted/35 px-4 py-3.5 sm:px-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-blue-500/12 px-2.5 py-1 text-xs font-bold text-blue-700 dark:bg-blue-500/20 dark:text-blue-300">
                    <BookOpen className="size-3.5" />
                    ស្លាយមេរៀនអន្តរកម្ម • Synced Course Slide
                  </span>

                  <span className="rounded-md border border-border/75 bg-background px-2 py-0.5 font-mono text-xs font-bold text-foreground">
                    Slide #{String(effectiveSyncedSlideNumber).padStart(2, "0")} /{" "}
                    {SLIDES.length}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      seekTo(syncedSlideVideoMatch.chapter.start, true, false)
                    }
                    className="inline-flex items-center gap-1.5 rounded-md border border-border/75 bg-background/85 px-2.5 py-0.5 text-xs font-medium text-muted-foreground transition-colors hover:border-blue-500/50 hover:text-foreground cursor-pointer"
                    title="Play matching chapter in video"
                  >
                    <Play className="size-2.5 fill-blue-600 text-blue-600 dark:fill-blue-400 dark:text-blue-400" />
                    <span>{syncedSlideVideoMatch.chapter.title}</span>
                    <span className="font-mono text-[10.5px]">
                      ({syncedSlideVideoMatch.chapter.timeLabel})
                    </span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSyncSlides((prev) => !prev)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer",
                      syncSlides
                        ? "border-blue-500/45 bg-blue-500/10 text-blue-700 dark:text-blue-300"
                        : "border-border/75 bg-background text-muted-foreground hover:text-foreground"
                    )}
                    title="Automatically keep video chapter and slide synced together"
                  >
                    <Link2 className="size-3.5" />
                    Auto-Sync {syncSlides ? "On" : "Off"}
                  </button>

                  <Button
                    type="button"
                    variant="outline"
                    size="xs"
                    disabled={effectiveSyncedSlideNumber <= firstModuleSlideNum}
                    onClick={() =>
                      selectSlideInStudio(effectiveSyncedSlideNumber - 1, true)
                    }
                  >
                    <ChevronLeft className="size-3.5" />
                    Prev Slide
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    size="xs"
                    disabled={effectiveSyncedSlideNumber >= lastModuleSlideNum}
                    onClick={() =>
                      selectSlideInStudio(effectiveSyncedSlideNumber + 1, true)
                    }
                  >
                    Next Slide
                    <ChevronRight className="size-3.5" />
                  </Button>

                  <Link
                    href={backHref}
                    onClick={() => saveLastSlideNumber(effectiveSyncedSlideNumber)}
                    className={cn(
                      buttonVariants({ variant: "outline", size: "xs" }),
                      "gap-1"
                    )}
                  >
                    <span>Open Full Slide</span>
                    <ExternalLink className="size-3" />
                  </Link>
                </div>
              </div>

              {/* Module Slide Pills Strip */}
              <div className="flex gap-1.5 overflow-x-auto pb-0.5">
                {moduleSlides.map(({ slide: s, slideNumber }) => {
                  const isCurrentSlide = slideNumber === effectiveSyncedSlideNumber;
                  const isQuiz = s.layout === "quiz";
                  const isLab = s.layout === "exercise";

                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => selectSlideInStudio(slideNumber, true)}
                      className={cn(
                        "inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-all cursor-pointer",
                        isCurrentSlide
                          ? "border-blue-600 bg-blue-600 text-white shadow-2xs"
                          : "border-border/75 bg-background/85 text-foreground/80 hover:border-primary/40 hover:bg-muted/70 hover:text-foreground"
                      )}
                    >
                      <span
                        className={cn(
                          "font-mono text-[10.5px] font-bold",
                          isCurrentSlide
                            ? "text-blue-100"
                            : "text-muted-foreground"
                        )}
                      >
                        #{String(slideNumber).padStart(2, "0")}
                      </span>
                      <span className="max-w-[180px] truncate">{s.title}</span>
                      {isQuiz && (
                        <HelpCircle
                          className={cn(
                            "size-3 shrink-0",
                            isCurrentSlide
                              ? "text-white"
                              : "text-violet-600 dark:text-violet-400"
                          )}
                        />
                      )}
                      {isLab && (
                        <FlaskConical
                          className={cn(
                            "size-3 shrink-0",
                            isCurrentSlide
                              ? "text-white"
                              : "text-emerald-600 dark:text-emerald-400"
                          )}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Embedded Live Interactive SlideRenderer */}
            <div className="p-5 sm:p-7 lg:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={syncedSlide.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                >
                  <SlideRenderer
                    slide={syncedSlide}
                    slideNumber={effectiveSyncedSlideNumber}
                    embeddedInVideoStudio
                    onJumpModule={(modId) =>
                      selectModule(modId, { autoPlay: false })
                    }
                    onNextSlide={() => {
                      if (effectiveSyncedSlideNumber < SLIDES.length) {
                        selectSlideInStudio(
                          effectiveSyncedSlideNumber + 1,
                          true
                        );
                      }
                    }}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </section>

          {/* All 11 Khmer Video Lessons Visual Playlist Gallery */}
          <section className="space-y-3 pb-4">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <div className="flex items-center gap-2">
                <Film className="size-4 text-blue-600 dark:text-blue-400" />
                <h2 className="text-base font-extrabold tracking-tight text-foreground">
                  បញ្ជីវីដេអូមេរៀនទាំង ១១ ជំពូក (All {MODULES.length} Khmer Chapter Videos)
                </h2>
              </div>
              <span className="text-xs text-muted-foreground">
                Click any lesson card to watch in HD with synced slides & transcript
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {MODULES.map((mod) => {
                const v = KHMER_MODULE_VIDEOS[mod.id];
                if (!v) return null;
                const isActive = mod.id === activeModule.id;
                const isWatched = watchedIds.includes(mod.id);
                const posterUrl = `${BASE_PATH}${v.posterSrc}`;
                const modSlideCount = SLIDES.filter(
                  (s) => s.moduleId === mod.id
                ).length;

                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() =>
                      selectModule(mod.id, { autoPlay: true, scroll: true })
                    }
                    className={cn(
                      "group flex flex-col overflow-hidden rounded-2xl border bg-card text-left transition-all cursor-pointer",
                      isActive
                        ? "border-blue-600 ring-2 ring-blue-500/25 shadow-sm"
                        : "border-border/80 hover:border-primary/45 hover:-translate-y-0.5 hover:shadow-sm"
                    )}
                  >
                    {/* 16:9 Thumbnail */}
                    <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={posterUrl}
                        alt={v.titleKh}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />

                      {/* Top Badges */}
                      <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                        <span
                          className="rounded-md px-2 py-0.5 font-mono text-[10.5px] font-bold text-white shadow-xs"
                          style={{ backgroundColor: mod.color }}
                        >
                          {mod.number}
                        </span>
                        {isActive && (
                          <span className="inline-flex items-center gap-1 rounded-md bg-blue-600 px-2 py-0.5 text-[10.5px] font-bold text-white shadow-xs">
                            <Play className="size-2.5 fill-current" />
                            កំពុងចាក់
                          </span>
                        )}
                      </div>

                      {isWatched && (
                        <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-md bg-emerald-600/95 px-2 py-0.5 text-[10.5px] font-bold text-white shadow-xs">
                          <CheckCircle2 className="size-3" />
                          Watched
                        </span>
                      )}

                      {/* Center Play Hover Pill */}
                      {!isActive && (
                        <span className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                          <span className="flex size-10 items-center justify-center rounded-full bg-blue-600/95 text-white shadow-md">
                            <Play className="ml-0.5 size-4 fill-white" />
                          </span>
                        </span>
                      )}

                      {/* Duration Bottom Right */}
                      <span className="absolute right-2.5 bottom-2 rounded bg-slate-950/85 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-white">
                        {v.durationLabel}
                      </span>
                    </div>

                    {/* Card Details */}
                    <div className="flex flex-1 flex-col justify-between gap-2 p-3.5">
                      <div className="space-y-1">
                        <div className="line-clamp-2 text-[13.5px] font-bold leading-snug text-foreground group-hover:text-blue-700 dark:group-hover:text-blue-300">
                          {v.titleKh}
                        </div>
                        <div className="line-clamp-1 text-xs text-muted-foreground">
                          {v.titleEn}
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-border/60 pt-2 text-[11px] text-muted-foreground">
                        <span>
                          {v.chapters.length} Chapters • {modSlideCount} Slides
                        </span>
                        <span className="font-semibold text-blue-600 dark:text-blue-400">
                          {isActive ? "Now Playing" : "មើលមេរៀន →"}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
