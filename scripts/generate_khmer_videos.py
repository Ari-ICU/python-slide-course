#!/usr/bin/env python3
"""
Generate Khmer narrated MP4 videos, WebVTT subtitles, poster PNGs, and
`src/data/khmer-videos.ts` for ALL 11 chapters (92 slides) using a single
ElevenLabs cloned voice from `chin.mp3`.

Usage:
  ELEVENLABS_API_KEY="sk_..." /Library/Frameworks/Python.framework/Versions/3.13/bin/python3 scripts/generate_khmer_videos.py
  # Optional: reuse an already-cloned voice_id:
  ELEVENLABS_API_KEY="sk_..." ELEVENLABS_VOICE_ID="..." python3 scripts/generate_khmer_videos.py
  # Optional: render only specific modules while testing:
  python3 scripts/generate_khmer_videos.py --modules ch01 ch02
"""

from __future__ import annotations

import argparse
import hashlib
import json
import math
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path
from typing import Any

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
CACHE_DIR = ROOT / ".video-cache"
AUDIO_CACHE = CACHE_DIR / "audio"
FRAMES_CACHE = CACHE_DIR / "frames"
MANIFEST_PATH = CACHE_DIR / "slides-manifest.json"
VOICE_ID_PATH = CACHE_DIR / "voice_id.txt"
CLONE_SAMPLE = ROOT / "chin.mp3"
OUT_VIDEOS_DIR = ROOT / "public" / "videos"
TS_DATA_PATH = ROOT / "src" / "data" / "khmer-videos.ts"

WIDTH, HEIGHT = 1280, 720
FPS = 20

KHMER_DIGITS = str.maketrans("0123456789", "០១២៣៤៥៦៧៨៩")


def to_kh_num(n: int | str) -> str:
    return str(n).translate(KHMER_DIGITS)


def load_env_local() -> None:
    for name in (".env.local", ".env"):
        p = ROOT / name
        if not p.exists():
            continue
        for raw in p.read_text(encoding="utf-8").splitlines():
            line = raw.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            k = k.strip()
            v = v.strip().strip('"').strip("'")
            if k and k not in os.environ:
                os.environ[k] = v


def ensure_manifest() -> dict[str, Any]:
    subprocess.run(
        ["node", "--experimental-strip-types", str(ROOT / "scripts" / "export-slides-manifest.mjs")],
        cwd=ROOT,
        check=True,
    )
    return json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))


