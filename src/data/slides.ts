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
  summary: string;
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
  practice?: { prompt: string; answer: string };
  realCase?: { title: string; text: string };
  caseKey?: string;
  nextSlideTitle?: string;
  analogy?: { title: string; text: string };
  flowSteps?: Array<{ step: string; title: string; desc: string; tone: AccentTone }>;
  bullets?: Array<{ title: string; desc: string }>;
  points?: Array<{ tag: string; title: string; desc: string }>;
  rules?: Array<{ label: string; text: string }>;
  tracer?: { title: string; code: string };
  syntaxAnatomy?: { title?: string; parts: SyntaxPart[] };
  cards?: Array<{
    pill: string;
    title?: string;
    proseLanguage?: "km";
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
  { id: "ch01", number: "01", title: "Introduction to Python", color: "#2563EB", summary: "Set up Python and VS Code, then run your first script." },
  { id: "ch02", number: "02", title: "Variables & Data Types", color: "#0284C7", summary: "Store values, convert types, and read user input." },
  { id: "ch03", number: "03", title: "Operators & Expressions", color: "#4F46E5", summary: "Calculate values and combine comparisons." },
  { id: "ch04", number: "04", title: "Conditional Statements", color: "#7C3AED", summary: "Make decisions with if, elif, and else." },
  { id: "ch05", number: "05", title: "Loops & Iteration", color: "#D97706", summary: "Repeat work with for, while, and range()." },
  { id: "ch06", number: "06", title: "Python Data Structures", color: "#059669", summary: "Organize values with lists, tuples, sets, and dictionaries." },
  { id: "ch07", number: "07", title: "Functions", color: "#DC2626", summary: "Write reusable functions and return results." },
  { id: "ch08", number: "08", title: "Strings & Modules", color: "#0891B2", summary: "Format text, import modules, and install packages." },
  { id: "ch09", number: "09", title: "Files & Exceptions", color: "#EA580C", summary: "Read text and CSV files and handle errors." },
  { id: "ch10", number: "10", title: "Object-Oriented Programming", color: "#0D9488", summary: "Model related data and behavior with classes." },
  { id: "ch11", number: "11", title: "Python Libraries", color: "#6366F1", summary: "Explore tools for dates, web requests, data analysis, and charts." },
];

const WELCOME_SLIDE: SlideData = {
  id: "welcome",
  moduleId: "ch01",
  layout: "hero",
  badge: "Beginner course",
  title: "Python Programming",
  subtitle: "Write your first Python program, then learn to work with data, build reusable functions, and handle files and errors.",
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
