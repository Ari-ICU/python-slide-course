import { ArrowRight, ChevronRight, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { COURSE_CHAPTERS, COURSE_STAGES } from "@/data/course-outline";
import type { SlideData } from "@/data/slides";

export function CourseWelcome({
  slide,
  onStartCourse,
  onJumpModule,
}: {
  slide: SlideData;
  onStartCourse?: () => void;
  onJumpModule?: (id: string) => void;
}) {
  return (
    <div className="space-y-8 sm:space-y-10">
      <div className="grid items-center gap-7 rounded-xl border bg-card p-5 sm:p-8 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="text-sm font-semibold text-primary">{slide.badge} · {COURSE_CHAPTERS.length} chapters</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">{slide.title}</h1>
          <p lang="km" className="mt-3 max-w-lg leading-relaxed text-muted-foreground">សរសេរកម្មវិធី Python ដំបូងរបស់អ្នក រួចរៀនប្រើ data structures និង functions ព្រមទាំងធ្វើការជាមួយ files និងដោះស្រាយ exceptions។</p>
          {onStartCourse && (
            <Button className="mt-5" size="lg" onClick={onStartCourse}>
              Start learning <ArrowRight />
            </Button>
          )}
        </div>
        <figure className="min-w-0 overflow-hidden rounded-xl border border-slate-700 bg-slate-950 text-slate-100 print:hidden">
          <figcaption className="flex items-center gap-2 border-b border-slate-800 px-4 py-3 font-mono text-xs text-slate-300">
            <Terminal aria-hidden="true" className="size-4 text-sky-400" />
            hello.py
          </figcaption>
          <pre className="overflow-x-auto px-4 py-5 text-xs leading-7 sm:text-sm">
            <code>{'language = '}<span className="text-emerald-300">{'"Python"'}</span>{'\n'}<span className="text-sky-300">print</span>{'(f"Hello, {language}!")'}</code>
          </pre>
          <div className="border-t border-slate-800 bg-slate-900 px-4 py-3 font-mono text-xs">
            <span className="mr-3 text-slate-400">Output</span>
            Hello, Python!
          </div>
        </figure>
      </div>
      <section aria-labelledby="course-outline">
        <h2 id="course-outline" className="mb-4 text-xl font-bold tracking-tight">Course outline</h2>
        <div className="grid gap-4 lg:grid-cols-3">
          {COURSE_STAGES.map((stage) => (
            <section key={stage.title} className="min-w-0">
              <h3 className="border-b px-2 pb-3 text-sm font-semibold">{stage.title}</h3>
              <ol className="divide-y divide-border/70 px-2">
                {stage.chapters.map((chapter) => {
                  const content = (
                    <>
                      <span className="min-w-5 shrink-0 pt-0.5 font-mono text-xs text-muted-foreground">
                        {chapter.number}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold">{chapter.title}</span>
                        <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">{chapter.summary}</span>
                      </span>
                      {onJumpModule && <ChevronRight aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted-foreground" />}
                    </>
                  );
                  const className = "flex w-full items-start gap-3 rounded-lg px-2 py-3 text-left";
                  return (
                    <li key={chapter.id}>
                      {onJumpModule ? (
                        <button type="button" className={`${className} cursor-pointer hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring`} onClick={() => onJumpModule(chapter.id)}>
                          {content}
                        </button>
                      ) : <div className={className}>{content}</div>}
                    </li>
                  );
                })}
              </ol>
            </section>
          ))}
        </div>
      </section>
    </div>
  );
}