def clean_markdown(text: str) -> str:
    text = re.sub(r"`([^`]+)`", r"\1", text)
    text = re.sub(r"\*\*([^*]+)\*\*", r"\1", text)
    text = re.sub(r"\*([^*]+)\*", r"\1", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text


def build_khmer_narration(slide: dict[str, Any], mod: dict[str, Any]) -> list[str]:
    """Generate concise, natural Khmer narration cues for any slide."""
    num_kh = to_kh_num(slide["slideNumber"])
    title = clean_markdown(slide["title"])
    lead = clean_markdown(slide.get("lead") or "")
    tip = clean_markdown(slide.get("tip") or "")
    layout = slide.get("layout", "")

    if slide["id"] == "welcome":
        return [
            f"សូមស្វាគមន៍មកកាន់វគ្គសិក្សា {title} ដែលមានសរុបដប់មួយជំពូក និងកៅសិបពីរស្លាយ។",
            "គ្រប់មេរៀនទាំងអស់ត្រូវបានរៀបចំតាមលំដាប់ច្បាស់លាស់ ពីការដំឡើង Python រហូតដល់ OOP និងបណ្ណាល័យទិន្នន័យ។",
            "អ្នកអាចសាកល្បងដំណើរការកូដផ្ទាល់លើស្លាយនីមួយៗ ឬចុចប៊ូតុង O ដើម្បីស្វែងរកមេរៀនណាមួយបានយ៉ាងរហ័ស។",
        ]

    if layout == "module-intro":
        return [
            f"សូមស្វាគមន៍មកកាន់ស្លាយទី {num_kh} {mod['titleKh']}។",
            f"នៅក្នុងជំពូកនេះ យើងនឹងសិក្សាអំពី {title} ដោយមានមេរៀនតូចៗចំនួន {to_kh_num(mod['slideCount'] - 1)} ចំណុចសំខាន់។",
            f"គោលដៅសំខាន់គឺ {lead[:160]}។",
        ]

    if layout == "exercise":
        return [
            f"នៅស្លាយទី {num_kh} នេះគឺជាលំហាត់អនុវត្តជាក់ស្ដែង៖ {title}។",
            f"សូមសាកល្បងសរសេរកូដដោយខ្លួនឯងតាមការណែនាំ រួចចុច Run ដើម្បីផ្ទៀងផ្ទាត់លទ្ធផល។",
            f"ចំណុចគួរចងចាំ៖ {tip[:150] if tip else 'សូមពិនិត្យលទ្ធផលឱ្យត្រូវតាមគំរូដែលបានកំណត់'}។",
        ]

    if layout == "install-guide":
        return [
            f"នៅស្លាយទី {num_kh} យើងរៀនអំពី {title} នៅលើកុំព្យូទ័រ Windows និង macOS។",
            "នៅលើ Windows សូមកុំភ្លេចធីកប្រអប់ Add python.exe to PATH មុននឹងចុច Install Now។",
            "បន្ទាប់ពីដំឡើងរួច សូមបើក Terminal ហើយវាយ python3 --version ដើម្បីផ្ទៀងផ្ទាត់ថា Python ដំណើរការបានត្រឹមត្រូវ។",
        ]

    if layout == "ide-tour":
        return [
            f"នៅស្លាយទី {num_kh} យើងរៀនអំពី {title} និងផ្នែកសំខាន់ទាំងបួនរបស់ Visual Studio Code។",
            "ផ្នែកទាំងបួនរួមមាន របារឯកសារ File Explorer ផ្ទាំងសរសេរកូដ Editor ប៊ូតុង Run និងផ្ទាំង Terminal។",
            "សូមដំឡើង Python extension របស់ Microsoft ដើម្បីងាយស្រួលសរសេរ និងដំណើរការកូដ Python។",
        ]

    cues = [
        f"នៅស្លាយទី {num_kh} យើងសិក្សាអំពី {title}។",
    ]
    if lead:
        cues.append(f"ខ្លឹមសារសំខាន់៖ {lead[:180]}។")
    if slide.get("code"):
        cues.append(
            f"សូមពិនិត្យកូដគំរូនៅផ្នែកខាងស្ដាំ ហើយកែប្រែសាកល្បងដំណើរការផ្ទាល់ ដើម្បីយល់កាន់តែច្បាស់។"
        )
    elif tip:
        cues.append(f"ចំណុចសំខាន់គួរចងចាំ៖ {tip[:160]}។")
    return cues


def get_elevenlabs_client_and_voice(voice_id_override: str | None) -> tuple[Any, str]:
    api_key = os.environ.get("ELEVENLABS_API_KEY") or os.environ.get("XI_API_KEY")
    if not api_key:
        print(
            "ERROR: Missing ELEVENLABS_API_KEY. Set ELEVENLABS_API_KEY in your environment or .env.local.",
            file=sys.stderr,
        )
        sys.exit(2)

    from elevenlabs.client import ElevenLabs

    client = ElevenLabs(api_key=api_key)

    voice_id = voice_id_override or os.environ.get("ELEVENLABS_VOICE_ID")
    if not voice_id and VOICE_ID_PATH.exists():
        cached = VOICE_ID_PATH.read_text(encoding="utf-8").strip()
        if cached:
            voice_id = cached

    if not voice_id:
        if not CLONE_SAMPLE.exists():
            print(f"ERROR: Voice clone sample not found at {CLONE_SAMPLE}", file=sys.stderr)
            sys.exit(2)
        print(f"Cloning voice from {CLONE_SAMPLE.name} via ElevenLabs Instant Voice Cloning...")
        with CLONE_SAMPLE.open("rb") as f:
            voice = client.voices.ivc.create(
                name="PythonCourse-Chin-Clone",
                description="Cloned instructor voice from chin.mp3 for all 11 Python Course chapters",
                files=[f],
            )
        voice_id = voice.voice_id
        CACHE_DIR.mkdir(parents=True, exist_ok=True)
        VOICE_ID_PATH.write_text(voice_id, encoding="utf-8")
        print(f"Created & cached cloned voice_id: {voice_id}")
    else:
        print(f"Using consistent cloned voice_id: {voice_id}")

    return client, voice_id


def synthesize_cue(client: Any, voice_id: str, text: str, model_id: str, out_mp3: Path) -> Path:
    text_hash = hashlib.sha1(f"{voice_id}|{model_id}|{text}".encode("utf-8")).hexdigest()[:12]
    cached_path = out_mp3.with_name(f"{out_mp3.stem}_{text_hash}.mp3")
    if cached_path.exists() and cached_path.stat().st_size > 1000:
        return cached_path

    AUDIO_CACHE.mkdir(parents=True, exist_ok=True)
    audio_stream = client.text_to_speech.convert(
        voice_id=voice_id,
        text=text,
        model_id=model_id,
        output_format="mp3_22050_32",
    )
    with cached_path.open("wb") as f:
        for chunk in audio_stream:
            if chunk:
                f.write(chunk)
    return cached_path


def probe_duration(media_path: Path) -> float:
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(media_path),
        ],
        text=True,
    ).strip()
    return float(out)


