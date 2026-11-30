import {
  KHMER_MODULE_VIDEOS,
  type KhmerModuleVideo,
  type KhmerVideoChapter,
} from "@/data/khmer-videos";
import { SLIDES, type SlideData } from "@/data/slides";

export interface SlideVideoMatch {
  moduleId: string;
  video: KhmerModuleVideo;
  chapterIdx: number;
  chapter: KhmerVideoChapter;
  slideNumber: number;
  href: string;
  hasDirectVideo: boolean;
}

const MODULE_VIDEO_FALLBACK: Record<string, string> = {
  ch01: "intro",
  ch02: "basics",
  ch03: "logic",
  ch04: "logic",
  ch05: "loops",
  ch06: "collections",
  ch07: "functions",
  ch10: "oop",
};

export function getSlideNumberById(slideId: string): number {
  const idx = SLIDES.findIndex((s) => s.id === slideId);
  return idx === -1 ? 1 : idx + 1;
}

export function getVideoMatchForSlide(
  slide: SlideData,
  explicitSlideNumber?: number
): SlideVideoMatch {
  const directVideo =
    KHMER_MODULE_VIDEOS[slide.moduleId] ??
    (MODULE_VIDEO_FALLBACK[slide.moduleId]
      ? KHMER_MODULE_VIDEOS[MODULE_VIDEO_FALLBACK[slide.moduleId]]
      : undefined);
  const video =
    directVideo ??
    KHMER_MODULE_VIDEOS.ch01 ??
    Object.values(KHMER_MODULE_VIDEOS)[0];
  const slideNumber = explicitSlideNumber ?? getSlideNumberById(slide.id);

  let chapterIdx = video.chapters.findIndex(
    (ch) => ch.slideId === slide.id || ch.slideNumber === slideNumber
  );
  if (chapterIdx === -1) {
    chapterIdx = 0;
  }

  const chapter = video.chapters[chapterIdx] ?? video.chapters[0];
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
    hasDirectVideo: Boolean(directVideo),
  };
}

export function getPrimarySlideForChapter(
  moduleId: string,
  chapterIdx: number
): { slide: SlideData; slideNumber: number } {
  const video =
    KHMER_MODULE_VIDEOS[moduleId] ??
    KHMER_MODULE_VIDEOS.ch01 ??
    Object.values(KHMER_MODULE_VIDEOS)[0];
  const chapter = video.chapters[chapterIdx] ?? video.chapters[0];

  if (chapter?.slideId) {
    const byId = SLIDES.findIndex((s) => s.id === chapter.slideId);
    if (byId !== -1) {
      return { slide: SLIDES[byId], slideNumber: byId + 1 };
    }
  }

  if (
    chapter?.slideNumber &&
    chapter.slideNumber >= 1 &&
    chapter.slideNumber <= SLIDES.length
  ) {
    return {
      slide: SLIDES[chapter.slideNumber - 1],
      slideNumber: chapter.slideNumber,
    };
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
  return [getPrimarySlideForChapter(moduleId, chapterIdx)];
}
