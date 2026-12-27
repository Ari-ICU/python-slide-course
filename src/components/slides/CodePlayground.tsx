"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertTriangle,
  Check,
  Code2,
  Copy,
  Keyboard,
  Lightbulb,
  Play,
  RotateCcw,
  Terminal,
} from "lucide-react";
import { RichText } from "@/components/slides/RichText";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { CodeExampleTab } from "@/data/multi-way-examples";
import { highlightPythonLine } from "@/lib/py-highlight";
import { runPython, type PyRunResult } from "@/lib/py-runner";
import { cn } from "@/lib/utils";

interface CodePlaygroundProps {
  title: string;
  initialCode: string;
  guide?: string;
  presetInputs?: string[];
  alternativeExamples?: CodeExampleTab[];
  autoRun?: boolean;
  compact?: boolean;
  size?: "compact" | "default" | "workspace";
  onCodeChange?: (nextCode: string) => void;
  onRunResult?: (result: PyRunResult | null) => void;
  className?: string;
}

export function CodePlayground({
  title,
  initialCode,
  guide,
  presetInputs,
  alternativeExamples,
  autoRun = false,
  compact = false,
  size,
  onCodeChange,
  onRunResult,
  className,
}: CodePlaygroundProps) {
  const allWays: CodeExampleTab[] =
    alternativeExamples && alternativeExamples.length > 0
      ? [
          {
            label: "ឧទាហរណ៍មូលដ្ឋាន",
            explanation: "",
            code: initialCode,
            presetInputs,
          },
          ...alternativeExamples,
        ]
      : [];

  const [activeWayIdx, setActiveWayIdx] = useState(0);
  const [code, setCode] = useState(initialCode);
  const [inputsRaw, setInputsRaw] = useState((presetInputs || []).join(", "));
  const [result, setResult] = useState<PyRunResult | null>(() =>
    autoRun ? runPython(initialCode, { inputs: presetInputs }) : null
  );
  const [copied, setCopied] = useState(false);

  const preRef = useRef<HTMLPreElement>(null);
  const gutterRef = useRef<HTMLDivElement>(null);

  const activeWay = allWays[activeWayIdx];
  const lines = code.split("\n");
  const hasInputCall = /\binput\s*\(/.test(code);

  const handleSelectWay = (idx: number) => {
    const target = allWays[idx];
    if (!target) return;
    setActiveWayIdx(idx);
    setCode(target.code);
    setInputsRaw((target.presetInputs || []).join(", "));
    const nextResult = autoRun ? runPython(target.code, { inputs: target.presetInputs }) : null;
    setResult(nextResult);
    onRunResult?.(nextResult);
    onCodeChange?.(target.code);
  };

  const handleRun = () => {
    const parsedInputs = inputsRaw.trim()
      ? inputsRaw.split(",").map((s) => s.trim())
      : [];
    const res = runPython(code, { inputs: parsedInputs });
    setResult(res);
    onRunResult?.(res);
  };

  const handleReset = () => {
    const baseCode = activeWay ? activeWay.code : initialCode;
    const baseInputs = activeWay ? activeWay.presetInputs : presetInputs;
    setCode(baseCode);
    setInputsRaw((baseInputs || []).join(", "));
    const nextResult = autoRun ? runPython(baseCode, { inputs: baseInputs }) : null;
    setResult(nextResult);
    onRunResult?.(nextResult);
    onCodeChange?.(baseCode);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const handleScroll = (e: React.UIEvent<HTMLTextAreaElement>) => {
    const target = e.currentTarget;
    if (preRef.current) {
      preRef.current.scrollTop = target.scrollTop;
      preRef.current.scrollLeft = target.scrollLeft;
    }
    if (gutterRef.current) {
      gutterRef.current.scrollTop = target.scrollTop;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      handleRun();
      return;
    }
    if (e.key === "Tab") {
      e.preventDefault();
      const el = e.currentTarget;
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const next = code.slice(0, start) + "    " + code.slice(end);
      setCode(next);
      onCodeChange?.(next);
      requestAnimationFrame(() => {
        el.selectionStart = el.selectionEnd = start + 4;
      });
    }
  };

  const resolvedSize = size ?? (compact ? "compact" : "default");
  const editorHeightClass =
    resolvedSize === "workspace"
      ? "min-h-[340px] max-h-[540px]"
      : resolvedSize === "compact"
        ? "min-h-[140px] max-h-[320px]"
        : "min-h-[190px] max-h-[300px]";
  const outputMaxHeightClass =
    resolvedSize === "workspace" ? "max-h-72" : "max-h-40";

  return (
    <Card
      className={cn(
        "min-w-0 gap-0 overflow-hidden border bg-card py-0 ring-0",
        className
      )}
    >
      {/* Top Window Bar */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b bg-card px-4 py-3">
        <div className="flex min-w-0 items-center gap-2">
          <Code2 aria-hidden="true" className="size-4 shrink-0 text-primary" />
          <span className="min-w-0 break-words font-mono text-xs font-semibold">{title}</span>
        </div>

        <div lang="km" className="ml-auto flex shrink-0 items-center gap-1.5">
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={handleCopy}
            aria-label={copied ? "បានចម្លងកូដ" : "ចម្លងកូដ"}
            title="ចម្លងកូដ"
          >
            {copied ? (
              <Check className="text-emerald-500" />
            ) : (
              <Copy />
            )}
            <span className="hidden sm:inline">{copied ? "បានចម្លង" : "ចម្លង"}</span>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={handleReset}
            aria-label="កំណត់កូដឡើងវិញ"
            title="ត្រឡប់ទៅកូដដើមវិញ"
          >
            <RotateCcw />
            <span className="hidden sm:inline">កំណត់ឡើងវិញ</span>
          </Button>
          <Button
            type="button"
            size="xs"
            onClick={handleRun}
          >
            <Play className="fill-current" />
            ដំណើរការកូដ
          </Button>
        </div>
      </div>

      {/* Multi-Way Example Switcher Tabs */}
      {allWays.length > 1 && (
        <div className="border-b bg-muted/30">
          <div role="group" aria-label="Code examples" className="flex flex-wrap items-center gap-2 px-4 py-2.5">
            {allWays.map((way, idx) => {
              const isSelected = idx === activeWayIdx;
              return (
                <button
                  key={way.label}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelectWay(idx)}
                  className={cn(
                    "rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-ring",
                    isSelected
                      ? "border-primary/25 bg-primary/10 text-primary"
                      : "border-transparent text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  {way.label.replace(/^Way \d+:\s*/, "")}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {activeWayIdx === 0 && guide ? (
        <p lang="km" className="border-b px-4 py-3 text-sm leading-relaxed text-muted-foreground">
          <RichText text={guide} />
        </p>
      ) : activeWay?.explanation ? (
        <div className="flex items-start gap-1.5 border-b px-4 py-3 text-sm text-muted-foreground">
          <Lightbulb aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
          <span>{activeWay.explanation}</span>
        </div>
      ) : null}

      {/* Optional Sample Inputs Bar for input() examples */}
      {hasInputCall && (
        <div lang="km" className="flex flex-wrap items-center gap-2 border-b bg-card px-4 py-2 text-xs">
          <span className="inline-flex items-center gap-1 font-medium text-sky-700 dark:text-sky-300">
            <Keyboard className="size-3.5" />
            តម្លៃសាកល្បង input():
          </span>
          <input
            type="text"
            value={inputsRaw}
            onChange={(e) => setInputsRaw(e.target.value)}
            placeholder="បំបែកដោយសញ្ញាក្បៀស ឧ. Dara, 21"
            aria-label="តម្លៃសាកល្បងសម្រាប់ Python input()"
            className="flex-1 min-w-[160px] rounded-md border border-sky-200 bg-background px-2 py-0.5 font-mono text-xs text-foreground outline-none focus:border-blue-500 dark:border-sky-800"
          />
        </div>
      )}

      {/* Synchronized Highlighted + Editable Code Area */}
      <div
        className={cn(
          "relative flex bg-muted/30 transition-colors focus-within:bg-background dark:bg-slate-950/75 dark:focus-within:bg-slate-950/90",
          editorHeightClass
        )}
      >
        {/* Line Numbers Gutter */}
        <div
          ref={gutterRef}
          aria-hidden="true"
          className="select-none overflow-hidden border-r border-border/60 bg-muted/30 py-3.5 pr-2.5 pl-3 text-right font-mono text-[13px] leading-6 text-muted-foreground/60"
        >
          {lines.map((_, idx) => (
            <div key={idx}>{idx + 1}</div>
          ))}
        </div>

        {/* Highlighted <pre> + Transparent <textarea> */}
        <div className="relative min-w-0 flex-1 overflow-hidden">
          <pre
            ref={preRef}
            aria-hidden="true"
            className="pointer-events-none h-full w-full overflow-hidden py-3.5 px-4 font-mono text-[13.5px] sm:text-[14px] leading-6 whitespace-pre"
          >
            {lines.map((line, idx) => (
              <div key={idx}>{highlightPythonLine(line)}</div>
            ))}
          </pre>

          <textarea
            value={code}
            onChange={(e) => {
              const next = e.target.value;
              setCode(next);
              onCodeChange?.(next);
            }}
            onScroll={handleScroll}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            wrap="off"
            aria-label={`${title} Python code editor`}
            className="absolute inset-0 h-full w-full resize-none overflow-auto bg-transparent py-3.5 px-4 font-mono text-[13.5px] sm:text-[14px] leading-6 whitespace-pre text-transparent caret-blue-600 outline-none selection:bg-blue-500/20 dark:caret-sky-400"
          />
        </div>
      </div>

      {/* Light, Clean Terminal Output */}
      <div lang="km" className="flex flex-wrap items-center justify-between gap-2 border-t bg-muted/40 px-4 py-2 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5 font-medium text-foreground/80">
          <Terminal className="size-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          លទ្ធផល (Output)
        </span>
        {!result && <span>ចុច «ដំណើរការកូដ» ដើម្បីសាកល្បង</span>}
        {result && (
          <span
            className={
              result.ok
                ? "font-medium text-emerald-700 dark:text-emerald-400"
                : "font-medium text-rose-600 dark:text-rose-400"
            }
          >
            {result.ok ? "រួចរាល់" : "មានកំហុស"}
          </span>
        )}
      </div>
      <div aria-live="polite">
        <AnimatePresence initial={false}>
          {result && (
            <motion.div
              key="output"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="border-t bg-background dark:bg-slate-950/70"
            >
              <div
                className={cn(
                  "overflow-auto px-4 py-2.5 font-mono text-[13px] sm:text-[13.5px] leading-5",
                  outputMaxHeightClass
                )}
              >
                {result.output ? (
                  <pre className="whitespace-pre-wrap text-foreground dark:text-emerald-300">{result.output}</pre>
                ) : result.ok ? (
                  <span lang="km" className="italic text-muted-foreground">(គ្មានលទ្ធផលបង្ហាញ)</span>
                ) : null}

                {result.error && (
                  <div className="mt-1.5 flex items-start gap-2 rounded-md border border-rose-500/30 bg-rose-500/10 px-2.5 py-1.5 text-rose-700 dark:text-rose-300">
                    <AlertTriangle className="mt-0.5 size-3.5 shrink-0 text-rose-500" />
                    <span>{result.error}</span>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Card>
  );
}