def fmt_vtt_ts(sec: float) -> str:
    ms = int(round(sec * 1000))
    h, rem = divmod(ms, 3_600_000)
    m, rem = divmod(rem, 60_000)
    s, ms = divmod(rem, 1000)
    return f"{h:02d}:{m:02d}:{s:02d}.{ms:03d}"


def fmt_time_label(sec: float) -> str:
    whole = int(math.floor(sec))
    return f"{whole // 60}:{whole % 60:02d}"


def render_pango_text(
    text: str,
    width_px: int,
    font_desc: str,
    fg_hex: str,
    bg_hex: str = "transparent",
) -> Image.Image:
    """Render crisp Khmer + Latin text via pango-view (HarfBuzz shaping)."""
    with tempfile.NamedTemporaryFile(suffix=".png", delete=False) as tf:
        tmp_png = Path(tf.name)
    try:
        cmd = [
            "pango-view",
            "--no-display",
            "--output",
            str(tmp_png),
            "--width",
            str(width_px),
            "--font",
            font_desc,
            "--foreground",
            fg_hex,
            "--background",
            bg_hex,
            "--margin=0",
            "--text",
            text,
        ]
        subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        return Image.open(tmp_png).convert("RGBA")
    finally:
        if tmp_png.exists():
            tmp_png.unlink()


def parse_hex_rgb(hex_color: str) -> tuple[int, int, int]:
    h = hex_color.lstrip("#")
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16))


