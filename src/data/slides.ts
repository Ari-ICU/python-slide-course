/**
 * Curriculum & Slide Deck Data for "Python Programming"
 * Structured 11-chapter interactive syllabus (1.1 through 11.6).
 */
import { CHAPTER_01_TO_03_SLIDES } from "@/data/chapters/ch01-03";
import { CHAPTER_04_TO_06_SLIDES } from "@/data/chapters/ch04-06";
import { CHAPTER_07_TO_09_SLIDES } from "@/data/chapters/ch07-09";
import { CHAPTER_10_TO_11_SLIDES } from "@/data/chapters/ch10-11";

export type AccentTone = "blue" | "amber" | "emerald" | "purple" | "red";

export type SlideLayout =
  | "hero"
  | "install-guide"
  | "ide-tour"
  | "module-intro"
  | "real-case"
  | "concept-flow"
  | "split-code"
  | "step-tracer"
  | "type-cards"
  | "compare"
  | "quiz"
  | "exercise"
  | "visual-collection";

export interface DefinitionItem {
  term: string;
  badge?: string;
  meaning: string;
  exampleHint?: string;
  tone: AccentTone;
}

export interface ModuleIntroConfig {
  goal: string;
  whyItMatters: string;
  definitions: DefinitionItem[];
  lessons: Array<{ part: string; title: string }>;
}

export interface ModuleInfo {
  id: string;
  number: string;
  title: string;
  color: string;
}

export interface TeacherNotes {
  duration: string;
  goal: string;
  say: string;
  ask: string;
  watchOut: string;
}

export interface CodeBlockConfig {
  title: string;
  code: string;
  presetInputs?: string[];
}

export interface SyntaxPart {
  token: string;
  label: string;
  explain: string;
  tone: AccentTone;
}

