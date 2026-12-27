"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Copy, Download } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { RichText } from "@/components/slides/RichText";

const SETUP = {
  windows: {
    label: "Windows",
    download: "https://www.python.org/downloads/windows/",
    downloadHint: "ទាញយក **Python install manager** ពី python.org។",
    installHint: "បើកឯកសារ installer ដែលបានទាញយក រួចចុច **Install**។ បើក **Command Prompt** ថ្មី ហើយដំណើរការពាក្យបញ្ជាខាងក្រោម ដើម្បីដំឡើង Python 3។",
    installCommand: "py install default",
    verifyHint: "នៅក្នុង **Command Prompt** ដំណើរការពាក្យបញ្ជាទីមួយដើម្បីពិនិត្យ version រួចដំណើរការពាក្យបញ្ជាទីពីរដើម្បីសាកល្បង `print()`។",
    python: "python",
    help: "បិទ **Command Prompt** ចាស់ ហើយបើកថ្មី។ បើ `python` មិនដំណើរការ សាក `py --version`។ បើអ្នកប្រើ installer `.exe` ចាស់ សូមរកជម្រើស **Add python.exe to PATH** ក្នុង installer។",
    docs: "https://docs.python.org/3/using/windows.html",
  },
  mac: {
    label: "macOS",
    download: "https://www.python.org/downloads/macos/",
    downloadHint: "ទាញយកឯកសារ installer `.pkg` សម្រាប់ Python 3 ពី python.org។",
    installHint: "បើកឯកសារ `.pkg` ហើយធ្វើតាមជំហានក្នុង **Installer**។ បន្ទាប់មក បើក **Applications → Python 3.x** រួចដំណើរការ **Install Certificates.command**។",
    installCommand: null,
    verifyHint: "បើក **Terminal** ហើយដំណើរការពាក្យបញ្ជាទីមួយដើម្បីពិនិត្យ version រួចដំណើរការពាក្យបញ្ជាទីពីរដើម្បីសាកល្បង `print()`។",
    python: "python3",
    help: "ប្រើ `python3` ក្នុង **Terminal**។ បើវានៅតែបង្ហាញ version ចាស់ សូមបិទ **Terminal** ហើយបើកថ្មី រួចដំណើរការ `command -v python3` ដើម្បីមើលថា command នេះប្រើ Python មួយណា។",
    docs: "https://docs.python.org/3/using/mac.html",
  },
} as const;

type OperatingSystem = keyof typeof SETUP;

function SetupCommand({ command, result }: { command: string; result?: string }) {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  }

  return (
    <div className="rounded-lg border bg-muted/35">
      <div className="flex min-w-0 items-center gap-2 px-3 py-2">
        <code className="min-w-0 flex-1 whitespace-pre-wrap break-words font-mono text-xs leading-relaxed sm:text-sm">
          {command}
        </code>
        <Button type="button" variant="ghost" size="sm" className="shrink-0" onClick={copy} aria-label={`Copy ${command}`}>
          <Copy aria-hidden="true" />
          {copyStatus === "copied" ? "Copied" : "Copy"}
        </Button>
      </div>
      <span role="status" className="sr-only">
        {copyStatus === "copied" ? "Command copied." : copyStatus === "failed" ? "Copy unavailable." : ""}
      </span>
      {copyStatus === "failed" && <p lang="km" className="px-3 pb-2 text-xs text-muted-foreground">សូមជ្រើសអត្ថបទ command ហើយចម្លងដោយដៃ។</p>}
      {result && (
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t px-3 py-2 text-xs">
          <span className="text-muted-foreground">Example output</span>
          <code className="font-mono font-medium">{result}</code>
        </div>
      )}
    </div>
  );
}

interface InstallPythonGuideProps {
  onNextSlide?: () => void;
}

