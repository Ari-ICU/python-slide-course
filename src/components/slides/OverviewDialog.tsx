"use client";

import React, { useMemo, useState } from "react";
import { BookOpen, Search, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { KHMER_LESSONS } from "@/data/course-khmer";
import { COURSE_CHAPTERS } from "@/data/course-outline";
import { cn } from "@/lib/utils";

interface OverviewDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentIdx: number;
  onSelectSlide: (idx: number) => void;
}

export function OverviewDialog({
  open,
  onOpenChange,
  currentIdx,
  onSelectSlide,
}: OverviewDialogProps) {
  const [query, setQuery] = useState("");
  const [activeChapter, setActiveChapter] = useState<string>("all");

  const normalizedQuery = query.trim().toLowerCase().replace(/[០-៩]/g, (digit) => String(digit.charCodeAt(0) - 0x17e0));

  const groupedModules = useMemo(() => {
    return COURSE_CHAPTERS.filter((chapter) => activeChapter === "all" || chapter.id === activeChapter)
      .map((mod) => ({
        mod,
        slides: mod.topics.filter(({ slide, title }) =>
          `${title} ${slide.badge} ${mod.title} ${mod.number} ${KHMER_LESSONS[slide.id]?.points.join(" ") ?? ""}`.toLowerCase().includes(normalizedQuery)
        ),
      }))
      .filter((group) => group.slides.length > 0);
  }, [activeChapter, normalizedQuery]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex max-h-[min(86dvh,calc(100dvh-2rem))] flex-col gap-0 overflow-hidden p-0 sm:max-w-4xl">
        <DialogHeader className="shrink-0 border-b border-border/70 px-4 py-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pr-6">
            <div>
              <DialogTitle className="flex items-center gap-2 text-base font-bold">
                <BookOpen className="size-4 text-primary" />
                Course contents
                <span className="font-mono text-xs font-medium text-muted-foreground">
                  ({COURSE_CHAPTERS.length} chapters)
                </span>
              </DialogTitle>
              <DialogDescription className="mt-0.5 text-xs">
                <span lang="km">ស្វែងរកតាមពាក្យគន្លឹះ ដូចជា <span lang="en">lambda</span> ឬលេខមេរៀន ៦.៨។</span>
              </DialogDescription>
            </div>
          </div>

          {/* Search Bar & Chapter Filter Pills */}
          <div className="mt-3 flex flex-col gap-2.5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search topics"
                placeholder="Search topics"
                className="h-9 w-full rounded-lg border border-border/80 bg-muted/35 pl-8.5 pr-8 text-sm text-foreground placeholder:text-muted-foreground/75 focus:border-primary/60 focus:bg-background focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer"
                >
                  <X className="size-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                aria-pressed={activeChapter === "all"}
                onClick={() => setActiveChapter("all")}
                className={cn(
                  "rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer",
                  activeChapter === "all"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                All
              </button>
              {COURSE_CHAPTERS.map((mod) => {
                const selected = activeChapter === mod.id;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setActiveChapter(mod.id)}
                    aria-pressed={selected}
                    aria-label={`Chapter ${mod.number}, ${mod.title}`}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-xs font-semibold transition-colors cursor-pointer",
                      selected
                        ? "bg-foreground text-background"
                        : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    {mod.number}
                  </button>
                );
              })}
            </div>
          </div>
        </DialogHeader>

        <div
          role="region"
          aria-label="Lesson results"
          tabIndex={0}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4 [scrollbar-gutter:stable] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring sm:px-6"
        >
          <div className="space-y-6 pb-2">
            {groupedModules.length === 0 ? (
              <div className="py-12 text-center text-sm text-muted-foreground">
                No slides matched “{query}”. Try a chapter number or keyword.
              </div>
            ) : (
              groupedModules.map(({ mod, slides }) => (
                <div key={mod.id} className="space-y-2.5">
                  <div className="flex items-center gap-2 border-b border-border/50 pb-1.5">
                    <span className="font-mono text-xs font-bold text-muted-foreground">
                      CH {mod.number}
                    </span>
                    <span className="text-sm font-semibold text-foreground">
                      {mod.title}
                    </span>
                    <span className="ml-auto font-mono text-[11px] text-muted-foreground">
                      {slides.length} slides
                    </span>
                  </div>

                  <div className="grid gap-x-5 sm:grid-cols-2">
                    {slides.map(({ slide, index, section, title }) => {
                      const active = index === currentIdx;
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          aria-current={active ? "step" : undefined}
                          onClick={() => {
                            onSelectSlide(index);
                            onOpenChange(false);
                          }}
                          className={cn(
                            "grid min-w-0 cursor-pointer grid-cols-[4rem_minmax(0,1fr)] items-baseline gap-2 rounded-sm border-b px-2 py-2.5 text-left focus-visible:outline-2 focus-visible:outline-ring",
                            active
                              ? "bg-primary/5 text-primary"
                              : "hover:bg-muted"
                          )}
                        >
                          <span className="font-mono text-xs text-muted-foreground">{section}</span>
                          <span className="min-w-0 text-sm font-medium leading-snug">{title}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
