"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Play,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type OsKey = "windows" | "mac";

interface StepItem {
  num: string;
  title: string;
  badge: string;
  desc: React.ReactNode;
  callout?: {
    tone: "amber" | "blue" | "emerald";
    content: React.ReactNode;
  };
  tone: "blue" | "amber" | "emerald";
}

function WindowsIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M1.5 2.65 7.2 1.85v5.55H1.5V2.65zm6.5-.92L14.5.8v6.6H8V1.73zM1.5 8.2h5.7v5.55L1.5 12.95V8.2zm6.5 0h6.5v6.6L8 13.87V8.2z" />
    </svg>
  );
}

function AppleIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516s1.52.087 2.475-1.258.762-2.391.728-2.43m3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422s1.675-2.789 1.698-2.854-.597-.79-1.254-1.157a3.7 3.7 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56s.625 1.924 1.273 2.796c.576.984 1.34 1.667 1.659 1.899s1.219.386 1.843.067c.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758q.52-1.185.473-1.282" />
    </svg>
  );
}

const STEP_TONES = {
  blue: {
    border: "border-blue-500/25 border-l-blue-500",
    bg: "bg-blue-500/[0.04]",
    num: "bg-blue-600 text-white",
    badge: "bg-blue-500/12 text-blue-700 dark:text-blue-300",
  },
  amber: {
    border: "border-amber-500/30 border-l-amber-500",
    bg: "bg-amber-500/[0.05]",
    num: "bg-amber-500 text-slate-950",
    badge: "bg-amber-500/15 text-amber-800 dark:text-amber-300",
  },
  emerald: {
    border: "border-emerald-500/25 border-l-emerald-500",
    bg: "bg-emerald-500/[0.04]",
    num: "bg-emerald-600 text-white",
    badge: "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300",
  },
} as const;

const CALLOUT_TONES = {
  amber:
    "border-amber-500/35 bg-amber-500/10 text-amber-900 dark:text-amber-200",
  blue: "border-blue-500/30 bg-blue-500/10 text-blue-900 dark:text-blue-200",
  emerald:
    "border-emerald-500/30 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200",
} as const;

const OS_DATA: Record<
  OsKey,
  {
    label: string;
    sublabel: string;
    terminalTitle: string;
    prompt: string;
    versionCmd: string;
    testCmd: string;
    steps: StepItem[];
    troubleshootTitle: string;
    troubleshootFix: React.ReactNode;
  }
