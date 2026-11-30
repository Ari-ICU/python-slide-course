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
import { ScrollArea } from "@/components/ui/scroll-area";
import { MODULES, SLIDES } from "@/data/slides";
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

  const normalizedQuery = query.trim().toLowerCase();

  const groupedModules = useMemo(() => {
    return MODULES.filter((m) => activeChapter === "all" || m.id === activeChapter)
      .map((mod) => {
        const slides = SLIDES.map((slide, idx) => ({ slide, idx })).filter(
          ({ slide }) => {
            if (slide.id === "welcome") return false;
            if (slide.moduleId !== mod.id) return false;
            if (!normalizedQuery) return true;
            return (
              slide.title.toLowerCase().includes(normalizedQuery) ||
              slide.badge.toLowerCase().includes(normalizedQuery) ||
              mod.title.toLowerCase().includes(normalizedQuery)
            );
          }
        );
        return { mod, slides };
      })
      .filter((group) => group.slides.length > 0);
  }, [activeChapter, normalizedQuery]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex max-h-[86vh] flex-col gap-0 overflow-hidden p-0 sm:max-w-4xl">
        <DialogHeader className="border-b border-border/70 px-6 py-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pr-6">
            <div>
              <DialogTitle className="flex items-center gap-2 text-base font-bold">
                <BookOpen className="size-4 text-primary" />
                Course Contents
                <span className="font-mono text-xs font-medium text-muted-foreground">
                  ({SLIDES.length} slides · 11 chapters)
                </span>
              </DialogTitle>
              <DialogDescription className="mt-0.5 text-xs">
                Search by topic or section number (e.g. 6.8, lambda, pandas) and click to jump.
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
                placeholder="Search lessons, topics, or section numbers..."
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
              {MODULES.map((mod) => {
                const selected = activeChapter === mod.id;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setActiveChapter(mod.id)}
                    title={`Chapter ${mod.number}: ${mod.title}`}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-xs font-semibold transition-colors cursor-pointer",
                      selected
                        ? "bg-foreground text-background"
                        : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <span
                      className="size-1.5 rounded-full"
                      style={{ backgroundColor: mod.color }}
                    />
                    {mod.number}
                  </button>
                );
              })}
            </div>
          </div>
        </DialogHeader>

        <ScrollArea className="max-h-[60vh] flex-1 px-6 py-4">
          <div className="space-y-6 pb-2">
            {groupedModules.length === 0 ? (
              <div className="py-12 text-center text-sm text-muted-foreground">
                No slides matched &ldquo;{query}&rdquo;. Try searching a chapter number or keyword.
              </div>
            ) : (
              groupedModules.map(({ mod, slides }) => (
                <div key={mod.id} className="space-y-2.5">
                  <div className="flex items-center gap-2 border-b border-border/50 pb-1.5">
                    <span
                      className="size-2 rounded-full"
                      style={{ backgroundColor: mod.color }}
                    />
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

                  <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {slides.map(({ slide, idx }) => {
                      const active = idx === currentIdx;
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          onClick={() => {
                            onSelectSlide(idx);
                            onOpenChange(false);
                          }}
                          className={cn(
                            "group flex flex-col justify-between rounded-xl border p-3 text-left transition-all cursor-pointer",
                            active
                              ? "border-primary bg-primary/[0.06] ring-1 ring-primary/30"
                              : "border-border/70 bg-card hover:border-primary/45 hover:bg-muted/35"
                          )}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[11px] font-semibold text-muted-foreground">
                              #{String(idx + 1).padStart(2, "0")}
                            </span>
                            <span className="text-[10.5px] text-muted-foreground">
                              {slide.notes.duration}
                            </span>
                          </div>
                          <div className="mt-1.5 text-[13.5px] font-semibold leading-snug text-foreground group-hover:text-primary transition-colors">
                            {slide.title}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
