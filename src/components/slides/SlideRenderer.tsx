"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Film,
  Layers,
  Lightbulb,
  Play,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CodePlayground } from "@/components/slides/CodePlayground";
import { CollectionVisual } from "@/components/slides/CollectionVisual";
import { ExerciseLab } from "@/components/slides/ExerciseLab";
import { IdeVisualBreakdown } from "@/components/slides/IdeVisualBreakdown";
import { InstallPythonGuide } from "@/components/slides/InstallPythonGuide";
import { ModuleIntroSlide } from "@/components/slides/ModuleIntroSlide";
import { QuizBlock } from "@/components/slides/QuizBlock";
import { RealCaseSlide } from "@/components/slides/RealCaseSlide";
import { RichText } from "@/components/slides/RichText";
import { StepTracer } from "@/components/slides/StepTracer";
import { SyntaxAnatomy } from "@/components/slides/SyntaxAnatomy";
import { MULTI_WAY_EXAMPLES } from "@/data/multi-way-examples";
import { MODULES, type AccentTone, type SlideData } from "@/data/slides";
import { savePendingVideoTarget } from "@/lib/course-storage";
import { highlightPythonLine } from "@/lib/py-highlight";
import { getVideoMatchForSlide } from "@/lib/video-slide-sync";
import { cn } from "@/lib/utils";

const TONE_STYLES: Record<
  AccentTone,
  { border: string; bg: string; badge: string; text: string }
> = {
  blue: {
    border: "border-blue-500/35",
    bg: "bg-blue-500/[0.07]",
    badge: "bg-blue-600 text-white",
    text: "text-blue-700 dark:text-blue-300",
  },
  amber: {
    border: "border-amber-500/40",
    bg: "bg-amber-500/[0.09]",
    badge: "bg-amber-500 text-slate-950",
    text: "text-amber-800 dark:text-amber-300",
  },
  emerald: {
    border: "border-emerald-500/35",
    bg: "bg-emerald-500/[0.07]",
    badge: "bg-emerald-600 text-white",
    text: "text-emerald-700 dark:text-emerald-300",
  },
  purple: {
    border: "border-violet-500/35",
    bg: "bg-violet-500/[0.07]",
    badge: "bg-violet-600 text-white",
    text: "text-violet-700 dark:text-violet-300",
  },
  red: {
    border: "border-rose-500/35",
    bg: "bg-rose-500/[0.07]",
    badge: "bg-rose-600 text-white",
    text: "text-rose-700 dark:text-rose-300",
  },
};

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

interface SlideRendererProps {
  slide: SlideData;
  slideNumber?: number;
  embeddedInVideoStudio?: boolean;
  onStartCourse?: () => void;
  onJumpModule?: (moduleId: string) => void;
  onNextSlide?: () => void;
  onJumpOffset?: (offset: number) => void;
  isPrint?: boolean;
}

