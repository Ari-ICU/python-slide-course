import fs from "node:fs";
import path from "node:path";
import { CHAPTER_01_TO_03_SLIDES } from "../src/data/chapters/ch01-03.ts";
import { CHAPTER_04_TO_06_SLIDES } from "../src/data/chapters/ch04-06.ts";
import { CHAPTER_07_TO_09_SLIDES } from "../src/data/chapters/ch07-09.ts";
import { CHAPTER_10_TO_11_SLIDES } from "../src/data/chapters/ch10-11.ts";

const MODULES = [
  { id: "ch01", number: "01", title: "Introduction to Python", titleKh: "ជំពូកទី ០១៖ សេចក្ដីផ្ដើមអំពី Python", color: "#2563EB" },
  { id: "ch02", number: "02", title: "Variables & Data Types", titleKh: "ជំពូកទី ០២៖ អថេរ និងប្រភេទទិន្នន័យ", color: "#0284C7" },
  { id: "ch03", number: "03", title: "Operators & Expressions", titleKh: "ជំពូកទី ០៣៖ ប្រមាណវិធី និងកន្សោម", color: "#4F46E5" },
  { id: "ch04", number: "04", title: "Conditional Statements", titleKh: "ជំពូកទី ០៤៖ លក្ខខណ្ឌ if / elif / else", color: "#7C3AED" },
  { id: "ch05", number: "05", title: "Loops & Iteration", titleKh: "ជំពូកទី ០៥៖ រង្វិលជុំ for និង while", color: "#D97706" },
  { id: "ch06", number: "06", title: "Python Data Structures", titleKh: "ជំពូកទី ០៦៖ រចនាសម្ព័ន្ធទិន្នន័យ Python", color: "#059669" },
  { id: "ch07", number: "07", title: "Functions", titleKh: "ជំពូកទី ០៧៖ អនុគមន៍ (Functions)", color: "#DC2626" },
  { id: "ch08", number: "08", title: "Strings & Modules", titleKh: "ជំពូកទី ០៨៖ ការដំណើរការអក្សរ និង Modules", color: "#0891B2" },
  { id: "ch09", number: "09", title: "Files & Exceptions", titleKh: "ជំពូកទី ០៩៖ ការគ្រប់គ្រងឯកសារ និងកំហុស", color: "#EA580C" },
  { id: "ch10", number: "10", title: "Object-Oriented Programming", titleKh: "ជំពូកទី ១០៖ ការសរសេរកម្មវិធីបែប OOP", color: "#0D9488" },
  { id: "ch11", number: "11", title: "Python Libraries", titleKh: "ជំពូកទី ១១៖ បណ្ណាល័យ Python ពេញនិយម", color: "#6366F1" },
];

const WELCOME_SLIDE = {
  id: "welcome",
  moduleId: "ch01",
  layout: "hero",
  badge: "Complete Syllabus · 11 Chapters",
  title: "Python Programming",
  lead: "Complete 11-chapter interactive Python Programming course from setup and fundamentals to OOP and Python libraries.",
  notes: {
    duration: "2 min",
    goal: "Welcome students and walk through the 11-chapter course roadmap.",
    say: "Welcome to Python Programming. This course covers 11 structured chapters with 92 interactive slides and live code.",
    watchOut: "Press O anytime to search or jump to any section.",
  },
};

const ALL_SLIDES = [
  WELCOME_SLIDE,
  ...CHAPTER_01_TO_03_SLIDES,
  ...CHAPTER_04_TO_06_SLIDES,
  ...CHAPTER_07_TO_09_SLIDES,
  ...CHAPTER_10_TO_11_SLIDES,
];

const manifest = {
  totalSlides: ALL_SLIDES.length,
  modules: MODULES.map((mod) => {
    const slides = ALL_SLIDES.map((s, idx) => ({ slide: s, slideNumber: idx + 1 }))
      .filter(({ slide }) => slide.moduleId === mod.id)
      .map(({ slide, slideNumber }) => {
        const code =
          slide.codeBlock?.code ||
          slide.tracer?.code ||
          slide.solutionCode ||
          slide.columns?.[0]?.example ||
          slide.cards?.[0]?.example ||
          "";
        const codeTitle =
          slide.codeBlock?.title ||
          slide.tracer?.title ||
          `${slide.id}.py`;

        const keyPoints = [];
        if (slide.points) {
          for (const p of slide.points.slice(0, 3)) {
            keyPoints.push(`${p.title}: ${p.desc}`);
          }
        } else if (slide.bullets) {
          for (const b of slide.bullets.slice(0, 3)) {
            keyPoints.push(`${b.title}: ${b.desc}`);
          }
        } else if (slide.cards) {
          for (const c of slide.cards.slice(0, 3)) {
            keyPoints.push(`${c.pill} — ${c.desc}`);
          }
        } else if (slide.columns) {
          for (const c of slide.columns.slice(0, 3)) {
            keyPoints.push(`${c.title} (${c.rule}): ${c.desc}`);
          }
        } else if (slide.rules) {
          for (const r of slide.rules.slice(0, 3)) {
            keyPoints.push(`${r.label}: ${r.text}`);
          }
        } else if (slide.moduleIntro) {
          keyPoints.push(`Goal: ${slide.moduleIntro.goal}`);
          keyPoints.push(`Why it matters: ${slide.moduleIntro.whyItMatters}`);
          keyPoints.push(
            `Lessons: ${slide.moduleIntro.lessons.map((l) => `${l.part} ${l.title}`).join(", ")}`
          );
        } else if (slide.task) {
          keyPoints.push(`Task: ${slide.task}`);
          if (slide.hint) keyPoints.push(`Hint: ${slide.hint}`);
        } else if (slide.lead) {
          keyPoints.push(slide.lead);
        }

        return {
          slideNumber,
          id: slide.id,
          moduleId: slide.moduleId,
          layout: slide.layout,
          badge: slide.badge,
          title: slide.title,
          lead: slide.lead || slide.subtitle || "",
          keyPoints,
          code,
          codeTitle,
          expectedOutput: slide.expectedOutput || "",
          tip: slide.notes?.watchOut || slide.notes?.goal || "",
          say: slide.notes?.say || "",
        };
      });

    return {
      ...mod,
      slideCount: slides.length,
      firstSlide: slides[0]?.slideNumber ?? 1,
      lastSlide: slides[slides.length - 1]?.slideNumber ?? 1,
      slides,
    };
  }),
};

const outDir = path.resolve(".video-cache");
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, "slides-manifest.json");
fs.writeFileSync(outPath, JSON.stringify(manifest, null, 2), "utf8");
console.log(
  `Exported ${manifest.modules.length} modules and ${manifest.totalSlides} slides -> ${outPath}`
);
