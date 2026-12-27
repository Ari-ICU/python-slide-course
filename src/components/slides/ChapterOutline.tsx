import { List, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { COURSE_CHAPTERS } from "@/data/course-outline";
import { cn } from "@/lib/utils";

export function ChapterOutline({
  chapter,
  currentIdx,
  onSelectSlide,
  onSearch,
}: {
  chapter: (typeof COURSE_CHAPTERS)[number];
  currentIdx: number;
  onSelectSlide: (index: number) => void;
  onSearch: () => void;
}) {
  return (
    <aside className="hidden min-w-0 lg:block">
      <nav aria-label="Chapter topics" className="sticky top-18 max-h-[calc(100dvh-9rem)] overflow-y-auto rounded-2xl border bg-card p-3">
        <div className="border-b px-2 pt-2 pb-3">
          <p className="flex items-center gap-2 text-xs font-semibold text-primary">
            <List aria-hidden="true" className="size-4" /> Chapter {chapter.number}
          </p>
          <h2 className="mt-2 text-base font-bold leading-snug">{chapter.title}</h2>
        </div>
        <ol className="space-y-1 py-2">
          {chapter.topics.map(({ slide, index, section, title }) => (
            <li key={slide.id}>
              <button
                type="button"
                aria-current={index === currentIdx ? "step" : undefined}
                className={cn(
                  "flex w-full cursor-pointer items-start gap-2 rounded-lg px-2 py-2 text-left text-sm leading-snug focus-visible:outline-2 focus-visible:outline-ring",
                  index === currentIdx ? "bg-primary/10 font-semibold text-primary" : "hover:bg-muted"
                )}
                onClick={() => onSelectSlide(index)}
              >
                {section !== "Overview" && <span className="min-w-9 pt-0.5 font-mono text-xs text-muted-foreground">{section}</span>}
                <span>{title}</span>
              </button>
            </li>
          ))}
        </ol>
        <Button variant="outline" size="sm" className="w-full justify-start" onClick={onSearch}>
          <Search /> Search all topics
        </Button>
      </nav>
    </aside>
  );
}