def render_slide_frame(
    slide: dict[str, Any],
    mod: dict[str, Any],
    total_slides: int,
    subtitle_text: str,
    progress_ratio: float,
    out_png: Path,
) -> None:
    """Render a clean 1280x720 dark-slate studio video frame matching the course aesthetic."""
    accent = parse_hex_rgb(mod["color"])
    img = Image.new("RGBA", (WIDTH, HEIGHT), (11, 17, 32, 255))
    draw = ImageDraw.Draw(img)

    # Top accent progress line
    draw.rectangle([(0, 0), (WIDTH, 4)], fill=(30, 41, 59, 255))
    draw.rectangle([(0, 0), (int(WIDTH * max(0.02, min(1.0, progress_ratio))), 4)], fill=accent + (255,))

    # Header card
    draw.rounded_rectangle([(24, 16), (WIDTH - 24, 72)], radius=12, fill=(15, 23, 42, 255), outline=(51, 65, 85, 255), width=1)
    # Slide badge pill
    draw.rounded_rectangle([(38, 27), (186, 61)], radius=8, fill=accent + (255,))
    try:
        mono_font = ImageFont.truetype("/System/Library/Fonts/Menlo.ttc", 15)
        mono_sm = ImageFont.truetype("/System/Library/Fonts/Menlo.ttc", 13)
        bold_font = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial Bold.ttf", 14)
    except OSError:
        mono_font = ImageFont.load_default()
        mono_sm = ImageFont.load_default()
        bold_font = ImageFont.load_default()

    badge_str = f"SLIDE #{slide['slideNumber']:02d} / {total_slides}"
    draw.text((52, 36), badge_str, fill=(255, 255, 255, 255), font=bold_font)

    # Header title (Pango for Khmer + English)
    header_title = render_pango_text(
        f"{mod['number']} · {clean_markdown(slide['title'])}",
        width_px=860,
        font_desc="Khmer Sangam MN Bold 15",
        fg_hex="#F8FAFC",
    )
    img.alpha_composite(header_title, (204, 30))

    # Chapter slide pills on top right
    mod_slides = mod["slides"]
    max_pills = min(len(mod_slides), 9)
    pill_w = 24
    start_x = WIDTH - 38 - max_pills * (pill_w + 4)
    cur_local_idx = next((i for i, s in enumerate(mod_slides) if s["id"] == slide["id"]), 0)
    for i in range(max_pills):
        px = start_x + i * (pill_w + 4)
        is_active = i == cur_local_idx
        is_done = i < cur_local_idx
        fill = accent + (255,) if is_active else ((16, 85, 68, 255) if is_done else (30, 41, 59, 255))
        draw.rounded_rectangle([(px, 31), (px + pill_w, 57)], radius=5, fill=fill)
        draw.text((px + 5, 37), f"{i + 1:02d}", fill=(248, 250, 252, 255), font=mono_sm)

    # Left column: Key Points + Tip
    left_x1, left_x2 = 24, 622
    points = slide.get("keyPoints") or [slide.get("lead") or slide["title"]]
    points = points[:3]
    y = 90
    card_h = 112
    for idx, pt in enumerate(points):
        draw.rounded_rectangle(
            [(left_x1, y), (left_x2, y + card_h)],
            radius=12,
            fill=(15, 23, 42, 255),
            outline=(51, 65, 85, 255),
            width=1,
        )
        draw.rounded_rectangle([(left_x1, y + 8), (left_x1 + 4, y + card_h - 8)], radius=2, fill=accent + (255,))
        # Circle number
        draw.ellipse([(left_x1 + 18, y + 18), (left_x1 + 44, y + 44)], fill=accent + (255,))
        draw.text((left_x1 + 27, y + 23), str(idx + 1), fill=(255, 255, 255, 255), font=bold_font)
        pt_img = render_pango_text(
            clean_markdown(pt)[:185],
            width_px=520,
            font_desc="Khmer Sangam MN 13",
            fg_hex="#E2E8F0",
        )
        img.alpha_composite(pt_img.crop((0, 0, min(520, pt_img.width), min(card_h - 20, pt_img.height))), (left_x1 + 58, y + 16))
        y += card_h + 12

    # Key Tip box
    tip_y1, tip_y2 = 468, 592
    draw.rounded_rectangle(
        [(left_x1, tip_y1), (left_x2, tip_y2)],
        radius=12,
        fill=(45, 34, 15, 255),
        outline=(180, 120, 24, 255),
        width=1,
    )
    tip_title = render_pango_text(
        f"ចំណុចសំខាន់គួរចងចាំ (Key Tip — Slide #{slide['slideNumber']:02d})",
        width_px=560,
        font_desc="Khmer Sangam MN Bold 12",
        fg_hex="#FBBF24",
    )
    img.alpha_composite(tip_title, (left_x1 + 18, tip_y1 + 12))
    tip_body_text = clean_markdown(slide.get("tip") or slide.get("lead") or "")[:170]
    tip_body = render_pango_text(
        tip_body_text,
        width_px=560,
        font_desc="Khmer Sangam MN 12",
        fg_hex="#FDE68A",
    )
    img.alpha_composite(tip_body.crop((0, 0, min(560, tip_body.width), min(72, tip_body.height))), (left_x1 + 18, tip_y1 + 44))

    # Right column: Code panel + Output/Summary panel
    right_x1, right_x2 = 640, WIDTH - 24
    code_y1, code_y2 = 90, 448
    draw.rounded_rectangle(
        [(right_x1, code_y1), (right_x2, code_y2)],
        radius=12,
        fill=(13, 20, 36, 255),
        outline=(51, 65, 85, 255),
        width=1,
    )
    # macOS traffic lights + filename
    draw.ellipse([(right_x1 + 16, code_y1 + 14), (right_x1 + 26, code_y1 + 24)], fill=(239, 68, 68, 255))
    draw.ellipse([(right_x1 + 32, code_y1 + 14), (right_x1 + 42, code_y1 + 24)], fill=(245, 158, 11, 255))
    draw.ellipse([(right_x1 + 48, code_y1 + 14), (right_x1 + 58, code_y1 + 24)], fill=(16, 185, 129, 255))
    draw.text((right_x1 + 72, code_y1 + 11), slide.get("codeTitle", "example.py")[:42], fill=(203, 213, 225, 255), font=mono_sm)
    draw.text((right_x2 - 96, code_y1 + 11), "▶ PYTHON 3", fill=(52, 211, 153, 255), font=mono_sm)
    draw.line([(right_x1, code_y1 + 38), (right_x2, code_y1 + 38)], fill=(30, 41, 59, 255), width=1)

    code_text = slide.get("code") or f"# {slide['title']}\n# Interactive lesson slide"
    code_lines = code_text.splitlines()[:13]
    cy = code_y1 + 50
    for ln_idx, line in enumerate(code_lines, 1):
        draw.text((right_x1 + 14, cy), f"{ln_idx:2d}", fill=(100, 116, 139, 255), font=mono_sm)
        color = (148, 163, 184, 255) if line.strip().startswith("#") else (226, 232, 240, 255)
        draw.text((right_x1 + 46, cy), line[:64], fill=color, font=mono_font)
        cy += 23

    # Bottom right output/chapter summary card
    out_y1, out_y2 = 468, 592
    draw.rounded_rectangle(
        [(right_x1, out_y1), (right_x2, out_y2)],
        radius=12,
        fill=(10, 29, 28, 255),
        outline=(16, 185, 129, 140),
        width=1,
    )
    out_hdr = render_pango_text(
        "▶ Terminal Output / មេរៀនសង្ខេប",
        width_px=560,
        font_desc="Khmer Sangam MN Bold 12",
        fg_hex="#34D399",
    )
    img.alpha_composite(out_hdr, (right_x1 + 18, out_y1 + 12))
    out_text = slide.get("expectedOutput") or f"{mod['titleKh']} — {slide['badge']}"
    out_body = render_pango_text(
        out_text[:170],
        width_px=560,
        font_desc="Khmer Sangam MN 12",
        fg_hex="#D1FAE5",
    )
    img.alpha_composite(out_body.crop((0, 0, min(560, out_body.width), min(68, out_body.height))), (right_x1 + 18, out_y1 + 46))

    # Bottom subtitle bar
    sub_y1, sub_y2 = 612, 704
    draw.rounded_rectangle(
        [(24, sub_y1), (WIDTH - 24, sub_y2)],
        radius=12,
        fill=(15, 23, 42, 255),
        outline=(51, 65, 85, 255),
        width=1,
    )
    # Waveform bars
    bars = [14, 26, 18, 32, 22, 28, 16]
    for bi, bh in enumerate(bars):
        bx = 44 + bi * 8
        by1 = sub_y1 + 44 - bh // 2
        draw.rounded_rectangle([(bx, by1), (bx + 4, by1 + bh)], radius=2, fill=(245, 158, 11, 255))

    sub_img = render_pango_text(
        subtitle_text,
        width_px=WIDTH - 160,
        font_desc="Khmer Sangam MN Bold 14",
        fg_hex="#F8FAFC",
    )
    img.alpha_composite(sub_img.crop((0, 0, min(WIDTH - 160, sub_img.width), min(66, sub_img.height))), (116, sub_y1 + 16))

    # Bottom progress strip inside subtitle card
    bar_w = int((WIDTH - 64) * max(0.02, min(1.0, progress_ratio)))
    draw.rectangle([(32, sub_y2 - 6), (32 + bar_w, sub_y2 - 2)], fill=(245, 158, 11, 255))

    out_png.parent.mkdir(parents=True, exist_ok=True)
    img.convert("RGB").save(out_png, "PNG")


