"use client";

import React from "react";
import { ArrowRight, BookOpen, Target, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { KhmerVideoPlayer } from "@/components/slides/KhmerVideoPlayer";
import { RichText } from "@/components/slides/RichText";
import { KHMER_MODULE_VIDEOS } from "@/data/khmer-videos";
import type { AccentTone, ModuleIntroConfig } from "@/data/slides";
import { cn } from "@/lib/utils";

/* ─── Tone palette ─────────────────────────────────────────── */
const TONE: Record<
  AccentTone,
  {
    border: string;
    bg: string;
    num: string;
    numText: string;
    pill: string;
    hint: string;
    accent: string;
  }
> = {
  blue: {
    border: "border-blue-500/25",
    bg: "bg-blue-500/[0.05]",
    num: "bg-blue-100 dark:bg-blue-900/50",
    numText: "text-blue-700 dark:text-blue-300",
    pill: "bg-blue-600 text-white",
    hint: "text-blue-700 dark:text-blue-300",
    accent: "border-l-blue-500",
  },
  amber: {
    border: "border-amber-500/30",
    bg: "bg-amber-500/[0.05]",
    num: "bg-amber-100 dark:bg-amber-900/50",
    numText: "text-amber-700 dark:text-amber-300",
    pill: "bg-amber-500 text-slate-950",
    hint: "text-amber-700 dark:text-amber-300",
    accent: "border-l-amber-500",
  },
  emerald: {
    border: "border-emerald-500/25",
    bg: "bg-emerald-500/[0.05]",
    num: "bg-emerald-100 dark:bg-emerald-900/50",
    numText: "text-emerald-700 dark:text-emerald-300",
    pill: "bg-emerald-600 text-white",
    hint: "text-emerald-700 dark:text-emerald-300",
    accent: "border-l-emerald-500",
  },
  purple: {
    border: "border-violet-500/25",
    bg: "bg-violet-500/[0.05]",
    num: "bg-violet-100 dark:bg-violet-900/50",
    numText: "text-violet-700 dark:text-violet-300",
    pill: "bg-violet-600 text-white",
    hint: "text-violet-700 dark:text-violet-300",
    accent: "border-l-violet-500",
  },
  red: {
    border: "border-rose-500/25",
    bg: "bg-rose-500/[0.05]",
    num: "bg-rose-100 dark:bg-rose-900/50",
    numText: "text-rose-700 dark:text-rose-300",
    pill: "bg-rose-600 text-white",
    hint: "text-rose-700 dark:text-rose-300",
    accent: "border-l-rose-500",
  },
};

interface ModuleIntroSlideProps {
  intro: ModuleIntroConfig;
  moduleId?: string;
  slideNumber?: number;
  hideVideo?: boolean;
  isPrint?: boolean;
  onStartModule?: () => void;
  onJumpLesson?: (offset: number) => void;
}

export function ModuleIntroSlide({
  intro,
  moduleId,
  slideNumber,
  hideVideo = false,
  isPrint = false,
  onStartModule,
  onJumpLesson,
}: ModuleIntroSlideProps) {
  const khmerVideo = moduleId ? KHMER_MODULE_VIDEOS[moduleId] : undefined;

  return (
    <div className="flex flex-col gap-5">
      {!isPrint && !hideVideo && khmerVideo && (
        <KhmerVideoPlayer video={khmerVideo} slideNumber={slideNumber} />
      )}

      {/* ── Goal & Why It Matters ───────────────────────────── */}
      <div className="grid gap-3 md:grid-cols-2">
        {/* Module Goal */}
        <div className="flex gap-3 rounded-xl border border-blue-500/25 bg-blue-500/[0.05] px-4 py-4">
          <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/50">
            <Target className="size-4 text-blue-600 dark:text-blue-300" />
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              Module Goal
            </span>
            <p className="text-[13.5px] leading-relaxed text-foreground/90">
              <RichText text={intro.goal} />
            </p>
          </div>
        </div>

        {/* Why It Matters */}
        <div className="flex gap-3 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.05] px-4 py-4">
          <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 dark:bg-emerald-900/50">
            <Lightbulb className="size-4 text-emerald-600 dark:text-emerald-300" />
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              Why It Matters
            </span>
            <p className="text-[13.5px] leading-relaxed text-foreground/90">
              <RichText text={intro.whyItMatters} />
            </p>
          </div>
        </div>
      </div>

      {/* ── Key Definitions ─────────────────────────────────── */}
      <div className="flex flex-col gap-3">
        {/* Section header */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 rounded-lg border border-border/60 bg-muted/50 px-3 py-1.5">
            <BookOpen className="size-3.5 text-primary" />
            <span className="text-[11px] font-bold uppercase tracking-widest text-foreground/70">
              Key Definitions to Know First
            </span>
          </div>
          <div className="h-px flex-1 bg-border/40" />
        </div>

        {/* Definition cards */}
        <div className="grid gap-3 sm:grid-cols-2">
          {intro.definitions.map((def, i) => {
            const st = TONE[def.tone];
            return (
              <div
                key={def.term}
                className={cn(
                  "flex gap-3 rounded-xl border border-l-4 px-4 py-3.5",
                  st.border,
                  st.bg,
                  st.accent
                )}
              >
                {/* Number indicator */}
                <div
                  className={cn(
                    "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold",
                    st.num,
                    st.numText
                  )}
                >
                  {i + 1}
                </div>

                {/* Content */}
                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[14.5px] font-bold text-foreground">
                      {def.term}
                    </span>
                    {def.badge && (
                      <span
                        className={cn(
                          "shrink-0 rounded-md px-2 py-0.5 font-mono text-[11px] font-bold",
                          st.pill
                        )}
                      >
                        {def.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-[13px] leading-relaxed text-foreground/80">
                    <RichText text={def.meaning} />
                  </p>
                  {def.exampleHint && (
                    <div
                      className={cn(
                        "mt-0.5 rounded-md border px-2.5 py-1 text-[12px] font-semibold",
                        st.border,
                        st.hint
                      )}
                    >
                      <RichText text={def.exampleHint} />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Lesson Roadmap + CTA ─────────────────────────────── */}
      <div className="flex flex-col gap-3 rounded-xl border border-border/70 bg-muted/35 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
            Chapter Lessons ({intro.lessons.length})
          </span>
          {onStartModule && (
            <Button
              type="button"
              size="sm"
              onClick={onStartModule}
              className="shrink-0 gap-1.5 bg-blue-600 px-3.5 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
            >
              Start Chapter
              <ArrowRight className="size-3.5" />
            </Button>
          )}
        </div>

        <div className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
          {intro.lessons.map((lesson, idx) => (
            <button
              key={lesson.part}
              type="button"
              disabled={!onJumpLesson}
              onClick={() => onJumpLesson?.(idx + 1)}
              className={cn(
                "flex items-center gap-2 rounded-lg border border-border/60 bg-background/80 px-2.5 py-1.5 text-left transition-colors",
                onJumpLesson &&
                  "cursor-pointer hover:border-primary/50 hover:bg-background"
              )}
            >
              <span className="font-mono text-[11px] font-bold text-primary shrink-0">
                {lesson.part}
              </span>
              <span className="truncate text-[12.5px] font-medium text-foreground/85">
                {lesson.title}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
