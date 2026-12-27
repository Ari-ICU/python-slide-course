import { MODULES, SLIDES } from "@/data/slides";

const topics = SLIDES.flatMap((slide, index) => {
  if (slide.id === "welcome") return [];

  const section = slide.title.match(/^\d+\.\d+(?=\s)/)?.[0];

  return [{
    slide,
    index,
    section: section ?? "Overview",
    title: section ? slide.title.slice(section.length).trimStart() : "Chapter overview",
  }];
});

export const COURSE_CHAPTERS = MODULES.map((module) => ({
  ...module,
  topics: topics.filter(({ slide }) => slide.moduleId === module.id),
}));

export const COURSE_STAGES = [
  { title: "Python basics", chapters: COURSE_CHAPTERS.slice(0, 3) },
  { title: "Program logic and data", chapters: COURSE_CHAPTERS.slice(3, 7) },
  { title: "Working with real programs", chapters: COURSE_CHAPTERS.slice(7) },
];