export function SlideRenderer({
  slide,
  slideNumber,
  embeddedInVideoStudio = false,
  onStartCourse,
  onJumpModule,
  onNextSlide,
  onJumpOffset,
  isPrint = false,
}: SlideRendererProps) {
  const videoMatch = getVideoMatchForSlide(slide, slideNumber);

  if (slide.layout === "hero") {
    return (
      <div className="flex flex-col gap-6 py-1">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-7">
            <Badge
              variant="secondary"
              className="gap-1.5 border border-primary/20 bg-primary/[0.08] px-3 py-1 text-xs font-semibold text-primary"
            >
              <Sparkles className="size-3.5" />
              {slide.badge}
            </Badge>

            <h1 className="font-heading text-3xl font-extrabold tracking-[-0.03em] text-foreground sm:text-5xl leading-[1.08]">
              {slide.title}
            </h1>

            <p className="max-w-xl text-[15.5px] leading-relaxed text-muted-foreground sm:text-[17px]">
              {slide.subtitle}
            </p>

            {!isPrint && !embeddedInVideoStudio && onStartCourse && (
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <Button
                  type="button"
                  size="lg"
                  onClick={onStartCourse}
                  className="bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 px-5"
                >
                  Start Chapter 01
                  <ArrowRight />
                </Button>
                <Link
                  href="/scratchpad/"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "px-4"
                  )}
                >
                  <Code2 />
                  Scratchpad
                </Link>
                <Link
                  href="/videos/#ch01"
                  onClick={() =>
                    savePendingVideoTarget({
                      moduleId: "ch01",
                      chapterIdx: 0,
                      seekSec: 0,
                      slideNumber: 1,
                      autoPlay: false,
                    })
                  }
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "lg" }),
                    "px-3.5 text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Film className="text-blue-600 dark:text-blue-400" />
                  Khmer Videos
                </Link>
              </div>
            )}
          </div>

          {/* 3 Clean Feature Highlights */}
          <div className="grid gap-2.5 lg:col-span-5">
            {slide.highlights?.map((item, idx) => {
              const Icon =
                item.icon === "play" ? Play : item.icon === "layers" ? Layers : CheckCircle2;
              return (
                <motion.div
                  key={item.label}
                  initial={isPrint ? false : { opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.22 }}
                >
                  <div className="flex items-center gap-3.5 rounded-xl border border-border/70 bg-muted/25 px-4 py-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="size-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-foreground">{item.label}</div>
                      <div className="text-[12.5px] leading-snug text-muted-foreground">
                        {item.detail}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* 11-Chapter Course Contents Roadmap */}
        <div className="space-y-3 border-t border-border/60 pt-5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <Code2 className="size-3.5 text-primary" />
              Course Contents — Click any chapter to begin
            </div>
            <span className="hidden sm:inline text-xs text-muted-foreground">
              Press <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-[10.5px]">O</kbd> to search all slides
            </span>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {slide.roadmap?.map((mod, idx) => {
              const modMeta = MODULES.find((m) => m.id === mod.moduleId || m.number === mod.num);
              const accentColor = modMeta?.color || "#2563EB";
              return (
                <motion.button
                  key={mod.num}
                  type="button"
                  initial={isPrint ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.025 * idx, duration: 0.2 }}
                  onClick={() => {
                    const targetId = mod.moduleId || modMeta?.id;
                    if (targetId && onJumpModule) onJumpModule(targetId);
                  }}
                  className="group flex items-start gap-3 rounded-xl border border-border/70 bg-card/80 p-3 text-left transition-all cursor-pointer hover:border-primary/45 hover:bg-muted/30"
                >
                  <span
                    className="mt-0.5 flex h-6 min-w-7 items-center justify-center rounded-md px-1.5 font-mono text-[11px] font-bold text-white shrink-0"
                    style={{ backgroundColor: accentColor }}
                  >
                    {mod.num}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-[14px] font-bold text-foreground group-hover:text-primary transition-colors">
                      {mod.title}
                    </div>
                    <div className="mt-0.5 line-clamp-1 text-[12px] text-muted-foreground">
                      {mod.desc}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Unified Slide Header */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="px-2.5 py-0.5 text-xs font-semibold">
              {slide.badge}
            </Badge>
            <span className="text-xs font-medium text-muted-foreground">~{slide.notes.duration}</span>
          </div>

          {!isPrint && !embeddedInVideoStudio && videoMatch.hasDirectVideo && slide.layout !== "module-intro" && (
            <Link
              href={videoMatch.href}
              onClick={() =>
                savePendingVideoTarget({
                  moduleId: videoMatch.moduleId,
                  chapterIdx: videoMatch.chapterIdx,
                  seekSec: videoMatch.chapter.start,
                  slideNumber: videoMatch.slideNumber,
                  autoPlay: true,
                })
              }
              className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/[0.08] px-3 py-1 text-xs font-semibold text-blue-700 transition-colors hover:border-blue-500/60 hover:bg-blue-500/[0.15] dark:text-blue-300"
              title={`Watch Khmer Video Explanation — ${videoMatch.chapter.title} (${videoMatch.chapter.timeLabel})`}
            >
              <Play className="size-3 fill-current" />
              <span>វីដេអូខ្មែរ៖ {videoMatch.chapter.title}</span>
              <span className="rounded bg-blue-600/15 px-1.5 py-0.2 font-mono text-[10.5px] font-bold">
                {videoMatch.chapter.timeLabel}
              </span>
            </Link>
          )}
        </div>
        <h2 className="font-heading text-2xl font-extrabold tracking-[-0.02em] text-balance text-foreground sm:text-[2.1rem] leading-[1.15]">
          {slide.title}
        </h2>
        {slide.lead && (
          <p className="max-w-3xl text-[15.5px] leading-relaxed text-foreground/85 sm:text-[17px]">
            <RichText text={slide.lead} />
          </p>
        )}
      </div>

      {/* Layout: module-intro */}
      {slide.layout === "module-intro" && slide.moduleIntro && (
        <ModuleIntroSlide
          intro={slide.moduleIntro}
          moduleId={slide.moduleId}
          slideNumber={videoMatch.slideNumber}
          hideVideo={embeddedInVideoStudio}
          isPrint={isPrint}
          onStartModule={!isPrint ? onNextSlide : undefined}
          onJumpLesson={!isPrint ? onJumpOffset : undefined}
        />
      )}

      {/* Layout: real-case */}
      {slide.layout === "real-case" && (
        <RealCaseSlide
          caseKey={slide.caseKey || slide.id}
          nextSlideTitle={slide.nextSlideTitle}
          onNextSlide={!isPrint ? onNextSlide : undefined}
        />
      )}

      {slide.syntaxAnatomy && (
        <SyntaxAnatomy
          title={slide.syntaxAnatomy.title}
          parts={slide.syntaxAnatomy.parts}
        />
      )}

      {/* Layout: install-guide */}
      {slide.layout === "install-guide" && (
        <InstallPythonGuide onNextSlide={!isPrint ? onNextSlide : undefined} />
      )}

      {/* Layout: ide-tour */}
      {slide.layout === "ide-tour" && <IdeVisualBreakdown />}

      {/* Layout: concept-flow */}
      {slide.layout === "concept-flow" && (
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="flex flex-col gap-3.5 lg:col-span-6">
            {slide.analogy && (
              <Card className="gap-1.5 border-amber-500/40 bg-amber-500/10 p-4">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-amber-800 dark:text-amber-300">
                  <Lightbulb className="size-4" />
                  {slide.analogy.title}
                </div>
                <p className="text-[14.5px] leading-relaxed text-foreground/90">
                  <RichText text={slide.analogy.text} />
                </p>
              </Card>
            )}

            <div className="grid gap-2.5">
              {slide.bullets?.map((b, i) => (
                <motion.div
                  key={b.title}
                  initial={isPrint ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <Card className="flex-row items-start gap-3 p-3.5">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                    <div>
                      <div className="text-[15px] font-bold text-foreground">{b.title}</div>
                      <div className="text-[13.5px] leading-relaxed text-foreground/80">
                        <RichText text={b.desc} />
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-6">
            {/* 3-Step Horizontal Flow Diagram */}
            <div className="grid gap-2.5 sm:grid-cols-3">
              {slide.flowSteps?.map((step, i) => {
                const st = TONE_STYLES[step.tone];
                return (
                  <Card
                    key={step.title}
                    className={cn("relative gap-1.5 p-3.5", st.border, st.bg)}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={cn(
                          "rounded-md px-2 py-0.5 font-mono text-xs font-bold",
                          st.badge
                        )}
                      >
                        {step.step}
                      </span>
                      {i < (slide.flowSteps?.length || 0) - 1 && (
                        <ArrowRight className="hidden size-3.5 text-muted-foreground sm:block" />
                      )}
                    </div>
                    <div className="mt-1 text-[15px] font-bold text-foreground">{step.title}</div>
                    <div className="text-[13px] leading-snug text-foreground/80">
                      <RichText text={step.desc} />
                    </div>
                  </Card>
                );
              })}
            </div>

            {slide.codeBlock && (
              <CodePlayground
                title={slide.codeBlock.title}
                initialCode={slide.codeBlock.code}
                presetInputs={slide.codeBlock.presetInputs}
                alternativeExamples={MULTI_WAY_EXAMPLES[slide.id]}
                compact
              />
            )}
          </div>
        </div>
      )}

      {/* Layout: split-code */}
      {slide.layout === "split-code" && (
        <div className="grid gap-5 lg:grid-cols-12 lg:items-start">
          <div className="flex flex-col gap-3 lg:col-span-5">
            {slide.points?.map((pt, i) => (
              <motion.div
                key={pt.tag}
                initial={isPrint ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i }}
              >
                <Card className="gap-1.5 p-4">
                  <Badge variant="secondary" className="w-fit font-mono text-xs font-semibold text-blue-700 dark:text-blue-300">
                    {pt.tag}
                  </Badge>
                  <div className="text-[15px] font-bold text-foreground">{pt.title}</div>
                  <p className="text-sm leading-relaxed text-foreground/80">
                    <RichText text={pt.desc} />
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>

          {slide.codeBlock && (
            <div className="lg:col-span-7">
              <CodePlayground
                title={slide.codeBlock.title}
                initialCode={slide.codeBlock.code}
                presetInputs={slide.codeBlock.presetInputs}
                alternativeExamples={MULTI_WAY_EXAMPLES[slide.id]}
              />
            </div>
          )}
        </div>
      )}

      {/* Layout: step-tracer */}
      {slide.layout === "step-tracer" && (
        <div className="flex flex-col gap-4">
          {slide.rules && (
            <div className="grid gap-2.5 sm:grid-cols-3">
              {slide.rules.map((r) => (
                <Card key={r.label} className="gap-1.5 p-3.5 bg-muted/35">
                  <div className="font-mono text-[13px] font-bold text-blue-700 dark:text-blue-300">
                    {r.label}
                  </div>
                  <div className="text-[13.5px] leading-relaxed text-foreground/80">
                    <RichText text={r.text} />
                  </div>
                </Card>
              ))}
            </div>
          )}
          {slide.tracer && <StepTracer title={slide.tracer.title} code={slide.tracer.code} />}
        </div>
      )}

      {/* Layout: type-cards */}
      {slide.layout === "type-cards" && (
        <div className="flex flex-col gap-4">
          <div
            className={cn(
              "grid gap-3",
              (slide.cards?.length || 0) === 6
                ? "sm:grid-cols-2 lg:grid-cols-3"
                : "sm:grid-cols-2 lg:grid-cols-4"
            )}
          >
            {slide.cards?.map((card, i) => {
              const st = TONE_STYLES[card.accent];
              return (
                <motion.div
                  key={card.pill}
                  initial={isPrint ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i }}
                >
                  <Card className={cn("h-full justify-between gap-2.5 p-4", st.border)}>
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2.5">
                        {card.logo && (
                          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border bg-background p-1.5 shadow-2xs">
                            <Image
                              src={`${BASE_PATH}${card.logo}`}
                              alt={card.logoAlt || card.pill}
                              width={28}
                              height={28}
                              unoptimized
                              className="object-contain"
                            />
                          </div>
                        )}
                        <span
                          className={cn(
                            "inline-block rounded-md px-2.5 py-1 font-mono text-xs font-bold",
                            st.badge
                          )}
                        >
                          {card.pill}
                        </span>
                      </div>
                      <div className="rounded-lg border bg-muted/45 px-3 py-2 font-mono text-[13px] font-semibold text-foreground whitespace-pre-wrap">
                        {card.example}
                      </div>
                      <p className="text-sm leading-relaxed text-foreground/80">
                        <RichText text={card.desc} />
                      </p>
                    </div>
                    <div className={cn("flex items-start gap-1.5 text-[12.5px] font-semibold", st.text)}>
                      <Lightbulb className="mt-0.5 size-3.5 shrink-0" />
                      <span>
                        <RichText text={card.tip} />
                      </span>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {slide.codeBlock && (
            <CodePlayground
              title={slide.codeBlock.title}
              initialCode={slide.codeBlock.code}
              presetInputs={slide.codeBlock.presetInputs}
              alternativeExamples={MULTI_WAY_EXAMPLES[slide.id]}
              compact
            />
          )}
        </div>
      )}

      {/* Layout: compare */}
      {slide.layout === "compare" && (
        <div className="flex flex-col gap-4">
          <div
            className={cn(
              "grid gap-3.5",
              (slide.columns?.length || 0) === 3 ? "md:grid-cols-3" : "md:grid-cols-2"
            )}
          >
            {slide.columns?.map((col, i) => {
              const st = TONE_STYLES[col.tone];
              return (
                <motion.div
                  key={col.title}
                  initial={isPrint ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <Card className={cn("h-full gap-2.5 p-4", st.border, st.bg)}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[15px] font-bold text-foreground">{col.title}</span>
                      <span
                        className={cn(
                          "shrink-0 whitespace-nowrap rounded px-2 py-0.5 font-mono text-[11px] font-bold",
                          st.badge
                        )}
                      >
                        {col.rule}
                      </span>
                    </div>
                    <pre className="overflow-x-auto rounded-lg border bg-background/95 px-3 py-2.5 font-mono text-[13px] leading-6">
                      {col.example.split("\n").map((line, lIdx) => (
                        <div key={lIdx}>{highlightPythonLine(line)}</div>
                      ))}
                    </pre>
                    <p className="text-sm leading-relaxed text-foreground/80">
                      <RichText text={col.desc} />
                    </p>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {slide.codeBlock && (
            <CodePlayground
              title={slide.codeBlock.title}
              initialCode={slide.codeBlock.code}
              presetInputs={slide.codeBlock.presetInputs}
              alternativeExamples={MULTI_WAY_EXAMPLES[slide.id]}
              compact
            />
          )}
        </div>
      )}

      {/* Layout: visual-collection */}
      {slide.layout === "visual-collection" && (
        <div className="flex flex-col gap-4">
          {slide.collectionVisual && <CollectionVisual visual={slide.collectionVisual} />}
          {slide.codeBlock && (
            <CodePlayground
              title={slide.codeBlock.title}
              initialCode={slide.codeBlock.code}
              presetInputs={slide.codeBlock.presetInputs}
              alternativeExamples={MULTI_WAY_EXAMPLES[slide.id]}
              compact
            />
          )}
        </div>
      )}

      {/* Layout: quiz */}
      {slide.layout === "quiz" && slide.questions && (
        <QuizBlock quizId={slide.id} questions={slide.questions} />
      )}

      {/* Layout: exercise */}
      {slide.layout === "exercise" &&
        slide.task &&
        slide.expectedOutput &&
        slide.starterCode &&
        slide.hint &&
        slide.solutionCode && (
          <ExerciseLab
            task={slide.task}
            expectedOutput={slide.expectedOutput}
            starterCode={slide.starterCode}
            hint={slide.hint}
            solutionCode={slide.solutionCode}
          />
        )}
    </div>
  );
}
