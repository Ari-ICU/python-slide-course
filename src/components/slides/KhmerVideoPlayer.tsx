"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronDown,
  ChevronUp,
  Clock,
  Download,
  Film,
  Play,
  Volume2,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import type { KhmerModuleVideo } from "@/data/khmer-videos";
import { cn } from "@/lib/utils";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
const SPEEDS = [0.9, 1, 1.25, 1.5] as const;

interface KhmerVideoPlayerProps {
  video: KhmerModuleVideo;
  defaultExpanded?: boolean;
}

export function KhmerVideoPlayer({
  video,
  defaultExpanded = false,
}: KhmerVideoPlayerProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [speed, setSpeed] = useState<number>(1);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const pendingSeekRef = useRef<number | null>(null);

  const fullVideoUrl = `${BASE_PATH}${video.videoSrc}`;
  const fullVttUrl = `${BASE_PATH}${video.vttSrc}`;
  const fullPosterUrl = `${BASE_PATH}${video.posterSrc}`;

  const jumpToChapter = (idx: number, autoPlay = true) => {
    const targetSec = video.chapters[idx]?.start ?? 0;
    setActiveChapterIdx(idx);

    if (!expanded) {
      pendingSeekRef.current = targetSec;
      setExpanded(true);
      return;
    }

    const el = videoRef.current;
    if (el) {
      el.currentTime = targetSec;
      el.playbackRate = speed;
      if (autoPlay) {
        void el.play().catch(() => {});
      }
    }
  };

  const handleOpenAndPlay = () => {
    if (expanded) {
      setExpanded(false);
      videoRef.current?.pause();
      return;
    }
    pendingSeekRef.current = 0;
    setExpanded(true);
  };

  const handleLoadedMetadata = () => {
    const el = videoRef.current;
    if (!el) return;
    el.playbackRate = speed;
    if (pendingSeekRef.current !== null) {
      el.currentTime = pendingSeekRef.current;
      pendingSeekRef.current = null;
      void el.play().catch(() => {});
    }
  };

  const handleTimeUpdate = () => {
    const el = videoRef.current;
    if (!el) return;
    const t = el.currentTime;
    let current = 0;
    for (let i = 0; i < video.chapters.length; i++) {
      if (t >= video.chapters[i].start - 0.25) {
        current = i;
      }
    }
    if (current !== activeChapterIdx) {
      setActiveChapterIdx(current);
    }
  };

  const handleSpeedChange = (nextSpeed: number) => {
    setSpeed(nextSpeed);
    if (videoRef.current) {
      videoRef.current.playbackRate = nextSpeed;
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-indigo-500/30 bg-indigo-500/[0.05] shadow-2xs">
      {/* Header / Summary Row */}
      <div className="flex flex-col gap-3 p-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-4">
        <div className="flex items-start gap-3.5 sm:items-center">
          {/* Mini 16:9 Thumbnail Preview Button */}
          <button
            type="button"
            onClick={handleOpenAndPlay}
            aria-label={expanded ? "Minimize Khmer video" : "Play Khmer video lesson"}
            className="group relative hidden h-15 w-27 shrink-0 overflow-hidden rounded-lg border border-slate-700/80 bg-slate-950 shadow-xs cursor-pointer sm:block"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={fullPosterUrl}
              alt={video.titleKh}
              className="h-full w-full object-cover opacity-90 transition-transform duration-200 group-hover:scale-105"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-slate-950/35 transition-colors group-hover:bg-slate-950/15">
              <span className="flex size-7 items-center justify-center rounded-full bg-indigo-600 text-white shadow-md">
                <Play className="ml-0.5 size-3.5 fill-white" />
              </span>
            </span>
          </button>

          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-md bg-indigo-600 px-2 py-0.5 text-[11px] font-bold text-white">
                <Volume2 className="size-3" />
                វីដេអូពន្យល់ជាភាសាខ្មែរ
              </span>
              <span className="inline-flex items-center gap-1 rounded-md border border-border/70 bg-background/80 px-2 py-0.5 font-mono text-[11px] font-semibold text-foreground/75">
                <Clock className="size-3 text-indigo-500" />
                {video.durationLabel} • 1080p MP4
              </span>
            </div>

            <div className="text-[14.5px] font-bold text-foreground leading-snug">
              {video.titleKh}
            </div>

            {/* Quick Chapter Jump Pills when collapsed */}
            {!expanded && (
              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                {video.chapters.map((ch, idx) => (
                  <button
                    key={ch.title}
                    type="button"
                    onClick={() => jumpToChapter(idx, true)}
                    className="inline-flex items-center gap-1 rounded-md border border-border/70 bg-background/80 px-2 py-0.5 text-[11.5px] font-medium text-foreground/80 transition-colors cursor-pointer hover:border-indigo-500/50 hover:bg-indigo-500/10 hover:text-foreground"
                  >
                    <Play className="size-2.5 text-indigo-600 dark:text-indigo-400" />
                    <span>{ch.title}</span>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {ch.timeLabel}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={fullVideoUrl}
            download={`python-${video.moduleId}-khmer.mp4`}
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "gap-1.5 text-xs"
            )}
            title="Download MP4 video for offline study"
          >
            <Download className="size-3.5" />
            <span className="hidden md:inline">MP4</span>
          </a>

          <Button
            type="button"
            size="sm"
            onClick={handleOpenAndPlay}
            className="gap-1.5 bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600"
          >
            {expanded ? (
              <>
                បង្រួមវីដេអូ
                <ChevronUp className="size-3.5" />
              </>
            ) : (
              <>
                <Film className="size-3.5" />
                មើលវីដេអូពន្យល់
                <ChevronDown className="size-3.5" />
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Expandable Full-HD Video Player + Live Chapter Navigator */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-indigo-500/20 bg-slate-950/95"
          >
            <div className="grid gap-3 p-3.5 lg:grid-cols-12 lg:p-4">
              {/* Video Element */}
              <div className="lg:col-span-8">
                <div className="overflow-hidden rounded-xl border border-slate-800 bg-black shadow-lg">
                  <video
                    ref={videoRef}
                    controls
                    playsInline
                    preload="metadata"
                    poster={fullPosterUrl}
                    onLoadedMetadata={handleLoadedMetadata}
                    onTimeUpdate={handleTimeUpdate}
                    className="aspect-video w-full bg-slate-950"
                  >
                    <source src={fullVideoUrl} type="video/mp4" />
                    <track
                      kind="captions"
                      src={fullVttUrl}
                      srcLang="km"
                      label="ភាសាខ្មែរ (Khmer)"
                      default
                    />
                  </video>
                </div>
              </div>

              {/* Right Sidebar: Chapters & Playback Speed */}
              <div className="flex flex-col justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/90 p-3 text-slate-100 lg:col-span-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-300">
                      មាតិកាមេរៀនក្នុងវីដេអូ (Chapters)
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">
                      {activeChapterIdx + 1}/{video.chapters.length}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    {video.chapters.map((ch, idx) => {
                      const isCurrent = idx === activeChapterIdx;
                      return (
                        <button
                          key={ch.title}
                          type="button"
                          onClick={() => jumpToChapter(idx, true)}
                          className={cn(
                            "flex flex-col gap-0.5 rounded-lg border px-2.5 py-2 text-left transition-all cursor-pointer",
                            isCurrent
                              ? "border-indigo-400/70 bg-indigo-500/20 text-white"
                              : "border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700 hover:bg-slate-800/70"
                          )}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold">{ch.title}</span>
                            <span
                              className={cn(
                                "rounded px-1.5 py-0.5 font-mono text-[10.5px] font-semibold",
                                isCurrent
                                  ? "bg-indigo-500 text-white"
                                  : "bg-slate-800 text-slate-400"
                              )}
                            >
                              {ch.timeLabel}
                            </span>
                          </div>
                          <span className="line-clamp-1 text-[11.5px] text-slate-400">
                            {ch.heading}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Speed Control Footer */}
                <div className="flex items-center justify-between gap-2 border-t border-slate-800 pt-2.5">
                  <span className="text-[11px] font-semibold text-slate-400">
                    ល្បឿនសំឡេង (Speed):
                  </span>
                  <div className="flex items-center gap-1">
                    {SPEEDS.map((sp) => (
                      <button
                        key={sp}
                        type="button"
                        onClick={() => handleSpeedChange(sp)}
                        className={cn(
                          "rounded-md px-2 py-0.5 font-mono text-[11px] font-bold transition-colors cursor-pointer",
                          speed === sp
                            ? "bg-indigo-500 text-white"
                            : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                        )}
                      >
                        {sp}x
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
