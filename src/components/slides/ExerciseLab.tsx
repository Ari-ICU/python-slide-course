"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Lightbulb,
  Target,
  Wand2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CodePlayground } from "@/components/slides/CodePlayground";
import { RichText } from "@/components/slides/RichText";
import { highlightPythonLine } from "@/lib/py-highlight";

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
  const [loadedVersion, setLoadedVersion] = useState(0);

  return (
    <div className="grid gap-4 @min-[48rem]/lesson:grid-cols-12">
      {/* Left: Task Prompt, Expected Output, Hint & Solution */}
      <div className="flex flex-col gap-3 min-w-0 @min-[48rem]/lesson:col-span-5">
        <Card className="gap-4 border-t bg-transparent px-0 pt-4 ring-0">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Target className="size-4" />
            Practice task
          </div>
          <p className="text-[14.5px] leading-relaxed text-foreground/90">
            <RichText text={task} />
          </p>

          <div className="space-y-1.5">
            <div className="text-xs font-semibold text-muted-foreground">
              Expected output
            </div>
            <pre className="overflow-x-auto rounded-lg border bg-slate-950 px-3.5 py-2.5 font-mono text-[13px] leading-5 text-emerald-300">
              {expectedOutput}
            </pre>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            <Button
              type="button"
              variant="outline"
              size="sm"
              aria-expanded={showHint}
              onClick={() => setShowHint((h) => !h)}
            >
              <Lightbulb className="text-amber-500" />
              {showHint ? "Hide Hint" : "Need a Hint?"}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              aria-expanded={showSolution}
              onClick={() => setShowSolution((s) => !s)}
            >
              {showSolution ? <EyeOff /> : <Eye />}
              {showSolution ? "Hide Solution" : "View Solution"}
            </Button>
          </div>
        </Card>

        <AnimatePresence>
          {showHint && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
            >
              <Card className="gap-1.5 border-t bg-transparent px-0 pt-3 text-sm leading-relaxed ring-0">
                <div className="flex items-center gap-1.5 font-semibold text-amber-700 dark:text-amber-300">
                  <Lightbulb className="size-3.5" /> Hint
                </div>
                <p>
                  <RichText text={hint} />
                </p>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showSolution && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
            >
              <Card className="gap-2.5 border-t bg-transparent px-0 pt-3 ring-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="size-3.5" />
                    Sample Solution
                  </span>
                  <Button
                    type="button"
                    size="xs"
                    variant="secondary"
                    onClick={() => setLoadedVersion((v) => v + 1)}
                  >
                    <Wand2 />
                    Load into Editor
                  </Button>
                </div>
                <pre className="max-h-44 overflow-auto rounded-lg border bg-background/80 p-2.5 font-mono text-[11.5px] leading-5">
                  {solutionCode.split("\n").map((line, i) => (
                    <div key={i}>{highlightPythonLine(line)}</div>
                  ))}
                </pre>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Right: Interactive Code Editor */}
      <div className="min-w-0 @min-[48rem]/lesson:col-span-7">
        <CodePlayground
          key={`lab-${loadedVersion}`}
          title="exercise.py"
          initialCode={loadedVersion > 0 ? solutionCode : starterCode}
        />
      </div>
    </div>
  );
}
