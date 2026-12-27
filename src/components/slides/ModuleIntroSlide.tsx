"use client";

import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { KhmerVideoPlayer } from "@/components/slides/KhmerVideoPlayer";
import { RichText } from "@/components/slides/RichText";
import { KHMER_MODULE_VIDEOS } from "@/data/khmer-videos";
import type { ModuleIntroConfig } from "@/data/slides";

interface ModuleIntroSlideProps {
  intro: ModuleIntroConfig;
  overviewPoints?: readonly string[];
  moduleId?: string;
  slideNumber?: number;
  hideVideo?: boolean;
  isPrint?: boolean;
  onStartModule?: () => void;
  onJumpLesson?: (offset: number) => void;
}

export function ModuleIntroSlide({
  intro,
  overviewPoints,
  moduleId,
  slideNumber,
  hideVideo = false,
  isPrint = false,
  onStartModule,
  onJumpLesson,
}: ModuleIntroSlideProps) {
  const khmerVideo = moduleId ? KHMER_MODULE_VIDEOS[moduleId] : undefined;

  return (
    <div className="space-y-7">
      <section>
        {overviewPoints?.length ? (
          <ul lang="km" className="max-w-prose list-disc space-y-1.5 ps-5 text-sm leading-relaxed text-foreground/90 marker:text-muted-foreground">
            {overviewPoints.map((point) => <li key={point}><RichText text={point} /></li>)}
          </ul>
        ) : (
          <div className="max-w-prose space-y-1 text-sm leading-relaxed text-muted-foreground">
            <p><RichText text={intro.goal} /></p>
            <p><RichText text={intro.whyItMatters} /></p>
          </div>
        )}
        {onStartModule && (
          <Button type="button" onClick={onStartModule} className="mt-4">
            Start chapter <ArrowRight />
          </Button>
        )}
      </section>

      <section>
        <h3 className="mb-3 text-lg font-bold tracking-tight">Key terms</h3>
        <dl className="grid gap-x-8 @min-[36rem]/lesson:grid-cols-2">
          {intro.definitions.map((definition) => (
            <div key={definition.term} className="min-w-0 border-t py-3.5">
              <dt className="font-semibold">{definition.term}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">
                <RichText text={definition.meaning} />
                {definition.exampleHint && (
                  <code className="mt-2 block whitespace-pre-wrap [overflow-wrap:anywhere] text-xs leading-relaxed text-foreground">
                    {definition.exampleHint}
                  </code>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <h3 className="mb-2 text-lg font-bold tracking-tight">Lessons</h3>
        <ol className="grid gap-x-8 @min-[36rem]/lesson:grid-cols-2">
          {intro.lessons.map((lesson, idx) => {
            const label = (
              <>
                <span className="shrink-0 font-mono text-xs text-muted-foreground">{lesson.part}</span>
                <span className="min-w-0">{lesson.title}</span>
              </>
            );
            return (
              <li key={lesson.part} className="min-w-0 border-t">
                {onJumpLesson ? (
                  <button type="button" className="flex w-full cursor-pointer items-baseline gap-3 rounded-sm px-1 py-2.5 text-left text-sm hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring" onClick={() => onJumpLesson(idx + 1)}>
                    {label}
                  </button>
                ) : (
                  <span className="flex items-baseline gap-3 px-1 py-2.5 text-sm">{label}</span>
                )}
              </li>
            );
          })}
        </ol>
      </section>

      {!isPrint && !hideVideo && khmerVideo && (
        <details className="border-t pt-3">
          <summary className="w-fit cursor-pointer rounded-sm py-1 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-ring">
            <Play aria-hidden="true" className="mx-1 inline size-3.5" /> Khmer video
          </summary>
          <div className="mt-3">
            <KhmerVideoPlayer video={khmerVideo} slideNumber={slideNumber} />
          </div>
        </details>
      )}
    </div>
  );
}
