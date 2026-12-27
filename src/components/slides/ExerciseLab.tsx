"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Lightbulb,
  RotateCcw,
  Target,
  Wand2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CodePlayground } from "@/components/slides/CodePlayground";
import { RichText } from "@/components/slides/RichText";
import { highlightPythonLine } from "@/lib/py-highlight";
import type { PyRunResult } from "@/lib/py-runner";

interface ExerciseLabProps {
  task: string;
  expectedOutput: string;
  starterCode: string;
  hint: string;
  solutionCode: string;
}

export function ExerciseLab({
  task,
  expectedOutput,
  starterCode,
  hint,
  solutionCode,
}: ExerciseLabProps) {
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [usingSolution, setUsingSolution] = useState(false);
  const [editorVersion, setEditorVersion] = useState(0);
  const [lastResult, setLastResult] = useState<PyRunResult | null>(null);

  const normalize = (text: string) => text.replace(/\r\n/g, "\n").trim();
  const isMatched = Boolean(
    lastResult?.ok && normalize(lastResult.output) === normalize(expectedOutput)
  );

  const handleLoadSolution = () => {
    setUsingSolution(true);
    setEditorVersion((v) => v + 1);
    setLastResult(null);
  };

  const handleBackToStarter = () => {
    setUsingSolution(false);
    setEditorVersion((v) => v + 1);
    setLastResult(null);
  };

  return (
    <div className="grid gap-6 @min-[48rem]/lesson:grid-cols-12 @min-[48rem]/lesson:items-start">
      {/* Left: Lightweight Task Guide, Expected Output, Hint & Solution */}
      <div className="flex flex-col gap-4 min-w-0 @min-[48rem]/lesson:col-span-5">
        <section lang="km" className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Target className="size-4 text-primary" />
              លំហាត់អនុវត្ត
            </div>
            {isMatched && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="size-3.5" />
                ត្រឹមត្រូវ!
              </span>
            )}
          </div>

          <p className="text-[14.5px] leading-relaxed text-foreground/85">
            <RichText text={task} />
          </p>

          <div className="space-y-1.5">
            <div className="text-xs font-medium text-muted-foreground">
              លទ្ធផលរំពឹងទុក
            </div>
            <pre className="overflow-x-auto rounded-lg border bg-muted/45 px-3.5 py-2.5 font-mono text-[13px] leading-5 text-foreground">
              {expectedOutput}
            </pre>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-8 border border-border/70 bg-background/60 px-3 text-xs"
              aria-expanded={showHint}
              onClick={() => setShowHint((h) => !h)}
            >
              <Lightbulb className="size-3.5 text-amber-500" />
              {showHint ? "លាក់ជំនួយ" : "ជំនួយ"}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-8 border border-border/70 bg-background/60 px-3 text-xs"
              aria-expanded={showSolution}
              onClick={() => setShowSolution((s) => !s)}
            >
              {showSolution ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
              {showSolution ? "លាក់ចម្លើយ" : "មើលចម្លើយ"}
            </Button>
            {usingSolution && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="h-8 px-2.5 text-xs text-muted-foreground"
                onClick={handleBackToStarter}
              >
                <RotateCcw className="size-3.5" />
                កូដដើម
              </Button>
            )}
          </div>
        </section>

        <AnimatePresence>
          {showHint && (
            <motion.div
              lang="km"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="rounded-lg border border-amber-500/25 bg-amber-500/[0.06] px-3.5 py-3 text-sm leading-relaxed"
            >
              <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300">
                <Lightbulb className="size-3.5" />
                ជំនួយ
              </div>
              <p className="text-foreground/85">
                <RichText text={hint} />
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showSolution && (
            <motion.div
              lang="km"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="space-y-2 rounded-lg border bg-muted/35 p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="size-3.5" />
                  ចម្លើយគំរូ
                </span>
                <Button
                  type="button"
                  size="xs"
                  variant="secondary"
                  onClick={handleLoadSolution}
                >
                  <Wand2 />
                  សាកក្នុង Editor
                </Button>
              </div>
              <pre className="max-h-44 overflow-auto rounded-md bg-background/80 p-2.5 font-mono text-[12px] leading-5">
                {solutionCode.split("\n").map((line, i) => (
                  <div key={i}>{highlightPythonLine(line)}</div>
                ))}
              </pre>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Right: Interactive Code Editor */}
      <div className="min-w-0 @min-[48rem]/lesson:col-span-7">
        <CodePlayground
          key={`lab-${editorVersion}`}
          title="exercise.py"
          initialCode={usingSolution ? solutionCode : starterCode}
          onRunResult={setLastResult}
        />
      </div>
    </div>
  );
}