def render_module_video(
    mod: dict[str, Any],
    total_slides: int,
    client: Any,
    voice_id: str,
    model_id: str,
) -> dict[str, Any]:
    mod_id = mod["id"]
    mod_num = mod["number"]
    print(f"\n=== Generating Chapter {mod_num}: {mod['title']} ({mod['slideCount']} slides) ===")

    OUT_VIDEOS_DIR.mkdir(parents=True, exist_ok=True)
    FRAMES_CACHE.mkdir(parents=True, exist_ok=True)

    segments: list[Path] = []
    vtt_cues: list[tuple[float, float, str]] = []
    chapters: list[dict[str, Any]] = []
    cursor_sec = 0.0
    poster_png = OUT_VIDEOS_DIR / f"chapter-{mod_num}-kh-poster.png"

    with tempfile.TemporaryDirectory(prefix=f"vid_{mod_id}_") as tmp_dir_str:
        tmp_dir = Path(tmp_dir_str)
        total_cues_est = sum(3 for _ in mod["slides"])
        cue_counter = 0

        for s_idx, slide in enumerate(mod["slides"]):
            slide_start = cursor_sec
            chapters.append(
                {
                    "slideNumber": slide["slideNumber"],
                    "slideId": slide["id"],
                    "title": f"ស្លាយ {to_kh_num(f'{slide[\"slideNumber\"]:02d}')}៖ {slide['title']}",
                    "heading": clean_markdown(slide.get("lead") or slide["title"])[:140],
                    "start": round(slide_start, 2),
                    "timeLabel": fmt_time_label(slide_start),
                }
            )

            narration_cues = build_khmer_narration(slide, mod)
            for c_idx, cue_text in enumerate(narration_cues):
                cue_counter += 1
                raw_mp3 = AUDIO_CACHE / f"{slide['id']}_c{c_idx}.mp3"
                audio_path = synthesize_cue(client, voice_id, cue_text, model_id, raw_mp3)
                dur = probe_duration(audio_path)

                frame_png = tmp_dir / f"{slide['id']}_c{c_idx}.png"
                render_slide_frame(
                    slide=slide,
                    mod=mod,
                    total_slides=total_slides,
                    subtitle_text=cue_text,
                    progress_ratio=cue_counter / max(1, total_cues_est),
                    out_png=frame_png,
                )

                # Save poster from the first content slide (or first slide)
                if (s_idx == 1 or (len(mod["slides"]) == 1 and s_idx == 0)) and c_idx == 0:
                    Image.open(frame_png).save(poster_png, "PNG")

                seg_mp4 = tmp_dir / f"seg_{len(segments):03d}.mp4"
                subprocess.run(
                    [
                        "ffmpeg",
                        "-y",
                        "-loop",
                        "1",
                        "-i",
                        str(frame_png),
                        "-i",
                        str(audio_path),
                        "-c:v",
                        "libx264",
                        "-tune",
                        "stillimage",
                        "-r",
                        str(FPS),
                        "-pix_fmt",
                        "yuv420p",
                        "-c:a",
                        "aac",
                        "-ar",
                        "24000",
                        "-ac",
                        "1",
                        "-b:a",
                        "96k",
                        "-shortest",
                        str(seg_mp4),
                    ],
                    check=True,
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                )
                seg_dur = probe_duration(seg_mp4)
                vtt_cues.append((cursor_sec + 0.08, cursor_sec + max(0.3, seg_dur - 0.08), cue_text))
                cursor_sec += seg_dur
                segments.append(seg_mp4)

        concat_file = tmp_dir / "concat.txt"
        concat_file.write_text(
            "\n".join(f"file '{seg.as_posix()}'" for seg in segments) + "\n",
            encoding="utf-8",
        )
        out_mp4 = OUT_VIDEOS_DIR / f"chapter-{mod_num}-kh.mp4"
        subprocess.run(
            [
                "ffmpeg",
                "-y",
                "-f",
                "concat",
                "-safe",
                "0",
                "-i",
                str(concat_file),
                "-c",
                "copy",
                "-movflags",
                "+faststart",
                str(out_mp4),
            ],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )

    out_vtt = OUT_VIDEOS_DIR / f"chapter-{mod_num}-kh.vtt"
    vtt_lines = ["WEBVTT", ""]
    for start, end, text in vtt_cues:
        vtt_lines.append(f"{fmt_vtt_ts(start)} --> {fmt_vtt_ts(end)}")
        vtt_lines.append(text)
        vtt_lines.append("")
    out_vtt.write_text("\n".join(vtt_lines), encoding="utf-8")

    final_dur = probe_duration(OUT_VIDEOS_DIR / f"chapter-{mod_num}-kh.mp4")
    print(f"  -> {out_mp4.name} ({fmt_time_label(final_dur)}) + {out_vtt.name} + {poster_png.name}")

    return {
        "moduleId": mod_id,
        "moduleNum": mod_num,
        "titleKh": f"{mod['titleKh']} (Slides {mod['firstSlide']:02d}–{mod['lastSlide']:02d})",
        "titleEn": f"Chapter {mod_num}: {mod['title']} ({mod['slideCount']} Slides)",
        "videoSrc": f"/videos/chapter-{mod_num}-kh.mp4",
        "vttSrc": f"/videos/chapter-{mod_num}-kh.vtt",
        "posterSrc": f"/videos/chapter-{mod_num}-kh-poster.png",
        "durationSec": round(final_dur, 1),
        "durationLabel": fmt_time_label(final_dur),
        "chapters": chapters,
    }


