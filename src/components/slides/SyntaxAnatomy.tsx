"use client";

import { useState } from "react";
import { RichText } from "@/components/slides/RichText";
import type { SyntaxPart } from "@/data/slides";
import { cn } from "@/lib/utils";

interface SyntaxAnatomyProps {
  title?: string;
  parts: SyntaxPart[];
}

export function SyntaxAnatomy({ title = "Syntax breakdown", parts }: SyntaxAnatomyProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section className="space-y-3">
      <h3 className="text-base font-semibold">{title}</h3>
      <div role="group" aria-label={title} className="flex flex-wrap gap-1 rounded-md bg-muted/65 p-2 print:hidden">
        {parts.map((part, index) => (
          <button
            key={`${part.token}-${index}`}
            type="button"
            aria-pressed={activeIdx === index}
            aria-label={`${part.label}: ${part.token}`}
            onClick={() => setActiveIdx(index)}
            className={cn(
              "max-w-full cursor-pointer rounded px-2 py-1 text-left font-mono text-sm whitespace-pre-wrap [overflow-wrap:anywhere] focus-visible:outline-2 focus-visible:outline-ring",
              activeIdx === index ? "bg-primary/10 font-semibold text-primary" : "hover:bg-background"
            )}
          >
            {part.token}
          </button>
        ))}
      </div>
      <dl aria-live="polite" className="max-w-prose text-sm">
        {parts.map((part, index) => (
          <div key={`${part.label}-${index}`} className={cn("border-t py-2", activeIdx !== index && "hidden print:block")}>
            <dt className="font-semibold">{part.label}</dt>
            <dd className="mt-1 leading-relaxed text-muted-foreground"><RichText text={part.explain} /></dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