export interface QuizQuestion {
  caseKey?: string;
  realCase?: { title: string; text: string };
  prompt: string;
  code: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export type CollectionVisualConfig =
  | {
      kind: "list";
      varName: string;
      items: Array<{ value: string; pos: string; neg: string }>;
      caption: string;
    }
  | {
      kind: "dict";
      varName: string;
      pairs: Array<{ key: string; value: string; type: string }>;
      caption: string;
    };

export interface SlideData {
  id: string;
  moduleId: string;
  layout: SlideLayout;
  badge: string;
  title: string;
  subtitle?: string;
  lead?: string;
  realCase?: { title: string; text: string };
  caseKey?: string;
  nextSlideTitle?: string;
  highlights?: Array<{ icon: "play" | "layers" | "check"; label: string; detail: string }>;
  roadmap?: Array<{ num: string; moduleId?: string; title: string; desc: string }>;
  analogy?: { title: string; text: string };
  flowSteps?: Array<{ step: string; title: string; desc: string; tone: AccentTone }>;
  bullets?: Array<{ title: string; desc: string }>;
  points?: Array<{ tag: string; title: string; desc: string }>;
  rules?: Array<{ label: string; text: string }>;
  tracer?: { title: string; code: string };
  syntaxAnatomy?: { title?: string; parts: SyntaxPart[] };
  cards?: Array<{
    pill: string;
    accent: AccentTone;
    logo?: string;
    logoAlt?: string;
    example: string;
    desc: string;
    tip: string;
  }>;
  columns?: Array<{
    title: string;
    tone: AccentTone;
    rule: string;
    example: string;
    desc: string;
  }>;
  questions?: QuizQuestion[];
  task?: string;
  expectedOutput?: string;
  starterCode?: string;
  hint?: string;
  solutionCode?: string;
  collectionVisual?: CollectionVisualConfig;
  codeBlock?: CodeBlockConfig;
  moduleIntro?: ModuleIntroConfig;
  notes: TeacherNotes;
}

export const MODULES: ModuleInfo[] = [
  { id: "ch01", number: "01", title: "Introduction to Python", color: "#2563EB" },
  { id: "ch02", number: "02", title: "Variables & Data Types", color: "#0284C7" },
  { id: "ch03", number: "03", title: "Operators & Expressions", color: "#4F46E5" },
  { id: "ch04", number: "04", title: "Conditional Statements", color: "#7C3AED" },
  { id: "ch05", number: "05", title: "Loops & Iteration", color: "#D97706" },
  { id: "ch06", number: "06", title: "Python Data Structures", color: "#059669" },
  { id: "ch07", number: "07", title: "Functions", color: "#DC2626" },
  { id: "ch08", number: "08", title: "Strings & Modules", color: "#0891B2" },
  { id: "ch09", number: "09", title: "Files & Exceptions", color: "#EA580C" },
  { id: "ch10", number: "10", title: "Object-Oriented Programming", color: "#0D9488" },
  { id: "ch11", number: "11", title: "Python Libraries", color: "#6366F1" },
];

const WELCOME_SLIDE: SlideData = {
  id: "welcome",
  moduleId: "ch01",
  layout: "hero",
  badge: "Complete Syllabus · 11 Chapters",
  title: "Python Programming",
  subtitle:
    "A clean, structured interactive course covering everything from setup and fundamentals to OOP, file handling, and modern Python libraries.",
  highlights: [
    {
      icon: "play",
      label: "Live Interactive Runner",
      detail: "Edit & run Python right inside every lesson or Scratchpad",
    },
    {
      icon: "layers",
      label: "11 Structured Chapters",
      detail: "80 focused lessons mapped 1-to-1 from 1.1 through 11.6",
    },
    {
      icon: "check",
      label: "Step Tracer & Hands-on Labs",
      detail: "Trace variables line-by-line and verify practical exercises",
    },
  ],
  roadmap: [
    { num: "01", moduleId: "ch01", title: "Introduction to Python", desc: "1.1–1.7 · Setup, VS Code, syntax & comments" },
    { num: "02", moduleId: "ch02", title: "Variables & Data Types", desc: "2.1–2.7 · int, float, str, bool, casting & I/O" },
    { num: "03", moduleId: "ch03", title: "Operators & Expressions", desc: "3.1–3.5 · Arithmetic, assignment, comparison & logic" },
    { num: "04", moduleId: "ch04", title: "Conditional Statements", desc: "4.1–4.6 · if, if-else, elif & nested decisions" },
    { num: "05", moduleId: "ch05", title: "Loops & Iteration", desc: "5.1–5.8 · for, while, range(), break, continue & nested" },
    { num: "06", moduleId: "ch06", title: "Python Data Structures", desc: "6.1–6.9 · Lists, tuples, sets, dicts & comprehensions" },
    { num: "07", moduleId: "ch07", title: "Functions", desc: "7.1–7.9 · def, return, defaults, scope, lambda & recursion" },
    { num: "08", moduleId: "ch08", title: "Strings & Modules", desc: "8.1–8.7 · Slicing, methods, formatting, modules & pip" },
    { num: "09", moduleId: "ch09", title: "Files & Exceptions", desc: "9.1–9.8 · Text/CSV files, try/except/else/finally & raise" },
    { num: "10", moduleId: "ch10", title: "Object-Oriented Programming", desc: "10.1–10.8 · Classes, __init__, encapsulation, inheritance & polymorphism" },
    { num: "11", moduleId: "ch11", title: "Python Libraries", desc: "11.1–11.6 · pip, math, random, datetime, requests, numpy, pandas & matplotlib" },
  ],
  notes: {
    duration: "2 min",
    goal: "Welcome students and walk through the 11-chapter course roadmap.",
    say: "Click any chapter card on the roadmap or press Next to begin Chapter 1.",
    ask: "Which chapter are you most excited to reach?",
    watchOut: "Remind students they can press `O` anytime to search or jump to any section.",
  },
};

export const SLIDES: SlideData[] = [
  WELCOME_SLIDE,
  ...CHAPTER_01_TO_03_SLIDES,
  ...CHAPTER_04_TO_06_SLIDES,
  ...CHAPTER_07_TO_09_SLIDES,
  ...CHAPTER_10_TO_11_SLIDES,
];
