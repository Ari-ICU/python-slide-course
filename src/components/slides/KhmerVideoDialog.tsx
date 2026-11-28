"use client";

import React, { useState } from "react";
import { Play } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { KhmerVideoPlayer } from "@/components/slides/KhmerVideoPlayer";
import { KHMER_MODULE_VIDEOS } from "@/data/khmer-videos";
import { MODULES } from "@/data/slides";
import { cn } from "@/lib/utils";

interface KhmerVideoDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentModuleId: string;
}

export function KhmerVideoDialog({
  open,
  onOpenChange,
  currentModuleId,
}: KhmerVideoDialogProps) {
  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(null);
  const activeModuleId = selectedModuleId ?? currentModuleId;
  const video =
    KHMER_MODULE_VIDEOS[activeModuleId] ?? KHMER_MODULE_VIDEOS.intro;

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setSelectedModuleId(null);
    }
    onOpenChange(nextOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-5xl max-h-[90vh] flex flex-col p-0 overflow-hidden">
        <DialogHeader className="border-b px-5 py-3.5">
          <DialogTitle className="flex items-center gap-2 text-base">
            <Play className="size-4 fill-blue-600 text-blue-600 dark:fill-blue-400 dark:text-blue-400" />
            វីដេអូមេរៀនជាភាសាខ្មែរ (Khmer Video Lessons)
          </DialogTitle>
          <DialogDescription>
            ជ្រើសរើសមេរៀនខាងក្រោមដើម្បីទស្សនាការពន្យល់លម្អិតជាភាសាខ្មែរ (Modules 00–06)។
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-3.5 overflow-y-auto p-4 sm:p-5">
          {/* 7-Module Selector Pills */}
          <div className="flex flex-wrap gap-1.5">
            {MODULES.map((mod) => {
              const active = mod.id === activeModuleId;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setSelectedModuleId(mod.id)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                    active
                      ? "border-blue-600 bg-blue-600 text-white shadow-2xs"
                      : "border-border bg-card text-foreground/80 hover:bg-muted"
                  )}
                >
                  <span
                    className={cn(
                      "size-2 rounded-full",
                      active && "ring-1 ring-white/80"
                    )}
                    style={{ backgroundColor: mod.color }}
                  />
                  <span className="font-mono text-[11px] opacity-85">
                    {mod.number}
                  </span>
                  <span>{mod.title}</span>
                </button>
              );
            })}
          </div>

          {video && (
            <KhmerVideoPlayer key={video.moduleId} video={video} defaultExpanded />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
