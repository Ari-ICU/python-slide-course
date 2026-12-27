import { Check, ChevronDown, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { COURSE_STAGES } from "@/data/course-outline";

interface ChapterPickerProps {
  currentChapter?: { id: string; number: string; title: string };
  onSelectChapter: (id: string) => void;
  onSearch: () => void;
}

export function ChapterPicker({ currentChapter, onSelectChapter, onSearch }: ChapterPickerProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" size="sm" className="min-w-0 gap-2 px-2.5" />}
        aria-label={currentChapter ? `Choose chapter. Current chapter ${currentChapter.number}: ${currentChapter.title}` : "Choose chapter"}
      >
        {currentChapter && (
          <span className="shrink-0 font-mono text-xs text-muted-foreground">{currentChapter.number}</span>
        )}
        <span className="min-w-0 truncate">{currentChapter?.title ?? "Course chapters"}</span>
        <ChevronDown aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        sideOffset={8}
        className="w-80 max-w-[calc(100vw-1.5rem)] overscroll-contain rounded-xl p-1.5 shadow-lg"
      >
        {COURSE_STAGES.map((stage) => (
          <DropdownMenuGroup key={stage.title}>
            <DropdownMenuLabel className="px-2.5 pt-2.5 pb-1 text-xs font-semibold">
              {stage.title}
            </DropdownMenuLabel>
            {stage.chapters.map((chapter) => {
              const active = chapter.id === currentChapter?.id;
              return (
                <DropdownMenuItem
                  key={chapter.id}
                  aria-current={active ? "location" : undefined}
                  onClick={() => onSelectChapter(chapter.id)}
                  className="grid min-h-8 cursor-pointer grid-cols-[1.5rem_minmax(0,1fr)_1rem] items-center gap-2 px-2.5 py-1.5 text-sm leading-snug aria-[current=location]:bg-primary/8 aria-[current=location]:font-semibold"
                >
                  <span className="font-mono text-xs text-muted-foreground">{chapter.number}</span>
                  <span>{chapter.title}</span>
                  {active && <Check aria-hidden="true" className="size-4 text-primary" />}
                </DropdownMenuItem>
              );
            })}
          </DropdownMenuGroup>
        ))}
        <DropdownMenuSeparator className="mx-1 my-1.5" />
        <DropdownMenuItem onClick={onSearch} className="min-h-9 cursor-pointer gap-2.5 px-2.5 font-medium">
          <Search aria-hidden="true" className="size-4 text-muted-foreground" />
          Search all slides
          <kbd aria-hidden="true" className="ms-auto rounded border px-1.5 font-mono text-xs text-muted-foreground">O</kbd>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