def write_khmer_videos_ts(entries: dict[str, dict[str, Any]]) -> None:
    ts = f"""export interface KhmerVideoChapter {{
  slideNumber: number;
  slideId: string;
  title: string;
  heading: string;
  start: number;
  timeLabel: string;
}}

export interface KhmerModuleVideo {{
  moduleId: string;
  moduleNum: string;
  titleKh: string;
  titleEn: string;
  videoSrc: string;
  vttSrc: string;
  posterSrc: string;
  durationSec: number;
  durationLabel: string;
  chapters: KhmerVideoChapter[];
}}

export const KHMER_MODULE_VIDEOS: Record<string, KhmerModuleVideo> = {json.dumps(entries, ensure_ascii=False, indent=2)};
"""
    TS_DATA_PATH.write_text(ts, encoding="utf-8")
    print(f"\nUpdated {TS_DATA_PATH} with {len(entries)} chapters!")


def main() -> None:
    load_env_local()
    parser = argparse.ArgumentParser(description="Generate 11-chapter Khmer MP4 course videos with ElevenLabs cloned voice.")
    parser.add_argument("--voice-id", default=None, help="Existing ElevenLabs voice_id (skips cloning chin.mp3).")
    parser.add_argument("--model", default="eleven_v3", help="ElevenLabs TTS model (default: eleven_v3).")
    parser.add_argument("--modules", nargs="*", default=None, help="Optional subset of module IDs (e.g. ch01 ch02).")
    args = parser.parse_args()

    manifest = ensure_manifest()
    client, voice_id = get_elevenlabs_client_and_voice(args.voice_id)

    target_set = set(args.modules) if args.modules else None
    results: dict[str, dict[str, Any]] = {}

    for mod in manifest["modules"]:
        if target_set and mod["id"] not in target_set:
            continue
        results[mod["id"]] = render_module_video(
            mod=mod,
            total_slides=manifest["totalSlides"],
            client=client,
            voice_id=voice_id,
            model_id=args.model,
        )

    if not target_set:
        write_khmer_videos_ts(results)


if __name__ == "__main__":
    main()
