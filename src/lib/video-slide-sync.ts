import {
  KHMER_MODULE_VIDEOS,
  type KhmerModuleVideo,
  type KhmerVideoChapter,
} from "@/data/khmer-videos";
import { SLIDES, type SlideData } from "@/data/slides";

/**
 * Explicit mapping from base slide ID (without `-case` suffix) to the exact
 * 0-based chapter index in `KHMER_MODULE_VIDEOS[slide.moduleId].chapters`.
 */
const SLIDE_TO_CHAPTER_INDEX: Record<string, number> = {
  // Module 00: intro
  welcome: 0,
  "install-python": 1,
  "why-python": 3,
  "what-is-ide": 4,
  "choose-ide": 4,

  // Module 01: basics
  "module-01-intro": 0,
  "first-program": 1,
  "variables-boxes": 2,
  "data-types": 3,
  "input-and-conversion": 4,
  "f-strings": 4,
  "exercise-1-profile": 4,

  // Module 02: logic
  "module-02-intro": 0,
  "math-operators": 1,
  "comparison-operators": 2,
  "logical-operators": 3,
  "if-elif-else": 4,
  "exercise-2-ticket": 4,
  "quiz-1": 4,

  // Module 03: loops
  "module-03-intro": 0,
  "why-loops": 0,
  "for-loops-tracer": 1,
  "while-loops-tracer": 3,
  "break-vs-continue": 4,
  "practice-lab-1": 4,

  // Module 04: collections
  "module-04-intro": 0,
  "lists-basics": 1,
  "lists-methods-slicing": 2,
  "lists-looping-tracer": 4,
  "dictionaries-basics": 3,
  "dictionaries-looping": 4,
  "exercise-3-menu": 4,
  "quiz-2": 4,

  // Module 05: functions
  "module-05-intro": 0,
  "functions-intro": 1,
  "return-vs-print": 2,
  "defaults-scope": 3,
  "error-handling": 4,
  "practice-lab-2": 4,

  // Module 06: oop
  "module-06-intro": 0,
  "oop-classes-objects": 1,
  "oop-init-self": 2,
  "oop-methods-str": 3,
  "oop-inheritance": 4,
  "exercise-4-book": 4,
  "quiz-3-oop": 4,
};

/**
 * Primary slide ID to display when a video reaches `(moduleId, chapterIdx)`.
 * Prefers the interactive concept/tracer/code slide over a `-case` intro card.
 */
const CHAPTER_TO_PRIMARY_SLIDE_ID: Record<string, string[]> = {
  intro: [
    "welcome",
    "install-python",
    "install-python",
    "why-python",
    "what-is-ide",
  ],
  basics: [
    "module-01-intro",
    "first-program",
    "variables-boxes",
    "data-types",
    "input-and-conversion",
  ],
  logic: [
    "module-02-intro",
    "math-operators",
    "comparison-operators",
    "logical-operators",
    "if-elif-else",
  ],
  loops: [
    "why-loops",
    "for-loops-tracer",
    "for-loops-tracer",
    "while-loops-tracer",
    "break-vs-continue",
  ],
  collections: [
    "module-04-intro",
    "lists-basics",
    "lists-methods-slicing",
    "dictionaries-basics",
    "dictionaries-looping",
  ],
  functions: [
    "module-05-intro",
    "functions-intro",
    "return-vs-print",
    "defaults-scope",
    "error-handling",
  ],
  oop: [
    "module-06-intro",
    "oop-classes-objects",
    "oop-init-self",
    "oop-methods-str",
    "oop-inheritance",
  ],
};

export interface SlideVideoMatch {
  moduleId: string;
  video: KhmerModuleVideo;
  chapterIdx: number;
  chapter: KhmerVideoChapter;
  slideNumber: number;
  href: string;
}

export function getSlideNumberById(slideId: string): number {
  const idx = SLIDES.findIndex((s) => s.id === slideId);
  return idx === -1 ? 1 : idx + 1;
}

export function getVideoMatchForSlide(
  slide: SlideData,
  explicitSlideNumber?: number
): SlideVideoMatch {
  const video =
    KHMER_MODULE_VIDEOS[slide.moduleId] ?? KHMER_MODULE_VIDEOS.intro;
  const baseId = slide.caseKey ?? slide.id.replace(/-case$/, "");
  const rawIdx = SLIDE_TO_CHAPTER_INDEX[slide.id] ?? SLIDE_TO_CHAPTER_INDEX[baseId] ?? 0;
  const chapterIdx = Math.max(0, Math.min(video.chapters.length - 1, rawIdx));
  const chapter = video.chapters[chapterIdx] ?? video.chapters[0];
  const slideNumber = explicitSlideNumber ?? getSlideNumberById(slide.id);
  const startSec = Math.floor(chapter.start);
  const href =
    startSec > 0
      ? `/videos/#${video.moduleId}@${startSec}`
      : `/videos/#${video.moduleId}`;

  return {
    moduleId: video.moduleId,
    video,
    chapterIdx,
    chapter,
    slideNumber,
    href,
  };
}

export function getPrimarySlideForChapter(
  moduleId: string,
  chapterIdx: number
): { slide: SlideData; slideNumber: number } {
  const mappedIds = CHAPTER_TO_PRIMARY_SLIDE_ID[moduleId];
  const targetId = mappedIds?.[chapterIdx] ?? mappedIds?.[0];
  if (targetId) {
    const idx = SLIDES.findIndex((s) => s.id === targetId);
    if (idx !== -1) {
      return { slide: SLIDES[idx], slideNumber: idx + 1 };
    }
  }

  const fallbackIdx = SLIDES.findIndex((s) => s.moduleId === moduleId);
  if (fallbackIdx !== -1) {
    return { slide: SLIDES[fallbackIdx], slideNumber: fallbackIdx + 1 };
  }

  return { slide: SLIDES[0], slideNumber: 1 };
}

export function getSlidesForChapter(
  moduleId: string,
  chapterIdx: number
): Array<{ slide: SlideData; slideNumber: number }> {
  const results: Array<{ slide: SlideData; slideNumber: number }> = [];
  SLIDES.forEach((s, idx) => {
    if (s.moduleId !== moduleId) return;
    const match = getVideoMatchForSlide(s, idx + 1);
    if (match.chapterIdx === chapterIdx) {
      results.push({ slide: s, slideNumber: idx + 1 });
    }
  });
  return results;
}
