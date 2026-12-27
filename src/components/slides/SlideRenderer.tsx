"use client";

import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import { CourseWelcome } from "@/components/slides/CourseWelcome";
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
import { EXAMPLE_GUIDANCE } from "@/data/example-guidance";
import { KHMER_LESSONS } from "@/data/course-khmer";
import { MULTI_WAY_EXAMPLES } from "@/data/multi-way-examples";
import type { SlideData } from "@/data/slides";
import { savePendingVideoTarget } from "@/lib/course-storage";
import { highlightPythonLine } from "@/lib/py-highlight";
import { getVideoMatchForSlide } from "@/lib/video-slide-sync";
import { cn } from "@/lib/utils";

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
  const khmer = KHMER_LESSONS[slide.id];
  const exampleGuide = EXAMPLE_GUIDANCE[slide.id];
  const practice = khmer?.practice ?? slide.practice;
  const practiceInKhmer = Boolean(khmer?.practice);
  const videoMatch = getVideoMatchForSlide(slide, slideNumber);

  if (slide.layout === "hero") {
    return (
      <CourseWelcome
        slide={slide}
        onStartCourse={isPrint || embeddedInVideoStudio ? undefined : onStartCourse}
        onJumpModule={isPrint || embeddedInVideoStudio ? undefined : onJumpModule}
      />
    );
  }

  const renderCodeExample = () => {
    const code = slide.codeBlock;
    if (!code) return null;
    return (
      <CodePlayground
        title={code.title}
        initialCode={code.code}
        guide={exampleGuide}
        presetInputs={code.presetInputs}
        alternativeExamples={MULTI_WAY_EXAMPLES[slide.id]}
        compact={slide.layout !== "split-code"}
      />
    );
  };

  return (
    <div className="@container/lesson flex min-w-0 flex-col gap-6">
      {/* Unified Slide Header */}
      <div className="space-y-3 border-b pb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-muted-foreground">{slide.badge}</span>
            <span className="text-xs text-muted-foreground">· {slide.notes.duration}</span>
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
              className="inline-flex max-w-full min-w-0 items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/[0.08] px-3 py-1 text-xs font-semibold text-blue-700 transition-colors hover:border-blue-500/60 hover:bg-blue-500/[0.15] dark:text-blue-300"
              title={`Watch Khmer Video Explanation — ${videoMatch.chapter.title} (${videoMatch.chapter.timeLabel})`}
            >
              <Play className="size-3 fill-current" />
              <span lang="km" className="min-w-0 break-words">វីដេអូខ្មែរ</span>
              <span className="shrink-0 font-mono text-xs font-normal text-muted-foreground">
                {videoMatch.chapter.timeLabel}
              </span>
            </Link>
          )}
        </div>
        <h2 className="font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-[2.1rem]">
          {slide.title}
        </h2>
        {!khmer && slide.lead && (
          <p className="max-w-3xl text-[15.5px] leading-relaxed text-foreground/85 sm:text-[17px]">
            <RichText text={slide.lead} />
          </p>
        )}
      </div>

      {khmer && slide.layout !== "module-intro" && slide.layout !== "install-guide" && (
        <section lang="km" className="max-w-prose">
          <h3 className="text-base font-semibold">ចំណុចសំខាន់ៗ</h3>
          <ul className="mt-2 list-disc space-y-2 ps-5 leading-relaxed text-foreground/90">
            {khmer.points.map((point) => <li key={point}><RichText text={point} /></li>)}
          </ul>
        </section>
      )}

      {/* Layout: module-intro */}
      {slide.layout === "module-intro" && slide.moduleIntro && (
        <ModuleIntroSlide
          intro={slide.moduleIntro}
          overviewPoints={khmer?.points}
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

      {slide.layout === "concept-flow" && (
        <div className="space-y-5">
          {slide.analogy && (
            <div className="border-s-2 ps-4">
              <h3 className="font-semibold">{slide.analogy.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground"><RichText text={slide.analogy.text} /></p>
            </div>
          )}
          {slide.bullets && (
            <dl className="grid gap-x-6 @min-[38rem]/lesson:grid-cols-3">
              {slide.bullets.map(({ title, desc }) => (
                <div key={title} className="border-t py-3">
                  <dt className="text-sm font-semibold">{title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-muted-foreground"><RichText text={desc} /></dd>
                </div>
              ))}
            </dl>
          )}
          {slide.flowSteps && (
            <ol className="grid gap-x-6 @min-[38rem]/lesson:grid-cols-3">
              {slide.flowSteps.map((step) => (
                <li key={step.step} className="flex gap-2.5 border-t py-3">
                  <span className="font-mono text-xs leading-6 text-muted-foreground">{step.step}</span>
                  <div>
                    <h3 className="text-sm font-semibold">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground"><RichText text={step.desc} /></p>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </div>
      )}

      {slide.layout === "split-code" && slide.points?.length ? (
        <div className="grid gap-6 @min-[48rem]/lesson:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] @min-[48rem]/lesson:items-start">
          <dl className="divide-y border-y">
            {slide.points.map((point) => (
              <div key={point.tag} className="space-y-1 py-3">
                <dt className="text-sm font-semibold">{point.title}</dt>
                <dd className="text-sm leading-relaxed text-muted-foreground"><RichText text={point.desc} /></dd>
              </div>
            ))}
          </dl>
          {slide.codeBlock && renderCodeExample()}
        </div>
      ) : null}

      {slide.layout === "step-tracer" && (
        <div className="space-y-5">
          {slide.rules && (
            <dl className="grid gap-x-6 @min-[37rem]/lesson:grid-cols-3">
              {slide.rules.map((rule) => (
                <div key={rule.label} className="border-t py-3">
                  <dt className="text-sm font-semibold">{rule.label}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-muted-foreground"><RichText text={rule.text} /></dd>
                </div>
              ))}
            </dl>
          )}
          {slide.tracer && (
            <div className="space-y-2">
              {exampleGuide && (
                <p lang="km" className="max-w-prose text-sm leading-relaxed text-muted-foreground">
                  <RichText text={exampleGuide} />
                </p>
              )}
              <StepTracer title={slide.tracer.title} code={slide.tracer.code} />
            </div>
          )}
        </div>
      )}

      {slide.layout === "type-cards" && (
        <div className={cn(
          "grid gap-x-7 gap-y-1 @min-[28rem]/lesson:grid-cols-2",
          slide.cards?.length === 6 && "@min-[53rem]/lesson:grid-cols-3"
        )}>
          {slide.cards?.map((card) => (
            <section key={card.pill} className="min-w-0 space-y-2.5 border-t py-4">
              <div className="flex flex-wrap items-center gap-2">
                {card.logo && (
                  <Image src={`${BASE_PATH}${card.logo}`} alt={card.logoAlt ?? ""} width={24} height={24} unoptimized className="object-contain" />
                )}
                <h3 className="text-base font-semibold">{card.title ?? card.pill}</h3>
                {card.title && <code className="font-mono text-xs text-muted-foreground">{card.pill}</code>}
              </div>
              <pre className="overflow-x-auto rounded-md bg-muted/65 px-3 py-2 font-mono text-xs leading-relaxed"><code>{card.example}</code></pre>
              <p lang={card.proseLanguage} className="text-sm leading-relaxed"><RichText text={card.desc} /></p>
              <p lang={card.proseLanguage} className="text-sm leading-relaxed text-muted-foreground"><RichText text={card.tip} /></p>
            </section>
          ))}
        </div>
      )}

      {slide.layout === "compare" && (
        <div className={cn(
          "grid gap-x-7 gap-y-1 @min-[30rem]/lesson:grid-cols-2",
          slide.columns?.length === 3 && "@min-[50rem]/lesson:grid-cols-3"
        )}>
          {slide.columns?.map((column) => (
            <section key={column.title} className="min-w-0 space-y-2.5 border-t py-4">
              <h3 className="text-base font-semibold">{column.title}</h3>
              <p className="text-xs font-medium text-muted-foreground">{column.rule}</p>
              <pre className="overflow-x-auto rounded-md bg-muted/65 px-3 py-2 font-mono text-xs leading-relaxed">
                <code>{column.example.split("\n").map((line, index) => (
                  <span key={index} className="block min-h-[1lh]">{highlightPythonLine(line)}</span>
                ))}</code>
              </pre>
              <p className="text-sm leading-relaxed text-muted-foreground"><RichText text={column.desc} /></p>
            </section>
          ))}
        </div>
      )}

      {slide.layout === "visual-collection" && slide.collectionVisual && (
        <CollectionVisual visual={slide.collectionVisual} />
      )}

      {slide.codeBlock &&
        (slide.layout === "concept-flow" ||
          slide.layout === "compare" ||
          slide.layout === "type-cards" ||
          slide.layout === "visual-collection" ||
          (slide.layout === "split-code" && !slide.points?.length)) &&
        renderCodeExample()}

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
      {practice && (
        <section lang={practiceInKhmer ? "km" : "en"} className="border-t pt-4">
          <h3 className="text-sm font-semibold">{practiceInKhmer ? "សំណួរត្រួតពិនិត្យ" : "Quick check"}</h3>
          <p className="mt-2 text-sm leading-relaxed">
            <RichText text={practice.prompt} />
          </p>
          {!isPrint && (
            <details className="mt-3 text-sm">
              <summary className="w-fit cursor-pointer rounded font-semibold text-primary focus-visible:outline-2 focus-visible:outline-ring">
                {practiceInKhmer ? "បង្ហាញចម្លើយ" : "Show answer"}
              </summary>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                <RichText text={practice.answer} />
              </p>
            </details>
          )}
        </section>
      )}
    </div>
  );
}