export function InstallPythonGuide({ onNextSlide }: InstallPythonGuideProps) {
  const [os, setOs] = useState<OperatingSystem>("windows");
  const [completed, setCompleted] = useState<Record<OperatingSystem, number[]>>({ windows: [], mac: [] });
  const setup = SETUP[os];

  const steps = [
    {
      title: "Download",
      hint: setup.downloadHint,
      body: (
        <a href={setup.download} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "outline", size: "sm" })}>
          <Download aria-hidden="true" /> Download for {setup.label}
        </a>
      ),
    },
    {
      title: "Install",
      hint: setup.installHint,
      body: setup.installCommand && <SetupCommand key={setup.installCommand} command={setup.installCommand} />,
    },
    {
      title: "Verify",
      hint: setup.verifyHint,
      body: (
        <>
          <SetupCommand key={`${os}-version`} command={`${setup.python} --version`} result="Python 3.x.y" />
          <SetupCommand key={`${os}-test`} command={`${setup.python} -c "print('Python is ready!')"`} result="Python is ready!" />
          <p lang="km" className="text-xs text-muted-foreground">លេខ version អាចខុសពីគំរូ។ លទ្ធផលគួរចាប់ផ្តើមដោយ <code lang="en">Python 3.</code>។</p>
        </>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p lang="km" className="mb-1.5 text-sm text-muted-foreground">ជ្រើសប្រព័ន្ធប្រតិបត្តិការរបស់អ្នក</p>
          <div role="group" aria-label="Operating system" className="inline-flex gap-1 rounded-lg bg-muted p-1">
            {(Object.keys(SETUP) as OperatingSystem[]).map((key) => (
              <Button key={key} type="button" size="sm" variant={os === key ? "default" : "ghost"} aria-pressed={os === key} onClick={() => setOs(key)}>
                {SETUP[key].label}
              </Button>
            ))}
          </div>
        </div>
        <span aria-live="polite" className="text-xs tabular-nums text-muted-foreground">{completed[os].length} / {steps.length} complete</span>
      </div>

      <ol className="divide-y border-y">
        {steps.map((step, index) => {
          const checked = completed[os].includes(index);
          return (
            <li key={step.title} className="grid min-w-0 grid-cols-[1.65rem_minmax(0,1fr)] gap-x-3 py-4 sm:gap-x-4">
              <span aria-hidden="true" className="grid size-6 place-items-center rounded-full bg-muted font-mono text-xs font-semibold">{index + 1}</span>
              <section className="min-w-0 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-semibold">{step.title}</h3>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-muted-foreground">
                    <input
                      type="checkbox"
                      aria-label={`Mark ${step.title} complete`}
                      checked={checked}
                      onChange={(event) => {
                        const nextChecked = event.currentTarget.checked;
                        setCompleted((previous) => ({
                          ...previous,
                          [os]: nextChecked ? [...previous[os], index] : previous[os].filter((stepIndex) => stepIndex !== index),
                        }));
                      }}
                      className="size-4 accent-primary"
                    />
                    Done
                  </label>
                </div>
                <p lang="km" className="max-w-prose text-sm text-muted-foreground"><RichText text={step.hint} /></p>
                {step.body}
              </section>
            </li>
          );
        })}
      </ol>

      <details className="rounded-lg border px-3 py-2.5">
        <summary className="w-fit cursor-pointer rounded-sm text-sm font-semibold focus-visible:outline-2 focus-visible:outline-ring">If the command fails</summary>
        <p lang="km" className="mt-2 max-w-prose text-sm text-muted-foreground"><RichText text={setup.help} /></p>
        <a href={setup.docs} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-medium text-primary underline underline-offset-4">Official setup guide for {setup.label}</a>
      </details>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/scratchpad/" className="rounded-sm text-sm font-medium text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring">Practice in Scratchpad</Link>
        {onNextSlide && <Button type="button" onClick={onNextSlide}>Continue to VS Code <ArrowRight /></Button>}
      </div>
    </div>
  );
}
