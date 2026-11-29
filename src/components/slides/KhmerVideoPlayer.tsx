"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronDown,
  ChevronUp,
  Clock,
  Download,
  ExternalLink,
  Play,
  Volume2,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import type { KhmerModuleVideo } from "@/data/khmer-videos";
import { savePendingVideoTarget } from "@/lib/course-storage";
import { cn } from "@/lib/utils";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
const SPEEDS = [0.9, 1, 1.25, 1.5] as const;

interface KhmerVideoPlayerProps {
  video: KhmerModuleVideo;
  defaultExpanded?: boolean;
  slideNumber?: number;
}

export function KhmerVideoPlayer({
  video,
  defaultExpanded = false,
  slideNumber = 1,
}: KhmerVideoPlayerProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [speed, setSpeed] = useState<number>(1);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const pendingSeekRef = useRef<number | null>(null);

  const fullVideoUrl = `${BASE_PATH}${video.videoSrc}`;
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
    <div className="overflow-hidden rounded-xl border border-border/80 bg-card shadow-2xs">
      {/* Header / Summary Row */}
      <div className="flex flex-col gap-3 p-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-4">
        <div className="flex items-start gap-3.5 sm:items-center">
          {/* Mini 16:9 Thumbnail Preview Button */}
          <button
            type="button"
            onClick={handleOpenAndPlay}
            aria-label={
              expanded ? "Minimize Khmer video" : "Play Khmer video lesson"
            }
            className="group relative hidden h-15 w-27 shrink-0 overflow-hidden rounded-lg border border-border bg-slate-900 shadow-2xs cursor-pointer sm:block"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={fullPosterUrl}
              alt={video.titleKh}
              className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-slate-950/30 transition-colors group-hover:bg-slate-950/15">
              <span className="flex size-7 items-center justify-center rounded-full bg-blue-600 text-white shadow-sm">
                <Play className="ml-0.5 size-3.5 fill-white" />
              </span>
            </span>
          </button>

          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-blue-500/12 px-2 py-0.5 text-[11.5px] font-bold text-blue-700 dark:bg-blue-500/20 dark:text-blue-300">
                <Volume2 className="size-3.5" />
                វីដេអូមេរៀនជាភាសាខ្មែរ
              </span>
              <span className="inline-flex items-center gap-1 rounded-md border border-border/70 bg-muted/50 px-2 py-0.5 font-mono text-[11px] font-semibold text-muted-foreground">
                <Clock className="size-3 text-primary" />
                {video.durationLabel} • Animated HD
              </span>
            </div>

            <div className="text-[15px] font-bold text-foreground leading-relaxed">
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
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border/70 bg-muted/35 px-2.5 py-1 text-[12px] font-medium text-foreground/85 transition-colors cursor-pointer hover:border-primary/40 hover:bg-primary/8 hover:text-foreground"
                  >
                    <Play className="size-2.5 fill-primary text-primary" />
                    <span>{ch.title}</span>
                    <span className="font-mono text-[10.5px] text-muted-foreground">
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
          <Link
            href={`/videos/#${video.moduleId}`}
            onClick={() => {
              const currentSec =
                videoRef.current?.currentTime ??
                video.chapters[activeChapterIdx]?.start ??
                0;
              videoRef.current?.pause();
              savePendingVideoTarget({
                moduleId: video.moduleId,
                chapterIdx: activeChapterIdx,
                seekSec: currentSec,
                slideNumber,
                autoPlay: expanded,
              });
            }}
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "gap-1.5 text-xs"
            )}
            title="Open Full Khmer Video Studio Page"
          >
            <ExternalLink className="size-3.5 text-blue-600 dark:text-blue-400" />
            <span className="hidden sm:inline">ទំព័រពេញ</span>
          </Link>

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
            variant={expanded ? "outline" : "default"}
            onClick={handleOpenAndPlay}
            className={cn(
              "gap-1.5",
              !expanded &&
                "bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
            )}
          >
            {expanded ? (
              <>
                បិទវីដេអូ
                <ChevronUp className="size-3.5" />
              </>
            ) : (
              <>
                <Play className="size-3.5 fill-current" />
                មើលវីដេអូ
                <ChevronDown className="size-3.5" />
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Expandable Clean Studio Video Player + Light/Dark Chapter Navigator */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-border/75 bg-muted/30"
          >
            <div className="grid gap-3.5 p-3.5 lg:grid-cols-12 lg:items-stretch lg:p-4">
              {/* Video Element (clean built-in Khmer subtitles inside video bottom bar, no blocking overlay) */}
              <div className="flex flex-col justify-center lg:col-span-8">
                <div className="overflow-hidden rounded-xl border border-border/80 bg-slate-950 shadow-sm">
                  <video
                    key={fullVideoUrl}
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
                  </video>
                </div>
              </div>

              {/* Right Sidebar: Clean Light/Dark Adaptive Chapters & Speed */}
              <div className="flex flex-col justify-between gap-3 rounded-xl border border-border/80 bg-card p-3.5 shadow-2xs lg:col-span-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11.5px] font-bold uppercase tracking-wider text-muted-foreground">
                      មាតិកាមេរៀន (Chapters)
                    </span>
                    <span className="rounded-md bg-muted px-2 py-0.5 font-mono text-[11px] font-semibold text-foreground/75">
                      {activeChapterIdx + 1} / {video.chapters.length}
                    </span>
                  </div>

                  <div className="flex max-h-[310px] flex-col gap-1.5 overflow-y-auto pr-1">
                    {video.chapters.map((ch, idx) => {
                      const isCurrent = idx === activeChapterIdx;
                      return (
                        <button
                          key={ch.title}
                          type="button"
                          onClick={() => jumpToChapter(idx, true)}
                          className={cn(
                            "flex flex-col gap-0.5 rounded-lg border px-3 py-2 text-left transition-all cursor-pointer",
                            isCurrent
                              ? "border-blue-500/50 bg-blue-500/[0.08] ring-1 ring-blue-500/20"
                              : "border-border/70 bg-background/70 hover:border-border hover:bg-muted/50"
                          )}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={cn(
                                "text-[13px] font-bold leading-snug",
                                isCurrent
                                  ? "text-blue-700 dark:text-blue-300"
                                  : "text-foreground"
                              )}
                            >
                              {ch.title}
                            </span>
                            <span
                              className={cn(
                                "shrink-0 rounded px-1.5 py-0.5 font-mono text-[10.5px] font-bold",
                                isCurrent
                                  ? "bg-blue-600 text-white"
                                  : "bg-muted text-muted-foreground"
                              )}
                            >
                              {ch.timeLabel}
                            </span>
                          </div>
                          <span className="line-clamp-1 text-[12px] leading-relaxed text-muted-foreground">
                            {ch.heading}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Clean Speed Control Footer */}
                <div className="flex items-center justify-between gap-2 border-t border-border/70 pt-2.5">
                  <span className="text-[12px] font-semibold text-muted-foreground">
                    ល្បឿន (Speed):
                  </span>
                  <div className="flex items-center gap-1">
                    {SPEEDS.map((sp) => (
                      <button
                        key={sp}
                        type="button"
                        onClick={() => handleSpeedChange(sp)}
                        className={cn(
                          "rounded-md border px-2 py-0.5 font-mono text-[11px] font-bold transition-colors cursor-pointer",
                          speed === sp
                            ? "border-blue-600 bg-blue-600 text-white"
                            : "border-border/70 bg-muted/50 text-foreground/80 hover:bg-muted"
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
