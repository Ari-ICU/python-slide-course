"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Code2,
  Film,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Moon,
  MoreHorizontal,
  Printer,
  Sun,
  Terminal,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Progress } from "@/components/ui/progress";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ChapterPicker } from "@/components/slides/ChapterPicker";
import { ChapterOutline } from "@/components/slides/ChapterOutline";
import { OverviewDialog } from "@/components/slides/OverviewDialog";
import { SlideRenderer } from "@/components/slides/SlideRenderer";
import {
  readLastSlideNumber,
  readStoredTheme,
  saveLastSlideNumber,
  savePendingVideoTarget,
  saveThemePreference,
} from "@/lib/course-storage";
import { getVideoMatchForSlide } from "@/lib/video-slide-sync";
import { cn } from "@/lib/utils";
import { COURSE_CHAPTERS } from "@/data/course-outline";
import { SLIDES } from "@/data/slides";

export function SlideDeck() {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const hasRestoredRef = useRef(false);

  const slide = SLIDES[currentIdx] || SLIDES[0];
  const currentModule = COURSE_CHAPTERS.find((chapter) => chapter.id === slide.moduleId) ?? COURSE_CHAPTERS[0];
  const isWelcome = slide.id === "welcome";
  const currentVideoMatch = getVideoMatchForSlide(slide, currentIdx + 1);
  const progressPct = Math.round(((currentIdx + 1) / SLIDES.length) * 100);

  const goToSlide = useCallback((nextIdx: number) => {
    const clamped = Math.max(0, Math.min(SLIDES.length - 1, nextIdx));
    setCurrentIdx((prev) => {
      if (clamped === prev) return prev;
      setDirection(clamped > prev ? 1 : -1);
      return clamped;
    });
  }, []);

  const jumpToModule = useCallback(
    (moduleId: string) => {
      const firstTopic = COURSE_CHAPTERS.find((chapter) => chapter.id === moduleId)?.topics[0];
      if (firstTopic) goToSlide(firstTopic.index);
    },
    [goToSlide]
  );

  // Sync URL hash, remembered slide, and theme on initial load
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      hasRestoredRef.current = true;
      let targetIdx = 0;

      const match = window.location.hash.match(/^#slide-(\d+)$/);
      if (match) {
        const idx = parseInt(match[1], 10) - 1;
        if (idx >= 0 && idx < SLIDES.length) {
          targetIdx = idx;
        }
      } else {
        const savedSlide = readLastSlideNumber();
        if (savedSlide && savedSlide >= 1 && savedSlide <= SLIDES.length) {
          targetIdx = savedSlide - 1;
        }
      }

      if (targetIdx > 0) {
        setCurrentIdx(targetIdx);
      } else {
        saveLastSlideNumber(1);
        if (window.location.hash !== "#slide-1") {
          window.history.replaceState(null, "", "#slide-1");
        }
      }

      const storedTheme = readStoredTheme();
      const dark =
        storedTheme !== null
          ? storedTheme === "dark"
          : document.documentElement.classList.contains("dark");
      document.documentElement.classList.toggle("dark", dark);
      setIsDark(dark);
    });

    const onHashChange = () => {
      const m = window.location.hash.match(/^#slide-(\d+)$/);
      if (!m) return;
      const idx = parseInt(m[1], 10) - 1;
      if (idx >= 0 && idx < SLIDES.length) {
        goToSlide(idx);
      }
    };
    window.addEventListener("hashchange", onHashChange);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [goToSlide]);

  // Update URL hash and remembered slide when slide changes
  useEffect(() => {
    if (!hasRestoredRef.current) return;
    const slideNumber = currentIdx + 1;
    saveLastSlideNumber(slideNumber);
    const targetHash = `#slide-${slideNumber}`;
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, "", targetHash);
    }
  }, [currentIdx]);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      saveThemePreference(next);
      return next;
    });
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be blocked in embedded previews
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditing =
        target &&
        (target.tagName === "TEXTAREA" ||
          target.tagName === "INPUT" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if (e.key === " " && target?.closest('button, a[href], summary, [role="button"]')) return;
      if (target?.closest('[role="menu"], [role="dialog"]')) return;
      if (isEditing || e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") {
        if (overviewOpen) return;
        e.preventDefault();
        goToSlide(currentIdx + 1);
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        if (overviewOpen) return;
        e.preventDefault();
        goToSlide(currentIdx - 1);
      } else if (e.key === "o" || e.key === "O") {
        e.preventDefault();
        setOverviewOpen((o) => !o);
      } else if (e.key === "v" || e.key === "V") {
        e.preventDefault();
        savePendingVideoTarget({
          moduleId: currentVideoMatch.moduleId,
          chapterIdx: currentVideoMatch.chapterIdx,
          seekSec: currentVideoMatch.chapter.start,
          slideNumber: currentIdx + 1,
          autoPlay: false,
        });
        router.push(currentVideoMatch.href);
      } else if (e.key === "p" || e.key === "P") {
        e.preventDefault();
        saveLastSlideNumber(currentIdx + 1);
        router.push("/scratchpad/");
      } else if (e.key === "t" || e.key === "T") {
        e.preventDefault();
        toggleTheme();
      } else if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        toggleFullscreen();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    currentIdx,
    currentVideoMatch,
    goToSlide,
    overviewOpen,
    router,
    toggleTheme,
    toggleFullscreen,
  ]);

  return (
    <>
      <div className="no-print flex min-h-screen flex-col bg-background text-foreground">
        {/* Clean, Minimal Top Navigation Bar */}
        <header className="sticky top-0 z-30 border-b bg-background">
          <div className="mx-auto flex h-13 max-w-7xl items-center justify-between gap-1 px-2 sm:gap-4 sm:px-4">
            {/* Left: Brand + Single Module Switcher */}
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={() => goToSlide(0)}
                className="flex items-center gap-2 rounded-lg px-1.5 py-1 hover:bg-muted/80 transition-colors cursor-pointer"
                aria-label="Python course home"
              >
                <div className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-xs">
                  <Terminal className="size-3.5" />
                </div>
                <span className="font-semibold tracking-tight text-sm hidden sm:inline">
                  Python Course
                </span>
              </button>

              <span className="text-muted-foreground/40 text-sm select-none hidden sm:inline">/</span>

              <ChapterPicker
                currentChapter={isWelcome ? undefined : currentModule}
                onSelectChapter={jumpToModule}
                onSearch={() => setOverviewOpen(true)}
              />
            </div>

            {/* Right: Quiet Action Controls */}
            <div className="flex shrink-0 items-center gap-1">
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Link
                      aria-label="Khmer videos"
                      href={currentVideoMatch.href}
                      onClick={() =>
                        savePendingVideoTarget({
                          moduleId: currentVideoMatch.moduleId,
                          chapterIdx: currentVideoMatch.chapterIdx,
                          seekSec: currentVideoMatch.chapter.start,
                          slideNumber: currentIdx + 1,
                          autoPlay: false,
                        })
                      }
                      className={cn(
                        buttonVariants({ variant: "ghost", size: "sm" })
                      )}
                    />
                  }
                >
                  <Film className="text-blue-600 dark:text-blue-400" />
                  <span className="hidden md:inline">Khmer videos</span>
                </TooltipTrigger>
                <TooltipContent>
                  Watch Khmer Video — {currentVideoMatch.chapter.title} (V)
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger
                  render={
                    <Link
                      aria-label="Python scratchpad"
                      href="/scratchpad/"
                      onClick={() => saveLastSlideNumber(currentIdx + 1)}
                      className={cn(
                        buttonVariants({ variant: "ghost", size: "sm" })
                      )}
                    />
                  }
                >
                  <Code2 />
                  <span className="hidden md:inline">Scratchpad</span>
                </TooltipTrigger>
                <TooltipContent>Open Live Python Scratchpad (P)</TooltipContent>
              </Tooltip>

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

              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      aria-label="More presentation tools"
                    />
                  }
                >
                  <MoreHorizontal />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem
                    onClick={() => setOverviewOpen(true)}
                    className="cursor-pointer"
                  >
                    <LayoutGrid />
                    Slides Overview (O)
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => window.print()}
                    className="cursor-pointer"
                  >
                    <Printer />
                    Print / Export PDF
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={toggleFullscreen}
                    className="cursor-pointer"
                  >
                    {isFullscreen ? <Minimize2 /> : <Maximize2 />}
                    {isFullscreen ? "Exit Fullscreen" : "Fullscreen (F)"}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          <Progress
            value={progressPct}
            className="rounded-none [&_[data-slot=progress-track]]:h-[2px] [&_[data-slot=progress-track]]:rounded-none [&_[data-slot=progress-indicator]]:bg-primary"
          />
        </header>

        {/* Main Slide Stage */}
        <main
          className="flex-1 px-3 py-4 sm:px-6 sm:py-6"
          onTouchStart={(e) => {
            touchStartX.current = e.changedTouches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(dx) > 55) {
              if (dx < 0) goToSlide(currentIdx + 1);
              else goToSlide(currentIdx - 1);
            }
          }}
        >
          <div className={cn("mx-auto max-w-7xl items-start gap-5", !isWelcome && "lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] xl:grid-cols-[17rem_minmax(0,1fr)]")}>
            {!isWelcome && (
              <ChapterOutline
                chapter={currentModule}
                currentIdx={currentIdx}
                onSelectSlide={goToSlide}
                onSearch={() => setOverviewOpen(true)}
              />
            )}
            <article className={cn(
              "min-w-0",
              !isWelcome && "rounded-xl border bg-card p-4 sm:p-7 lg:p-8"
            )}>
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={slide.id}
                  custom={direction}
                  initial={{ opacity: 0, x: reduceMotion ? 0 : direction * 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: reduceMotion ? 0 : direction * -16 }}
                  transition={{ duration: reduceMotion ? 0 : 0.18, ease: "easeOut" }}
                >
                  <SlideRenderer
                    slide={slide}
                    slideNumber={currentIdx + 1}
                    onStartCourse={() => goToSlide(1)}
                    onJumpModule={jumpToModule}
                    onNextSlide={() => goToSlide(currentIdx + 1)}
                    onJumpOffset={(offset) => goToSlide(currentIdx + offset)}
                  />
                </motion.div>
              </AnimatePresence>
            </article>
          </div>
        </main>

        {/* Bottom Presentation Footer */}
        <footer className="sticky bottom-0 z-20 border-t bg-background">
          <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => goToSlide(currentIdx - 1)}
              disabled={currentIdx === 0}
            >
              <ChevronLeft />
              <span>Previous</span>
            </Button>

            {/* Clean Slide Counter */}
            <button
              type="button"
              onClick={() => setOverviewOpen(true)}
              title="Open Course Contents & Search (O)"
              className="inline-flex cursor-pointer items-center gap-2 rounded-md px-3 py-1.5 font-mono text-xs tabular-nums text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
            >
              <LayoutGrid aria-hidden="true" className="size-3.5" />
              <span>
                {String(currentIdx + 1).padStart(2, "0")} / {SLIDES.length}
              </span>
              {slide.id !== "welcome" && (
                <span className="hidden sm:inline font-sans text-[11.5px] font-medium text-muted-foreground">
                  · Ch {currentModule.number}
                </span>
              )}
            </button>

            <div className="flex items-center gap-3">
              <span className="hidden lg:inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-[10px]">← →</kbd>
                Slide
              </span>
              <Button
                type="button"
                size="sm"
                onClick={() => goToSlide(currentIdx + 1)}
                disabled={currentIdx === SLIDES.length - 1}
                className="bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
              >
                Next
                <ChevronRight />
              </Button>
            </div>
          </div>
        </footer>

        {/* Drawers & Dialogs */}
        <OverviewDialog
          open={overviewOpen}
          onOpenChange={setOverviewOpen}
          currentIdx={currentIdx}
          onSelectSlide={goToSlide}
        />
      </div>

      {/* Print / Export PDF View (hidden on screen, 1 slide per page when printing) */}
      <div className="hidden print-only-deck space-y-6 bg-white text-slate-900 p-4">
        {SLIDES.map((s, idx) => (
          <section
            key={s.id}
            className="print-slide-page rounded-xl border border-slate-200 p-6"
          >
            <div className="mb-3 flex items-center justify-between border-b border-slate-200 pb-2 text-xs text-slate-500">
              <span>Python Programming — Short Course</span>
              <span className="font-mono">
                Slide {idx + 1} / {SLIDES.length}
              </span>
            </div>
            <SlideRenderer slide={s} isPrint />
          </section>
        ))}
      </div>
    </>
  );
}
