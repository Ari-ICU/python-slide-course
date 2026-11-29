import type { Metadata } from "next";
import { KhmerVideosWorkspace } from "@/components/slides/KhmerVideosWorkspace";

export const metadata: Metadata = {
  title: "វីដេអូមេរៀនជាភាសាខ្មែរ (Khmer Video Lessons) — Python Course",
  description:
    "Full-HD animated Khmer video lessons for all 7 Python programming modules (Modules 00–06) with interactive chapters, live Khmer transcript, playback speed controls, and direct slide links.",
};

export default function KhmerVideosPage() {
  return <KhmerVideosWorkspace />;
}
