import type { Metadata } from "next";
import { KhmerVideosWorkspace } from "@/components/slides/KhmerVideosWorkspace";

export const metadata: Metadata = {
  title: "វីដេអូមេរៀនជាភាសាខ្មែរ (Khmer Video Lessons) — Python Course",
  description:
    "Full-HD Khmer video lessons for all 11 Python programming chapters (Chapters 01–11, 92 slides) with slide-by-slide chapters, live Khmer transcript, playback speed controls, and direct slide sync.",
};

export default function KhmerVideosPage() {
  return <KhmerVideosWorkspace />;
}