> = {
  windows: {
    label: "Windows",
    sublabel: "Windows 10 / 11",
    terminalTitle: "Command Prompt — cmd.exe",
    prompt: "C:\\Users\\Student>",
    versionCmd: "python --version",
    testCmd: 'python -c "print(\'Python is ready!\')"',
    steps: [
      {
        num: "1",
        title: "Download Official Installer",
        badge: ".exe (64-bit)",
        tone: "blue",
        desc: (
          <>
            Open{" "}
            <strong className="font-semibold text-foreground">
              python.org/downloads
            </strong>{" "}
            and click the yellow{" "}
            <strong className="font-semibold text-foreground">
              Download Python 3.x
            </strong>{" "}
            button.
          </>
        ),
      },
      {
        num: "2",
        title: "Check PATH & Click Install Now",
        badge: "Most Important!",
        tone: "amber",
        desc: (
          <>
            Open the downloaded{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[12px]">
              python-3.x-amd64.exe
            </code>{" "}
            file. Before clicking <strong>Install Now</strong>, tick the bottom
            checkbox:
          </>
        ),
        callout: {
          tone: "amber",
          content: (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-mono text-[12px] font-bold">
                <span className="flex size-4 items-center justify-center rounded bg-emerald-600 text-white">
                  <Check className="size-3 stroke-[3]" />
                </span>
                Add python.exe to PATH
              </span>
              <span className="rounded bg-amber-500/25 px-1.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider">
                Must Check
              </span>
            </div>
          ),
        },
      },
      {
        num: "3",
        title: "Verify in Command Prompt",
        badge: "Win + R → cmd",
        tone: "emerald",
        desc: (
          <>
            Press{" "}
            <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-[11px]">
              Win
            </kbd>{" "}
            +{" "}
            <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-[11px]">
              R
            </kbd>
            , type{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[12px]">
              cmd
            </code>
            , hit Enter, and run{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[12px] font-semibold">
              python --version
            </code>
            .
          </>
        ),
      },
    ],
    troubleshootTitle: "Seeing \"'python' is not recognized\"?",
    troubleshootFix: (
      <>
        Re-open the downloaded{" "}
        <code className="rounded bg-muted px-1 py-0.5 font-mono text-[11.5px]">
          .exe
        </code>{" "}
        installer → click <strong>Modify</strong> → <strong>Next</strong> → tick{" "}
        <strong>Add Python to environment variables</strong> →{" "}
        <strong>Install</strong>, then open a <em>brand-new</em> Command Prompt.
        You can also try{" "}
        <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11.5px] font-semibold">
          py --version
        </code>
        .
      </>
    ),
  },
  mac: {
    label: "macOS",
    sublabel: "Apple Silicon & Intel",
    terminalTitle: "Terminal — zsh",
    prompt: "student@MacBook ~ %",
    versionCmd: "python3 --version",
    testCmd: 'python3 -c "print(\'Python is ready!\')"',
    steps: [
      {
        num: "1",
        title: "Download Universal Installer",
        badge: ".pkg (M1–M4 & Intel)",
        tone: "blue",
        desc: (
          <>
            Open{" "}
            <strong className="font-semibold text-foreground">
              python.org/downloads
            </strong>{" "}
            and click{" "}
            <strong className="font-semibold text-foreground">
              Download Python 3.x
            </strong>{" "}
            to get the macOS{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[12px]">
              .pkg
            </code>{" "}
            file.
          </>
        ),
      },
      {
        num: "2",
        title: "Run the .pkg Installer",
        badge: "Continue → Install",
        tone: "amber",
        desc: (
          <>
            Double-click{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[12px]">
              python-3.x-macos11.pkg
            </code>{" "}
            in <strong>Downloads</strong> and click{" "}
            <strong>Continue → Agree → Install</strong> (enter your Mac password
            when prompted).
          </>
        ),
        callout: {
          tone: "blue",
          content: (
            <div className="flex items-center justify-between gap-2 text-[12px] font-semibold">
              <span>
                Automatically configures{" "}
                <code className="font-mono font-bold">python3</code> &{" "}
                <code className="font-mono font-bold">pip3</code> in PATH
              </span>
            </div>
          ),
        },
      },
      {
        num: "3",
        title: "Verify in Terminal with python3",
        badge: "⌘ + Space → Terminal",
        tone: "emerald",
        desc: (
          <>
            Press{" "}
            <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-[11px]">
              ⌘
            </kbd>{" "}
            +{" "}
            <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-[11px]">
              Space
            </kbd>
            , type <strong>Terminal</strong>, hit Enter, and run{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[12px] font-semibold">
              python3 --version
            </code>
            .
          </>
        ),
        callout: {
          tone: "emerald",
          content: (
            <div className="text-[12px] font-semibold">
              Tip: On macOS, always type{" "}
              <code className="font-mono font-bold">python3</code> (with a{" "}
              <code className="font-mono font-bold">3</code>), not plain{" "}
              <code className="font-mono">python</code>.
            </div>
          ),
        },
      },
    ],
    troubleshootTitle: 'Seeing "command not found: python"?',
    troubleshootFix: (
      <>
        macOS reserves the command name{" "}
        <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11.5px] font-semibold">
          python3
        </code>{" "}
        for Python 3. Always run{" "}
        <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11.5px] font-semibold">
          python3 --version
        </code>{" "}
        and{" "}
        <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11.5px] font-semibold">
          python3 app.py
        </code>
        , and quit/reopen Terminal once after installing.
      </>
    ),
  },
};

interface InstallPythonGuideProps {
  onNextSlide?: () => void;
}

export function InstallPythonGuide({ onNextSlide }: InstallPythonGuideProps) {
  const [os, setOs] = useState<OsKey>("windows");
  const [completedSteps, setCompletedSteps] = useState<
    Record<OsKey, number[]>
  >({
    windows: [],
    mac: [],
  });
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const [simulated, setSimulated] = useState(true);

  const active = OS_DATA[os];
  const checkedList = completedSteps[os];

  const toggleStep = (idx: number) => {
    setCompletedSteps((prev) => {
      const exists = prev[os].includes(idx);
      const next = exists
        ? prev[os].filter((item) => item !== idx)
        : [...prev[os], idx];
      return { ...prev, [os]: next };
    });
  };

  const handleCopy = async (cmd: string) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedCmd(cmd);
      setTimeout(() => {
        setCopiedCmd((curr) => (curr === cmd ? null : curr));
      }, 1500);
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Top Bar: OS Switcher + Official Download Action */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/80 bg-muted/40 p-2.5">
        <div
          role="tablist"
          aria-label="Choose operating system"
          className="grid w-full grid-cols-2 gap-1.5 rounded-lg border border-border/70 bg-background/80 p-1 sm:w-auto sm:flex"
        >
          {(["windows", "mac"] as const).map((key) => {
            const selected = os === key;
            const info = OS_DATA[key];
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setOs(key)}
                className={cn(
                  "flex items-center justify-center gap-2 rounded-md px-3.5 py-2 text-left transition-all cursor-pointer",
                  selected
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "text-foreground/75 hover:bg-muted/70 hover:text-foreground"
                )}
              >
                {key === "windows" ? (
                  <WindowsIcon className="size-4 shrink-0" />
                ) : (
                  <AppleIcon className="size-4 shrink-0" />
                )}
                <div className="flex items-baseline gap-1.5">
                  <span className="text-[13.5px] font-bold">{info.label}</span>
                  <span
                    className={cn(
                      "hidden text-[11px] font-medium sm:inline",
                      selected
                        ? "text-primary-foreground/80"
                        : "text-muted-foreground"
                    )}
                  >
                    {info.sublabel}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-background px-2.5 py-1 text-xs font-semibold text-foreground/75">
            <CheckCircle2
              className={cn(
                "size-3.5",
                checkedList.length === 3
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-muted-foreground"
              )}
            />
            {checkedList.length}/3 steps done
          </span>

          <a
            href="https://www.python.org/downloads/"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ size: "sm" }),
              "gap-1.5 bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
            )}
          >
            <Download className="size-3.5" />
            python.org/downloads
            <ExternalLink className="size-3 opacity-80" />
          </a>
        </div>
      </div>

      {/* Main Split: 3-Step Checklist (Left) + Terminal Verifier & Troubleshooter (Right) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={os}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
          className="grid gap-4 lg:grid-cols-12 lg:items-stretch"
        >
          {/* Left: 3 OS-Specific Steps */}
          <div className="flex flex-col justify-between gap-3 lg:col-span-6">
            {active.steps.map((step, idx) => {
              const st = STEP_TONES[step.tone];
              const isDone = checkedList.includes(idx);
              return (
                <div
                  key={step.title}
                  onClick={() => toggleStep(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleStep(idx);
                    }
                  }}
                  className={cn(
                    "group flex gap-3.5 rounded-xl border border-l-4 px-4 py-3.5 transition-all cursor-pointer",
                    st.border,
                    st.bg,
                    isDone && "ring-1 ring-emerald-500/40 bg-emerald-500/[0.06]"
                  )}
                >
                  {/* Number / Check Circle */}
                  <div
                    className={cn(
                      "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors",
                      isDone ? "bg-emerald-600 text-white" : st.num
                    )}
                    title="Click to mark step complete"
                  >
                    {isDone ? <Check className="size-3.5 stroke-[3]" /> : step.num}
                  </div>

                  {/* Step Content */}
                  <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={cn(
                          "text-[14.5px] font-bold text-foreground",
                          isDone && "line-through decoration-emerald-500/60 opacity-85"
                        )}
                      >
                        {step.title}
                      </span>
                      <span
                        className={cn(
                          "shrink-0 rounded-md px-2 py-0.5 font-mono text-[11px] font-bold",
                          st.badge
                        )}
                      >
                        {step.badge}
                      </span>
                    </div>

                    <p className="text-[13.5px] leading-relaxed text-foreground/85">
                      {step.desc}
                    </p>

                    {step.callout && (
                      <div
                        className={cn(
                          "mt-0.5 rounded-lg border px-3 py-2",
                          CALLOUT_TONES[step.callout.tone]
                        )}
                      >
                        {step.callout.content}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Copyable Terminal Verification + Common Fix */}
          <div className="flex flex-col justify-between gap-3 lg:col-span-6">
            {/* Dark Terminal Window */}
            <div className="flex flex-1 flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-950 text-slate-100 shadow-md">
              {/* Terminal Title Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/95 px-3.5 py-2.5">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="size-2.5 rounded-full bg-rose-400/85" />
                    <span className="size-2.5 rounded-full bg-amber-400/85" />
                    <span className="size-2.5 rounded-full bg-emerald-400/85" />
                  </div>
                  <Terminal className="ml-1 size-3.5 text-slate-400" />
                  <span className="font-mono text-xs font-medium text-slate-300">
                    {active.terminalTitle}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSimulated((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-300 transition-colors cursor-pointer hover:border-emerald-400/60 hover:bg-slate-800/80"
                >
                  <Play className="size-3 fill-emerald-400 text-emerald-400" />
                  {simulated ? "Output Shown" : "Preview Output"}
                </button>
              </div>

              {/* Copyable Commands Section */}
              <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                <div className="space-y-2.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Copy & paste into your {os === "windows" ? "Command Prompt" : "Terminal"}:
                  </div>

                  {[
                    { label: "1. Check version", cmd: active.versionCmd },
                    { label: "2. Run quick test", cmd: active.testCmd },
                  ].map((item) => {
                    const isCopied = copiedCmd === item.cmd;
                    return (
                      <div
                        key={item.cmd}
                        className="flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-900/90 px-3 py-2"
                      >
                        <div className="min-w-0">
                          <div className="text-[10.5px] font-semibold uppercase tracking-wide text-slate-400">
                            {item.label}
                          </div>
                          <code className="block truncate font-mono text-[13px] font-semibold text-sky-300">
                            {item.cmd}
                          </code>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleCopy(item.cmd)}
                          className={cn(
                            "inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer",
                            isCopied
                              ? "border-emerald-500/50 bg-emerald-500/20 text-emerald-300"
                              : "border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700"
                          )}
                        >
                          {isCopied ? (
                            <>
                              <Check className="size-3.5" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="size-3.5" />
                              Copy
                            </>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Expected Terminal Output Box */}
                {simulated && (
                  <div className="rounded-lg border border-emerald-500/25 bg-slate-900/70 p-3 font-mono text-[12.5px] leading-relaxed">
                    <div className="mb-1 flex items-center justify-between text-[10.5px] font-bold uppercase tracking-wider text-emerald-400">
                      <span>Expected Output (Any Python 3.10+ works!)</span>
                      <span>✓ Ready</span>
                    </div>
                    <div className="text-slate-400">
                      {active.prompt}{" "}
                      <span className="text-slate-100">{active.versionCmd}</span>
                    </div>
                    <div className="font-semibold text-emerald-300">
                      Python 3.13.2
                    </div>
                    <div className="mt-1.5 text-slate-400">
                      {active.prompt}{" "}
                      <span className="text-slate-100">{active.testCmd}</span>
                    </div>
                    <div className="font-semibold text-emerald-300">
                      Python is ready!
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Common OS-Specific Troubleshooter */}
            <div className="flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/[0.06] px-4 py-3">
              <div className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg bg-amber-500/15 text-amber-700 dark:text-amber-300">
                <Wrench className="size-4" />
              </div>
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5 text-[13px] font-bold text-foreground">
                  <AlertTriangle className="size-3.5 text-amber-600 dark:text-amber-400" />
                  {active.troubleshootTitle}
                </div>
                <p className="text-[12.5px] leading-relaxed text-foreground/80">
                  {active.troubleshootFix}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Bottom Reassurance + Browser Scratchpad Fallback */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/75 bg-muted/35 px-4 py-2.5">
        <div className="flex items-center gap-2 text-[13px] text-foreground/80">
          <Sparkles className="size-4 shrink-0 text-blue-600 dark:text-blue-400" />
          <span>
            <strong className="font-semibold text-foreground">
              Can&apos;t install right now?
            </strong>{" "}
            Every slide includes a built-in browser Python runner & Scratchpad so
            you can code along immediately.
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/scratchpad"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "gap-1.5"
            )}
          >
            <Code2 className="size-3.5" />
            Scratchpad
          </Link>
          {onNextSlide && (
            <Button
              type="button"
              size="sm"
              onClick={onNextSlide}
              className="gap-1.5 bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
            >
              Continue
              <ArrowRight className="size-3.5" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
