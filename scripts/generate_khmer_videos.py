#!/usr/bin/env python3
"""
Generate 20fps HD (1280x720) Animated Khmer Narrated MP4 Videos, WebVTT subtitles,
poster PNGs, and `src/data/khmer-videos.ts` for ALL 11 chapters (91 slides).

Features:
  - 100% bespoke natural Khmer narration per slide (from `khmer_slide_scripts.py`)
  - Accurate Khmer phonetic mapping for Python keywords & technical terms
  - Fast 20fps Pillow + HarfBuzz (raqm) direct rawvideo pipe into ffmpeg (no frozen stills!)
  - 14 custom animated real-world visual diagram scenes (boxes, flowcharts, loop orbits,
    list cells, Venn sets, dict cards, function machines, string tapes, file shields,
    OOP blueprints, data charts, pipelines, calculators, logic gates)
  - 3 progressive Khmer teaching cards synced to the 3 voiceover cues per slide
  - Animated syntax-highlighted Python editor (typing -> line execution trace -> done)
  - Progressive Terminal Output panel + animated 8-bar audio waveform + wrapped Khmer subtitles

Usage:
  /opt/homebrew/bin/python3.14 scripts/generate_khmer_videos.py --fetch-only
  /opt/homebrew/bin/python3.14 scripts/generate_khmer_videos.py --preview-slides ch02-1-variables ch04-2-if-else ch10-1-classes-objects
  /opt/homebrew/bin/python3.14 scripts/generate_khmer_videos.py --render-only --workers 4
"""

from __future__ import annotations

import argparse
import concurrent.futures
import hashlib
import json
import math
import os
import re
import subprocess
import sys
import tempfile
import time
import urllib.parse
import urllib.request
from pathlib import Path
from typing import Any

from PIL import Image, ImageDraw, ImageFont

SCRIPT_DIR = Path(__file__).resolve().parent
if str(SCRIPT_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPT_DIR))

from khmer_slide_scripts import SLIDE_KHMER_SCRIPTS

ROOT = SCRIPT_DIR.parent
CACHE_DIR = ROOT / ".video-cache"
AUDIO_CACHE = CACHE_DIR / "audio"
MANIFEST_PATH = CACHE_DIR / "slides-manifest.json"
VOICE_ID_PATH = CACHE_DIR / "voice_id.txt"
CLONE_SAMPLE = ROOT / "chin.mp3"
OUT_VIDEOS_DIR = ROOT / "public" / "videos"
TS_DATA_PATH = ROOT / "src" / "data" / "khmer-videos.ts"

WIDTH, HEIGHT = 1280, 720
FPS = 20
PHONETIC_VERSION = "v3-khmer-natural"

KHMER_BOLD_PATH = "/System/Library/Fonts/Supplemental/Khmer MN.ttc"
KHMER_REG_PATH = "/System/Library/Fonts/Supplemental/Khmer Sangam MN.ttf"
MONO_PATH = "/System/Library/Fonts/Menlo.ttc"

KHMER_DIGITS = str.maketrans("0123456789", "០១២៣៤៥៦៧៨៩")

PY_KEYWORDS = {
    "def", "class", "for", "while", "if", "elif", "else", "return", "try",
    "except", "finally", "raise", "with", "as", "in", "and", "or", "not",
    "break", "continue", "import", "from", "pass", "lambda", "global", "yield",
}
PY_BUILTINS = {
    "print", "input", "int", "float", "str", "bool", "len", "range", "sum",
    "type", "super", "isinstance", "open", "list", "dict", "set", "tuple",
    "sorted", "enumerate", "zip", "max", "min", "abs", "round",
    "True", "False", "None", "self",
}
TOKEN_RE = re.compile(
    r'(#.*$|f?"[^"\n]*"|f?\'[^\'\n]*\'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b|[^\sA-Za-z0-9_#"\']+|\s+)'
)


def to_kh_num(n: int | str) -> str:
    return str(n).translate(KHMER_DIGITS)


def hex_rgb(h: str) -> tuple[int, int, int]:
    h = h.lstrip("#")
    return int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)


def mix_rgb(
    c1: tuple[int, int, int], c2: tuple[int, int, int], alpha: float
) -> tuple[int, int, int]:
    a = max(0.0, min(1.0, alpha))
    return (
        int(c1[0] * (1.0 - a) + c2[0] * a),
        int(c1[1] * (1.0 - a) + c2[1] * a),
        int(c1[2] * (1.0 - a) + c2[2] * a),
    )


def has_khmer(s: str) -> bool:
    return any("\u1780" <= ch <= "\u17ff" for ch in s)


def clean_khmer_glyphs(text: str) -> str:
    return (
        text.replace("«", '"')
        .replace("»", '"')
        .replace("“", '"')
        .replace("”", '"')
        .replace("‘", "'")
        .replace("’", "'")
        .replace("★", "*")
        .replace("▶", ">")
        .replace("⏳", "...")
        .replace("—", " - ")
        .replace("–", "-")
        .replace("→", "->")
        .replace("↔", "<->")
        .replace("✓", "OK")
        .replace("✗", "X")
        .replace("≠", "!=")
        .replace("≥", ">=")
        .replace("≤", "<=")
    )


def clean_markdown(text: str) -> str:
    text = re.sub(r"`([^`]+)`", r"\1", text)
    text = re.sub(r"\*\*([^*]+)\*\*", r"\1", text)
    text = re.sub(r"\*([^*]+)\*", r"\1", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text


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


# ---------------------------------------------------------------------------
# Natural Khmer Narration & Complete Phonetic Mapping
# ---------------------------------------------------------------------------

def get_slide_script(slide: dict[str, Any], mod: dict[str, Any]) -> dict[str, Any]:
    entry = SLIDE_KHMER_SCRIPTS.get(slide["id"])
    if entry:
        return entry
    num_kh = to_kh_num(slide["slideNumber"])
    title = clean_markdown(slide["title"])
    return {
        "visual": "pipeline",
        "real_world": f"មេរៀនស្លាយទី {num_kh} ({title})",
        "kh_points": [
            f"សិក្សាអំពី {title} ដោយលម្អិត",
            "ពិនិត្យកូដគំរូ និងលំដាប់ដំណើរការជាក់ស្ដែង",
            "សាកល្បងដំណើរការកូដដើម្បីយល់កាន់តែច្បាស់",
        ],
        "cues": [
            f"នៅស្លាយទី {num_kh} នេះ យើងសិក្សាអំពី {title}។",
            "សូមតាមដានរូបភាពពន្យល់ និងកូដគំរូនៅផ្នែកខាងស្ដាំជាជំហានៗ។",
            "សាកល្បងកែប្រែតម្លៃក្នុងកូដ ហើយចុច Run ដើម្បីមើលលទ្ធផលជាក់ស្ដែង។",
        ],
    }


def build_khmer_narration(slide: dict[str, Any], mod: dict[str, Any]) -> list[str]:
    return list(get_slide_script(slide, mod)["cues"])


_RAW_PHONETIC_PAIRS: list[tuple[str, str]] = [
    ("Programming", "ប្រូក្រាមមីង"),
    ("Object-Oriented Programming", "អាប់ជិក អូរៀនធីត ប្រូក្រាមមីង"),
    ("Add python.exe to PATH", "អែដ ផាយថន ដត អ៊ីអិចអ៊ី ធូ ផាស"),
    ("Visual Studio Code", "វីស៊ួល ស្ទូឌីយ៉ូ កូដ"),
    ("Virtual Environment", "វើឈួល អ៊ីនវ៉ាយរ៉ុនមិន"),
    ("Type Conversion", "ថាយ ខនវើសិន"),
    ("Microsoft Word", "ម៉ៃក្រូសហ្វ វើដ"),
    ("Base Case", "បេស ខេស"),
    ("ZeroDivisionError", "ហ្ស៊ីរ៉ូ ឌីវីសិន អេរ័រ"),
    ("FileNotFoundError", "ហ្វាល ណត ហ្វោន អេរ័រ"),
    ("ValueError", "វ៉ាល់យូ អេរ័រ"),
    ("IndexError", "អ៊ីនដិច អេរ័រ"),
    ("TypeError", "ថាយ អេរ័រ"),
    ("KeyError", "ឃី អេរ័រ"),
    ("Data Structures", "ដាតា ស្ត្រាក់ឈ័រ"),
    ("Data Types", "ដាតា ថាយ"),
    ("Install Now", "អ៊ីនស្តល ណោ"),
    ("requirements.txt", "រីខ្វាយអឺមិន ដត ធីអិចធី"),
    ("python.exe", "ផាយថន ដត អ៊ីអិចអ៊ី"),
    ("snake_case", "ស្នេក ខេស"),
    ("main.py", "មេន ដត ផាយ"),
    ("utils.py", "យូធីល ដត ផាយ"),
    ("VS Code", "វី អេស កូដ"),
    ("YouTube", "យូធូប"),
    ("Instagram", "អ៊ីនស្តាក្រាម"),
    ("Microsoft", "ម៉ៃក្រូសហ្វ"),
    ("Windows", "វីនដូ"),
    ("macOS", "ម៉ាក់ អូ អេស"),
    ("Terminal", "ធើមីណល"),
    ("Interpreter", "អ៊ីនធើព្រីធ័រ"),
    ("Scratchpad", "ស្ក្រែតផែដ"),
    ("Comprehension", "ខមព្រីហេនសិន"),
    ("Conditional", "ខន់ឌីសិនណល"),
    ("Polymorphism", "ផូលីម័រហ្វីសឹម"),
    ("Encapsulation", "អ៊ីនខាប់ស៊ូលេសិន"),
    ("Inheritance", "អ៊ីនហេរីធិន"),
    ("Dictionary", "ឌីកសិនណឺរី"),
    ("Dictionaries", "ឌីកសិនណឺរី"),
    ("Environment", "អ៊ីនវ៉ាយរ៉ុនមិន"),
    ("Variables", "វ៉ារៀបល"),
    ("Variable", "វ៉ារៀបល"),
    ("Functions", "ហ្វាំងសិន"),
    ("Function", "ហ្វាំងសិន"),
    ("Parameters", "ផារ៉ាមីធ័រ"),
    ("Parameter", "ផារ៉ាមីធ័រ"),
    ("Arguments", "អាគ្យូមិន"),
    ("Exceptions", "អិចសិបសិន"),
    ("Exception", "អិចសិបសិន"),
    ("Attributes", "អាទ្រីប្យូត"),
    ("Attribute", "អាទ្រីប្យូត"),
    ("Unpacking", "អាន់ផែកឃីង"),
    ("Recursion", "រីខឺសិន"),
    ("Factorial", "ហ្វាក់ថូរៀល"),
    ("Libraries", "ឡាយប្រឺរី"),
    ("Library", "ឡាយប្រឺរី"),
    ("Modules", "ម៉ូឌុល"),
    ("Module", "ម៉ូឌុល"),
    ("Package", "ផែកឃីច"),
    ("Methods", "មេសឺដ"),
    ("Method", "មេសឺដ"),
    ("method", "មេសឺដ"),
    ("Strings", "ស្ទ្រីង"),
    ("String", "ស្ទ្រីង"),
    ("f-strings", "អេហ្វ ស្ទ្រីង"),
    ("f-string", "អេហ្វ ស្ទ្រីង"),
    ("encoding", "អ៊ីនកូឌីង"),
    ("extension", "អិចស្តេនសិន"),
    ("isinstance", "អ៊ីស អ៊ីនស្តិន"),
    ("enumerate", "អ៊ីញូមឺរេត"),
    ("datetime", "ដេតថាម"),
    ("requests", "រីខ្វេស"),
    ("continue", "ខន់ធីនញូ"),
    ("withdraw", "វីតដ្រ"),
    ("deposit", "ឌីផូស៊ីត"),
    ("groupby", "គ្រុបបាយ"),
    ("finally", "ហ្វាយណលលី"),
    ("Boolean", "ប៊ូលៀន"),
    ("Slicing", "ស្លាយស៊ីង"),
    ("Comment", "ខមិន"),
    ("Nested", "ណេសធីត"),
    ("Global", "ក្លូបល"),
    ("Local", "ឡូខល"),
    ("Scope", "ស្កូប"),
    ("Index", "អ៊ីនដិច"),
    ("Value", "វ៉ាល់យូ"),
    ("Admin", "អែដមីន"),
    ("Excel", "អិចសែល"),
    ("Store", "ស្ត័រ"),
    ("Tuples", "ធូផល"),
    ("Tuple", "ធូផល"),
    ("Lists", "លីស"),
    ("List", "លីស"),
    ("Loops", "លូប"),
    ("Loop", "លូប"),
    ("loop", "លូប"),
    ("Sets", "សិត"),
    ("Set", "សិត"),
    ("Venn", "វែន"),
    ("Class", "ខ្លាស"),
    ("class", "ខ្លាស"),
    ("Object", "អាប់ជិក"),
    ("python3", "ផាយថន បី"),
    ("Python", "ផាយថន"),
    ("python", "ផាយថន"),
    ("version", "វើសិន"),
    ("install", "អ៊ីនស្តល"),
    ("append", "អាផែន"),
    ("remove", "រីមូវ"),
    ("sorted", "សតធីត"),
    ("random", "រែនដឹម"),
    ("return", "រីធើន"),
    ("except", "អិចសិប"),
    ("import", "អ៊ីមផត"),
    ("lambda", "ឡាំដា"),
    ("Lambda", "ឡាំដា"),
    ("print", "ព្រីន"),
    ("input", "អ៊ីនភុត"),
    ("range", "រេនជ៍"),
    ("float", "ហ្វ្លូត"),
    ("while", "វ៉ាល"),
    ("break", "ប្រេក"),
    ("raise", "រ៉េស"),
    ("strip", "ស្ត្រីប"),
    ("lower", "ឡូអឺ"),
    ("split", "ស្ភ្លីត"),
    ("items", "អាយធឹម"),
    ("super", "ស៊ូភើ"),
    ("madam", "ម៉ាដាម"),
    ("coins", "ខញ"),
    ("level", "លេវែល"),
    ("total", "ថូថល"),
    ("utf-8", "យូធីអេហ្វ ប្រាំបី"),
    ("True", "ធ្រូ"),
    ("False", "ហ្វលស៍"),
    ("None", "ណាន់"),
    ("elif", "អែល អ៊ីហ្វ"),
    ("else", "អែលស៍"),
    ("init", "អ៊ីនីត"),
    ("self", "សែលហ្វ៍"),
    ("from", "ហ្វ្រម"),
    ("with", "វីត"),
    ("open", "អូផេន"),
    ("read", "រីដ"),
    ("join", "ចញ"),
    ("math", "ម៉ាស"),
    ("sqrt", "ស្ក្វែរូត"),
    ("area", "អេរៀ"),
    ("venv", "វីអ៊ីអិនវី"),
    ("NumPy", "ណាំផាយ"),
    ("Pandas", "ផេនដាស"),
    ("pandas", "ផេនដាស"),
    ("Matplotlib", "ម៉ាតផ្លតលីប"),
    ("matplotlib", "ម៉ាតផ្លតលីប"),
    ("JSON", "ជេសុន"),
    ("CSV", "ស៊ី អេស វី"),
    ("OOP", "អូ អូ ភី"),
    ("IDE", "អាយ ឌី អ៊ី"),
    ("GPS", "ជី ភី អេស"),
    ("PATH", "ផាស"),
    ("Code", "កូដ"),
    ("Play", "ផ្លេ"),
    ("User", "យូស័រ"),
    ("Word", "វើដ"),
    ("Case", "ខេស"),
    ("Type", "ថាយ"),
    ("type", "ថាយ"),
    ("Key", "ឃី"),
    ("Log", "ឡុក"),
    ("App", "អែប"),
    ("Way", "វេ"),
    ("Run", "រ៉ាន់"),
    ("Add", "អែដ"),
    ("pip", "ភីប"),
    ("pop", "ផប"),
    ("get", "ហ្គេត"),
    ("zip", "ស៊ីប"),
    ("len", "ឡេន"),
    ("def", "ដេហ្វ"),
    ("try", "ត្រាយ"),
    ("int", "អ៊ីន"),
    ("str", "អេស ធី អរ"),
    ("bool", "ប៊ូល"),
    ("for", "ហ្វ័រ"),
    ("and", "អែន"),
    ("not", "ណត"),
    ("if", "អ៊ីហ្វ"),
    ("or", "អ័រ"),
    ("AI", "អេ អាយ"),
    ("to", "ធូ"),
    ("A", "អេ"),
    ("B", "ប៊ី"),
    ("F", "អេហ្វ"),
    ("a", "អេ"),
    ("r", "អរ"),
    ("w", "ដាប់ប៊ែលយូ"),
]

# Sort longest-first so multi-word phrases always match before single words
PHONETIC_PAIRS = sorted(_RAW_PHONETIC_PAIRS, key=lambda kv: len(kv[0]), reverse=True)


def to_tts_khmer(text: str) -> str:
    out = text
    for eng, kh in PHONETIC_PAIRS:
        pattern = r"(?<![A-Za-z0-9_])" + re.escape(eng) + r"(?![A-Za-z0-9_])"
        out = re.sub(pattern, f" {kh} ", out)
    # Remove quotes/brackets that can cause awkward TTS pauses
    out = out.replace('"', " ").replace("'", " ").replace("`", " ")
    return re.sub(r"\s+", " ", out).strip()


def split_gtts_chunks(text: str, max_chars: int = 175) -> list[str]:
    if len(text) <= max_chars:
        return [text]
    words = text.split(" ")
    chunks: list[str] = []
    cur = ""
    for w in words:
        cand = f"{cur} {w}".strip() if cur else w
        if len(cand) <= max_chars:
            cur = cand
        else:
            if cur:
                chunks.append(cur)
            cur = w
    if cur:
        chunks.append(cur)
    return chunks


# ---------------------------------------------------------------------------
# TTS Fetching & Caching
# ---------------------------------------------------------------------------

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
        with CLONE_SAMPLE.open("rb") as f:
            voice = client.voices.ivc.create(
                name="PythonCourse-Chin-Clone",
                description="Cloned instructor voice from chin.mp3 for all 11 Python Course chapters",
                files=[f],
            )
        voice_id = voice.voice_id
        CACHE_DIR.mkdir(parents=True, exist_ok=True)
        VOICE_ID_PATH.write_text(voice_id, encoding="utf-8")

    return client, voice_id


def cue_cache_path(tts_engine: str, voice_id: str, model_id: str, text: str, out_mp3: Path) -> Path:
    spoken_key = to_tts_khmer(text) if tts_engine == "gtts" else text
    text_hash = hashlib.sha1(
        f"{PHONETIC_VERSION}|{tts_engine}|{voice_id}|{model_id}|{spoken_key}".encode("utf-8")
    ).hexdigest()[:12]
    ext = ".wav" if tts_engine == "voxcpm" else ".mp3"
    return out_mp3.with_name(f"{out_mp3.stem}_{text_hash}{ext}")


def synthesize_cue(
    tts_engine: str,
    client: Any,
    voice_id: str,
    text: str,
    model_id: str,
    out_mp3: Path,
) -> Path:
    cached_path = cue_cache_path(tts_engine, voice_id, model_id, text, out_mp3)
    if cached_path.exists() and cached_path.stat().st_size > 800:
        return cached_path

    AUDIO_CACHE.mkdir(parents=True, exist_ok=True)
    if tts_engine == "elevenlabs":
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

    spoken = to_tts_khmer(text)
    chunks = split_gtts_chunks(spoken, 175)
    buf = bytearray()
    for ch in chunks:
        q = urllib.parse.quote(ch)
        url = f"https://translate.google.com/translate_tts?ie=UTF-8&tl=km&client=tw-ob&q={q}"
        for attempt in range(4):
            try:
                req = urllib.request.Request(
                    url,
                    headers={
                        "User-Agent": (
                            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
                            "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"
                        )
                    },
                )
                with urllib.request.urlopen(req, timeout=15) as resp:
                    data = resp.read()
                    if len(data) > 400:
                        buf.extend(data)
                        break
            except Exception:
                time.sleep(0.45 * (attempt + 1))
        else:
            raise RuntimeError(f"Failed Google Khmer TTS fetch for: {out_mp3.name}")

    cached_path.write_bytes(bytes(buf))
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


# ---------------------------------------------------------------------------
# Typography & Text Wrapping (HarfBuzz/Raqm via Pillow)
# ---------------------------------------------------------------------------

def load_fonts() -> dict[str, ImageFont.FreeTypeFont]:
    return {
        "kh_title": ImageFont.truetype(KHMER_BOLD_PATH, 19, index=1),
        "kh_badge": ImageFont.truetype(KHMER_BOLD_PATH, 13, index=1),
        "kh_body": ImageFont.truetype(KHMER_REG_PATH, 15, index=0),
        "kh_body_b": ImageFont.truetype(KHMER_BOLD_PATH, 15, index=1),
        "kh_sub": ImageFont.truetype(KHMER_BOLD_PATH, 16, index=1),
        "kh_sub_sm": ImageFont.truetype(KHMER_BOLD_PATH, 14, index=1),
        "kh_code": ImageFont.truetype(KHMER_REG_PATH, 13, index=0),
        "mono_xs": ImageFont.truetype(MONO_PATH, 11, index=0),
        "mono_xs_b": ImageFont.truetype(MONO_PATH, 11, index=1),
        "mono_sm": ImageFont.truetype(MONO_PATH, 12, index=0),
        "mono_sm_b": ImageFont.truetype(MONO_PATH, 12, index=1),
        "mono_code": ImageFont.truetype(MONO_PATH, 13, index=0),
        "mono_code_b": ImageFont.truetype(MONO_PATH, 13, index=1),
        "mono_out": ImageFont.truetype(MONO_PATH, 12, index=0),
    }


def wrap_text_px(
    text: str, font: ImageFont.FreeTypeFont, max_width: int, max_lines: int = 3
) -> list[str]:
    text = clean_khmer_glyphs(clean_markdown(text))
    words = text.split(" ")
    lines: list[str] = []
    cur = ""
    for w in words:
        cand = f"{cur} {w}".strip() if cur else w
        if font.getlength(cand) <= max_width:
            cur = cand
        else:
            if cur:
                lines.append(cur)
                cur = w
            else:
                acc = ""
                for ch in w:
                    if font.getlength(acc + ch) <= max_width:
                        acc += ch
                    else:
                        if acc:
                            lines.append(acc)
                        acc = ch
                cur = acc
    if cur:
        lines.append(cur)

    if len(lines) > max_lines:
        kept = lines[:max_lines]
        last = kept[-1]
        while last and font.getlength(last + "...") > max_width:
            last = last[:-1]
        kept[-1] = last + "..."
        return kept
    return lines


def draw_code_line(
    draw: ImageDraw.ImageDraw,
    x: int,
    y: int,
    line_text: str,
    fonts: dict[str, ImageFont.FreeTypeFont],
    max_x: int = 1244,
) -> float:
    cx = float(x)
    clean_line = clean_khmer_glyphs(line_text)
    for tok in TOKEN_RE.findall(clean_line):
        if not tok:
            continue
        if tok.startswith("#"):
            color = (125, 152, 188)
            fnt = fonts["kh_code"] if has_khmer(tok) else fonts["mono_code"]
        elif tok.startswith(('"', "'", 'f"', "f'")):
            color = (110, 231, 183)
            fnt = fonts["kh_code"] if has_khmer(tok) else fonts["mono_code"]
        elif tok in PY_KEYWORDS:
            color = (196, 181, 253)
            fnt = fonts["mono_code_b"]
        elif tok in PY_BUILTINS:
            color = (96, 165, 250)
            fnt = fonts["mono_code"]
        elif tok[0].isdigit():
            color = (251, 191, 36)
            fnt = fonts["mono_code"]
        else:
            color = (226, 232, 240)
            fnt = fonts["kh_code"] if has_khmer(tok) else fonts["mono_code"]

        w = fnt.getlength(tok)
        if cx + w > max_x:
            draw.text((cx, y), "...", font=fonts["mono_code"], fill=(148, 163, 184))
            return cx + 24
        draw.text((cx, y), tok, font=fnt, fill=color)
        cx += w
    return cx


# ---------------------------------------------------------------------------
# 14 Animated Real-World Visual Diagram Renderers (Stage: x=22..624, y=78..288)
# ---------------------------------------------------------------------------

def _draw_arrow(
    draw: ImageDraw.ImageDraw,
    x1: float,
    y1: float,
    x2: float,
    y2: float,
    color: tuple[int, int, int],
    width: int = 2,
) -> None:
    draw.line((x1, y1, x2, y2), fill=color, width=width)
    ang = math.atan2(y2 - y1, x2 - x1)
    sz = 7
    p1 = (x2, y2)
    p2 = (x2 - sz * math.cos(ang - 0.5), y2 - sz * math.sin(ang - 0.5))
    p3 = (x2 - sz * math.cos(ang + 0.5), y2 - sz * math.sin(ang + 0.5))
    draw.polygon([p1, p2, p3], fill=color)


def _draw_glow_dot(
    draw: ImageDraw.ImageDraw,
    cx: float,
    cy: float,
    r: float,
    color: tuple[int, int, int],
) -> None:
    soft = mix_rgb((15, 24, 46), color, 0.35)
    draw.ellipse((cx - r * 1.9, cy - r * 1.9, cx + r * 1.9, cy + r * 1.9), fill=soft)
    draw.ellipse((cx - r, cy - r, cx + r, cy + r), fill=color)


def draw_real_world_visual(
    draw: ImageDraw.ImageDraw,
    visual_type: str,
    real_world_label: str,
    accent: tuple[int, int, int],
    t: float,
    active_step: int,
    fonts: dict[str, ImageFont.FreeTypeFont],
) -> None:
    """
    Renders the top-left Animated Real-World Visual Stage (x=22..624, y=78..288).
    `t` runs continuously from 0.0 to 1.0 across the slide; `active_step` is 0, 1, or 2.
    """
    sx, sy, sw, sh = 22, 78, 602, 210
    card_bg = (15, 24, 46)
    border = mix_rgb((42, 60, 98), accent, 0.4)
    emerald = (16, 185, 129)
    amber = (245, 158, 11)
    sky = (56, 189, 248)
    rose = (244, 63, 94)
    violet = (167, 139, 250)

    draw.rounded_rectangle((sx, sy, sx + sw, sy + sh), radius=12, fill=card_bg, outline=border, width=1)

    # Top analogy header strip
    draw.rounded_rectangle((sx + 1, sy + 1, sx + sw - 1, sy + 34), radius=11, fill=(21, 33, 62))
    draw.rectangle((sx + 1, sy + 24, sx + sw - 1, sy + 34), fill=(21, 33, 62))
    draw.line((sx + 1, sy + 34, sx + sw - 1, sy + 34), fill=(36, 52, 86), width=1)

    # Live pulsing dot
    pulse = 0.5 + 0.5 * math.sin(t * math.pi * 10)
    dot_c = mix_rgb(accent, (255, 255, 255), 0.35 * pulse)
    draw.ellipse((sx + 14, sy + 12, sx + 24, sy + 22), fill=dot_c)
    rw_lines = wrap_text_px(f"Real-World Visual: {real_world_label}", fonts["kh_badge"], sw - 42, 1)
    draw.text((sx + 32, sy + 8), rw_lines[0] if rw_lines else "", font=fonts["kh_badge"], fill=(226, 232, 240))

    # Inner diagram canvas: x = sx+16 .. sx+sw-16 (570px), y = sy+42 .. sy+sh-12 (156px)
    ix, iy, iw, ih = sx + 16, sy + 44, sw - 32, sh - 56
    cy = iy + ih // 2
    cycle = (t * 2.5) % 1.0

    if visual_type == "pipeline":
        nodes = [
            ("1. Code", "print('Hi')", sky),
            ("2. Python", "Interpreter", accent),
            ("3. Result", "Web / AI / App", emerald),
        ]
        nw, nh = 148, 78
        xs = [ix + 12, ix + iw // 2 - nw // 2, ix + iw - nw - 12]
        for i, (title, sub, col) in enumerate(nodes):
            is_act = i <= active_step
            bg_c = mix_rgb((22, 34, 62), col, 0.24 if i == active_step else 0.10)
            out_c = col if i == active_step else (mix_rgb((48, 65, 102), col, 0.5) if is_act else (48, 65, 102))
            ny = cy - nh // 2 - (4 if i == active_step else 0)
            draw.rounded_rectangle((xs[i], ny, xs[i] + nw, ny + nh), radius=10, fill=bg_c, outline=out_c, width=2 if i == active_step else 1)
            draw.text((xs[i] + 14, ny + 14), title, font=fonts["mono_sm_b"], fill=col if is_act else (148, 163, 184))
            draw.text((xs[i] + 14, ny + 42), sub, font=fonts["mono_xs"], fill=(226, 232, 240))
        for i in range(2):
            x_a = xs[i] + nw + 4
            x_b = xs[i + 1] - 6
            _draw_arrow(draw, x_a, cy, x_b, cy, accent if active_step >= i else (71, 85, 105), 2)
            px = x_a + (x_b - x_a) * ((t * 3.0 + i * 0.5) % 1.0)
            _draw_glow_dot(draw, px, cy, 4.5, emerald if i == 1 else sky)

    elif visual_type == "boxes":
        items = [
            ("name", '"Sokha"', "str", sky),
            ("age", "20", "int", amber),
            ("price", "4.50", "float", emerald),
        ]
        bw, bh = 152, 92
        gap = (iw - 3 * bw) // 4
        for i, (k, v, typ, col) in enumerate(items):
            bx = ix + gap + i * (bw + gap)
            pop = int(6 * math.sin(t * math.pi * 4 + i)) if i == active_step else 0
            by = cy - bh // 2 - pop + 6
            is_act = i <= active_step
            # 3D lid flap
            lid_c = mix_rgb((24, 38, 70), col, 0.35 if is_act else 0.12)
            draw.polygon([(bx + 8, by - 12), (bx + bw - 8, by - 12), (bx + bw, by), (bx, by)], fill=lid_c, outline=col if i == active_step else (51, 65, 98))
            draw.rounded_rectangle((bx, by, bx + bw, by + bh), radius=8, fill=(22, 34, 62), outline=col if i == active_step else (51, 65, 98), width=2 if i == active_step else 1)
            # Label tag
            draw.rounded_rectangle((bx + 10, by + 8, bx + bw - 10, by + 30), radius=5, fill=mix_rgb((15, 24, 46), col, 0.32))
            draw.text((bx + 18, by + 12), f"{k} ({typ})", font=fonts["mono_xs_b"], fill=col)
            # Stored value
            draw.text((bx + 18, by + 46), v if is_act else "???", font=fonts["mono_code_b"], fill=(248, 250, 252) if is_act else (100, 116, 139))

    elif visual_type == "calculator":
        # Left inputs -> Operator Engine -> LCD Output
        draw.rounded_rectangle((ix + 10, iy + 14, ix + 150, iy + ih - 14), radius=10, fill=(22, 34, 62), outline=sky, width=1)
        draw.text((ix + 24, iy + 26), "INPUTS", font=fonts["mono_xs_b"], fill=sky)
        draw.text((ix + 24, iy + 54), "a = 17", font=fonts["mono_code_b"], fill=(248, 250, 252))
        draw.text((ix + 24, iy + 84), "b = 5", font=fonts["mono_code_b"], fill=(248, 250, 252))

        ops = ["+", "-", "*", "//", "%"]
        act_op = int(t * 5) % len(ops)
        ox = ix + 190
        draw.rounded_rectangle((ox, iy + 14, ox + 178, iy + ih - 14), radius=10, fill=(20, 32, 58), outline=accent, width=2)
        draw.text((ox + 16, iy + 24), "OPERATORS", font=fonts["mono_xs_b"], fill=accent)
        for idx, op in enumerate(ops):
            bx = ox + 14 + (idx % 3) * 52
            by = iy + 50 + (idx // 3) * 40
            sel = idx == act_op
            draw.rounded_rectangle((bx, by, bx + 44, by + 30), radius=6, fill=accent if sel else (30, 44, 78))
            draw.text((bx + 12, by + 7), op, font=fonts["mono_sm_b"], fill=(255, 255, 255) if sel else (186, 200, 224))

        _draw_arrow(draw, ix + 152, cy, ox - 4, cy, sky, 2)
        _draw_arrow(draw, ox + 180, cy, ix + 404, cy, emerald, 2)

        rx = ix + 408
        draw.rounded_rectangle((rx, iy + 14, ix + iw - 8, iy + ih - 14), radius=10, fill=(14, 42, 42), outline=emerald, width=2)
        draw.text((rx + 14, iy + 26), "RESULT", font=fonts["mono_xs_b"], fill=emerald)
        results = ["22", "12", "85", "3", "2"]
        draw.text((rx + 14, iy + 56), f"17 {ops[act_op]} 5", font=fonts["mono_sm"], fill=(186, 230, 253))
        draw.text((rx + 14, iy + 84), f"= {results[act_op]}", font=fonts["mono_code_b"], fill=(110, 231, 183))

    elif visual_type == "logic_gates":
        a_on = True
        b_on = active_step != 1
        gate = ["AND", "OR", "NOT"][active_step % 3]
        out_on = (a_on and b_on) if gate == "AND" else ((a_on or b_on) if gate == "OR" else (not b_on))
        # Sensors A & B
        for idx, (lbl, val) in enumerate([("Sensor A", a_on), ("Sensor B", b_on)]):
            sy_pos = iy + 18 + idx * 66
            col = emerald if val else rose
            draw.rounded_rectangle((ix + 12, sy_pos, ix + 152, sy_pos + 48), radius=8, fill=(22, 34, 62), outline=col, width=2)
            draw.text((ix + 24, sy_pos + 8), lbl, font=fonts["mono_xs"], fill=(186, 200, 224))
            draw.text((ix + 24, sy_pos + 25), "True" if val else "False", font=fonts["mono_sm_b"], fill=col)
            _draw_arrow(draw, ix + 154, sy_pos + 24, ix + 226, cy + (-14 if idx == 0 else 14), col, 2)
        # Gate box
        draw.rounded_rectangle((ix + 230, cy - 36, ix + 340, cy + 36), radius=18, fill=mix_rgb((22, 34, 62), accent, 0.35), outline=accent, width=2)
        draw.text((ix + 264, cy - 9), gate, font=fonts["mono_code_b"], fill=(255, 255, 255))
        # Output Door Status
        out_c = emerald if out_on else rose
        _draw_arrow(draw, ix + 342, cy, ix + 404, cy, out_c, 2)
        px = ix + 342 + 60 * cycle
        _draw_glow_dot(draw, px, cy, 4, out_c)
        draw.rounded_rectangle((ix + 408, cy - 42, ix + iw - 10, cy + 42), radius=10, fill=mix_rgb((15, 24, 46), out_c, 0.22), outline=out_c, width=2)
        draw.text((ix + 422, cy - 26), "DOOR ACCESS", font=fonts["mono_xs_b"], fill=out_c)
        draw.text((ix + 422, cy + 2), "GRANTED" if out_on else "LOCKED", font=fonts["mono_code_b"], fill=(255, 255, 255))

    elif visual_type == "flowchart":
        # Diamond condition in center-left, branching True (top-right) & False (bottom-right)
        dx, dy = ix + 140, cy
        diamond = [(dx, dy - 42), (dx + 88, dy), (dx, dy + 42), (dx - 88, dy)]
        draw.polygon(diamond, fill=mix_rgb((22, 34, 62), accent, 0.3), outline=accent)
        draw.text((dx - 44, dy - 14), "score >= 80", font=fonts["mono_xs_b"], fill=(248, 250, 252))
        draw.text((dx - 24, dy + 4), "if ?", font=fonts["mono_xs"], fill=sky)

        # True branch
        tx, ty = ix + 330, iy + 18
        is_true_hi = active_step != 1
        draw.line((dx + 88, dy, dx + 125, dy, dx + 125, ty + 24, tx - 4, ty + 24), fill=emerald if is_true_hi else (71, 85, 105), width=2)
        draw.rounded_rectangle((tx, ty, ix + iw - 12, ty + 48), radius=8, fill=mix_rgb((20, 32, 58), emerald, 0.26 if is_true_hi else 0.08), outline=emerald, width=2 if is_true_hi else 1)
        draw.text((tx + 14, ty + 8), "True -> PASS (Grade A)", font=fonts["mono_xs_b"], fill=emerald)
        draw.text((tx + 14, ty + 26), "Run if-block", font=fonts["mono_xs"], fill=(226, 232, 240))

        # False branch
        fx, fy = ix + 330, iy + ih - 66
        is_false_hi = active_step == 1
        draw.line((dx + 88, dy, dx + 125, dy, dx + 125, fy + 24, fx - 4, fy + 24), fill=amber if is_false_hi else (71, 85, 105), width=2)
        draw.rounded_rectangle((fx, fy, ix + iw - 12, fy + 48), radius=8, fill=mix_rgb((20, 32, 58), amber, 0.26 if is_false_hi else 0.08), outline=amber, width=2 if is_false_hi else 1)
        draw.text((fx + 14, fy + 8), "False -> RETRY (else)", font=fonts["mono_xs_b"], fill=amber)
        draw.text((fx + 14, fy + 26), "Run else-block", font=fonts["mono_xs"], fill=(226, 232, 240))

        # Moving token
        target_y = (ty + 24) if is_true_hi else (fy + 24)
        token_x = dx + 88 + (tx - (dx + 88)) * cycle
        token_y = dy if cycle < 0.35 else target_y
        _draw_glow_dot(draw, token_x, token_y, 5, emerald if is_true_hi else amber)

    elif visual_type == "loop_orbit":
        # Circular racetrack on left + live lap counter on right
        ocx, ocy, rx, ry = ix + 150, cy, 108, 52
        draw.ellipse((ocx - rx, ocy - ry, ocx + rx, ocy + ry), outline=(51, 65, 98), width=6)
        draw.ellipse((ocx - rx, ocy - ry, ocx + rx, ocy + ry), outline=accent, width=2)
        ang = t * math.pi * 6
        px = ocx + rx * math.cos(ang)
        py = ocy + ry * math.sin(ang)
        _draw_glow_dot(draw, px, py, 7, emerald)
        lap = (int(t * 5) % 5) + 1
        draw.text((ocx - 34, ocy - 14), f"Lap {lap}/5", font=fonts["mono_code_b"], fill=(248, 250, 252))
        draw.text((ocx - 42, ocy + 6), "repeat...", font=fonts["mono_xs"], fill=sky)

        # Right iteration steps
        rx_box = ix + 296
        draw.rounded_rectangle((rx_box, iy + 14, ix + iw - 10, iy + ih - 14), radius=10, fill=(20, 32, 58), outline=(51, 65, 98), width=1)
        draw.text((rx_box + 14, iy + 22), "ITERATION TRACE", font=fonts["mono_xs_b"], fill=accent)
        for i in range(1, 5):
            row_y = iy + 44 + (i - 1) * 23
            is_cur = i == min(lap, 4)
            if is_cur:
                draw.rounded_rectangle((rx_box + 10, row_y - 2, ix + iw - 20, row_y + 18), radius=4, fill=mix_rgb((20, 32, 58), emerald, 0.3))
            draw.text((rx_box + 18, row_y), f"i = {i}  ->  total += {i}", font=fonts["mono_xs_b" if is_cur else "mono_xs"], fill=(255, 255, 255) if is_cur else (148, 163, 184))

    elif visual_type == "list_cells":
        vals = ['"Py"', '"JS"', '"Go"', '"C+"', '"RS"']
        cw, ch = 92, 62
        start_x = ix + (iw - len(vals) * (cw + 10)) // 2
        scan_idx = int(t * 5) % len(vals)
        for i, val in enumerate(vals):
            cx_pos = start_x + i * (cw + 10)
            cy_pos = cy - 20
            is_hi = i == scan_idx
            col = emerald if is_hi else accent
            draw.rounded_rectangle((cx_pos, cy_pos, cx_pos + cw, cy_pos + ch), radius=8, fill=mix_rgb((22, 34, 62), col, 0.32 if is_hi else 0.1), outline=col if is_hi else (56, 74, 112), width=2 if is_hi else 1)
            draw.text((cx_pos + 24, cy_pos + 20), val, font=fonts["mono_code_b"], fill=(248, 250, 252))
            # Positive index above, negative below
            draw.text((cx_pos + 32, cy_pos - 20), f"[{i}]", font=fonts["mono_xs_b"], fill=emerald if is_hi else sky)
            draw.text((cx_pos + 28, cy_pos + ch + 8), f"[{i - len(vals)}]", font=fonts["mono_xs"], fill=(148, 163, 184))
        # Animated slice bracket indicator
        draw.text((start_x, iy + ih - 18), f"Active Index: items[{scan_idx}] == {vals[scan_idx]}", font=fonts["mono_xs_b"], fill=amber)

    elif visual_type == "venn_set":
        # Two overlapping circles A & B
        r = 56
        c1x, c2x = ix + 158, ix + 234
        draw.ellipse((c1x - r, cy - r, c1x + r, cy + r), fill=mix_rgb(card_bg, sky, 0.28), outline=sky, width=2)
        draw.ellipse((c2x - r, cy - r, c2x + r, cy + r), fill=mix_rgb(card_bg, violet, 0.28), outline=violet, width=2)
        # Pulsing intersection dot
        _draw_glow_dot(draw, (c1x + c2x) // 2, cy, 8 + 2 * math.sin(t * 10), emerald)
        draw.text((c1x - 42, cy - 8), "Set A", font=fonts["mono_xs_b"], fill=sky)
        draw.text((c2x + 8, cy - 8), "Set B", font=fonts["mono_xs_b"], fill=violet)
        draw.text(((c1x + c2x) // 2 - 14, cy - 28), "A & B", font=fonts["mono_xs_b"], fill=emerald)

        # Right legend
        lx = ix + 332
        draw.rounded_rectangle((lx, iy + 14, ix + iw - 10, iy + ih - 14), radius=10, fill=(20, 32, 58), outline=(51, 65, 98), width=1)
        ops = [("A | B  Union", sky), ("A & B  Shared", emerald), ("A - B  Only A", amber)]
        for i, (txt, col) in enumerate(ops):
            ry_pos = iy + 28 + i * 34
            is_act = i == active_step
            if is_act:
                draw.rounded_rectangle((lx + 8, ry_pos - 4, ix + iw - 18, ry_pos + 22), radius=5, fill=mix_rgb((20, 32, 58), col, 0.28))
            draw.text((lx + 16, ry_pos), txt, font=fonts["mono_sm_b" if is_act else "mono_sm"], fill=col)

    elif visual_type == "dict_card":
        # Real-world Student ID Card with Key -> Value laser lookup
        draw.rounded_rectangle((ix + 16, iy + 10, ix + iw - 16, iy + ih - 10), radius=10, fill=(20, 32, 58), outline=accent, width=2)
        draw.text((ix + 30, iy + 18), "DICTIONARY RECORD  { key : value }", font=fonts["mono_xs_b"], fill=accent)
        pairs = [('"name"', '"Sokha"', sky), ('"score"', "95", emerald), ('"grade"', '"A"', amber)]
        hi_idx = int(t * 3) % len(pairs)
        for i, (k, v, col) in enumerate(pairs):
            ry_pos = iy + 46 + i * 32
            is_hi = i == hi_idx
            draw.rounded_rectangle((ix + 30, ry_pos, ix + 180, ry_pos + 24), radius=5, fill=mix_rgb((15, 24, 46), col, 0.35 if is_hi else 0.12), outline=col if is_hi else (51, 65, 98))
            draw.text((ix + 42, ry_pos + 4), k, font=fonts["mono_xs_b"], fill=col)
            _draw_arrow(draw, ix + 186, ry_pos + 12, ix + 276, ry_pos + 12, col if is_hi else (71, 85, 105), 2)
            if is_hi:
                _draw_glow_dot(draw, ix + 186 + 88 * cycle, ry_pos + 12, 4, col)
            draw.rounded_rectangle((ix + 282, ry_pos, ix + iw - 32, ry_pos + 24), radius=5, fill=(15, 24, 46), outline=col if is_hi else (51, 65, 98))
            draw.text((ix + 296, ry_pos + 4), v, font=fonts["mono_xs_b"], fill=(248, 250, 252))

    elif visual_type == "function_machine":
        # Input hopper -> Machine Body (def) -> Return Output
        draw.rounded_rectangle((ix + 12, cy - 30, ix + 136, cy + 30), radius=8, fill=(22, 34, 62), outline=sky, width=2)
        draw.text((ix + 24, cy - 20), "INPUT", font=fonts["mono_xs_b"], fill=sky)
        draw.text((ix + 24, cy + 2), "x = 5", font=fonts["mono_sm_b"], fill=(248, 250, 252))

        _draw_arrow(draw, ix + 138, cy, ix + 196, cy, sky, 2)
        _draw_glow_dot(draw, ix + 138 + 56 * cycle, cy, 4.5, sky)

        # Machine box with rotating indicator ring
        mx1, my1, mx2, my2 = ix + 200, iy + 16, ix + 372, iy + ih - 16
        draw.rounded_rectangle((mx1, my1, mx2, my2), radius=14, fill=mix_rgb((22, 34, 62), accent, 0.3), outline=accent, width=2)
        draw.text((mx1 + 20, my1 + 14), "def square(x):", font=fonts["mono_xs_b"], fill=violet)
        draw.text((mx1 + 20, my1 + 38), "  return x * x", font=fonts["mono_xs"], fill=(226, 232, 240))
        # Animated gear dot inside machine
        gx = (mx1 + mx2) // 2 + 26 * math.cos(t * 10)
        gy = my2 - 26 + 8 * math.sin(t * 10)
        _draw_glow_dot(draw, gx, gy, 5, amber)

        _draw_arrow(draw, mx2 + 2, cy, ix + 432, cy, emerald, 2)
        _draw_glow_dot(draw, mx2 + 2 + 56 * cycle, cy, 4.5, emerald)

        draw.rounded_rectangle((ix + 436, cy - 30, ix + iw - 10, cy + 30), radius=8, fill=mix_rgb((15, 24, 46), emerald, 0.25), outline=emerald, width=2)
        draw.text((ix + 448, cy - 20), "RETURN", font=fonts["mono_xs_b"], fill=emerald)
        draw.text((ix + 448, cy + 2), "25", font=fonts["mono_code_b"], fill=(255, 255, 255))

    elif visual_type == "string_tape":
        chars = list("Python")
        cw, ch = 72, 56
        start_x = ix + (iw - len(chars) * (cw + 8)) // 2
        hi = int(t * 6) % len(chars)
        for i, ch_txt in enumerate(chars):
            cx_pos = start_x + i * (cw + 8)
            cy_pos = cy - 22
            is_hi = i == hi or (active_step == 2 and i < 3)
            col = emerald if is_hi else sky
            draw.rounded_rectangle((cx_pos, cy_pos, cx_pos + cw, cy_pos + ch), radius=8, fill=mix_rgb((22, 34, 62), col, 0.32 if is_hi else 0.1), outline=col, width=2 if is_hi else 1)
            draw.text((cx_pos + 28, cy_pos + 16), ch_txt, font=fonts["mono_code_b"], fill=(255, 255, 255))
            draw.text((cx_pos + 28, cy_pos - 18), str(i), font=fonts["mono_xs_b"], fill=sky)
            draw.text((cx_pos + 24, cy_pos + ch + 6), str(i - len(chars)), font=fonts["mono_xs"], fill=(148, 163, 184))
        draw.text((start_x, iy + ih - 18), 's[0:3] -> "Pyt"   |   s[-1] -> "n"', font=fonts["mono_xs_b"], fill=amber)

    elif visual_type == "file_shield":
        # Left Document -> Center Protective Shield (try/except) -> Right Safe App
        draw.rounded_rectangle((ix + 16, cy - 42, ix + 156, cy + 42), radius=10, fill=(22, 34, 62), outline=sky, width=2)
        draw.text((ix + 30, cy - 28), "data.txt", font=fonts["mono_sm_b"], fill=sky)
        draw.line((ix + 30, cy - 4, ix + 136, cy - 4), fill=(100, 116, 139), width=2)
        draw.line((ix + 30, cy + 10, ix + 120, cy + 10), fill=(100, 116, 139), width=2)
        draw.line((ix + 30, cy + 24, ix + 104, cy + 24), fill=(100, 116, 139), width=2)

        _draw_arrow(draw, ix + 158, cy, ix + 224, cy, amber, 2)
        _draw_glow_dot(draw, ix + 158 + 64 * cycle, cy, 4.5, amber)

        # Shield polygon
        scx = ix + 285
        shield = [
            (scx, cy - 46),
            (scx + 54, cy - 28),
            (scx + 44, cy + 20),
            (scx, cy + 48),
            (scx - 44, cy + 20),
            (scx - 54, cy - 28),
        ]
        draw.polygon(shield, fill=mix_rgb((22, 34, 62), emerald, 0.3), outline=emerald)
        draw.text((scx - 24, cy - 16), "try /", font=fonts["mono_xs_b"], fill=(255, 255, 255))
        draw.text((scx - 26, cy + 2), "except", font=fonts["mono_xs_b"], fill=emerald)

        _draw_arrow(draw, scx + 56, cy, ix + 408, cy, emerald, 2)
        draw.rounded_rectangle((ix + 412, cy - 38, ix + iw - 10, cy + 38), radius=10, fill=mix_rgb((15, 24, 46), emerald, 0.22), outline=emerald, width=2)
        draw.text((ix + 426, cy - 22), "APP STATUS", font=fonts["mono_xs_b"], fill=emerald)
        draw.text((ix + 426, cy + 4), "SAFE & RUNNING", font=fonts["mono_xs_b"], fill=(255, 255, 255))

    elif visual_type == "oop_blueprint":
        # Left Blueprint (class) stamping out 2 Object cards on right
        draw.rounded_rectangle((ix + 12, iy + 12, ix + 216, iy + ih - 12), radius=10, fill=(14, 34, 68), outline=sky, width=2)
        draw.text((ix + 24, iy + 22), "BLUEPRINT: class Dog", font=fonts["mono_xs_b"], fill=sky)
        draw.line((ix + 24, iy + 42, ix + 202, iy + 42), fill=(46, 86, 138), width=1)
        draw.text((ix + 24, iy + 52), "attr: name, breed", font=fonts["mono_xs"], fill=(203, 213, 225))
        draw.text((ix + 24, iy + 74), "def bark(self):", font=fonts["mono_xs"], fill=violet)
        draw.text((ix + 24, iy + 96), "  return 'Woof!'", font=fonts["mono_xs"], fill=emerald)

        objs = [("Object 1: d1", 'name="Milo"', emerald), ("Object 2: d2", 'name="Luna"', amber)]
        for i, (otitle, osub, col) in enumerate(objs):
            oy = iy + 12 + i * 70
            _draw_arrow(draw, ix + 218, cy, ix + 312, oy + 28, col, 2)
            _draw_glow_dot(draw, ix + 218 + 90 * ((cycle + i * 0.5) % 1.0), cy + (oy + 28 - cy) * ((cycle + i * 0.5) % 1.0), 4, col)
            draw.rounded_rectangle((ix + 316, oy, ix + iw - 10, oy + 56), radius=8, fill=mix_rgb((22, 34, 62), col, 0.22), outline=col, width=2 if active_step == i + 1 else 1)
            draw.text((ix + 330, oy + 10), otitle, font=fonts["mono_xs_b"], fill=col)
            draw.text((ix + 330, oy + 30), osub, font=fonts["mono_xs"], fill=(248, 250, 252))

    else:  # data_chart
        # Animated bar chart + trend line
        base_y = iy + ih - 24
        draw.line((ix + 36, base_y, ix + iw - 24, base_y), fill=(71, 85, 105), width=2)
        draw.line((ix + 36, iy + 14, ix + 36, base_y), fill=(71, 85, 105), width=2)
        bars = [("Q1", 48, sky), ("Q2", 72, accent), ("Q3", 62, violet), ("Q4", 96, emerald), ("Q5", 84, amber)]
        grow = min(1.0, 0.35 + t * 1.1)
        pts = []
        for i, (lbl, val, col) in enumerate(bars):
            bx = ix + 64 + i * 96
            bh = int(val * grow)
            by = base_y - bh
            draw.rounded_rectangle((bx, by, bx + 54, base_y - 1), radius=5, fill=col)
            draw.text((bx + 16, base_y + 4), lbl, font=fonts["mono_xs_b"], fill=(203, 213, 225))
            draw.text((bx + 14, by - 22), str(int(val * grow)), font=fonts["mono_xs_b"], fill=col)
            pts.append((bx + 27, by - 4))
        for i in range(len(pts) - 1):
            draw.line((pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]), fill=(255, 255, 255), width=2)
        for px, py in pts:
            draw.ellipse((px - 3, py - 3, px + 3, py + 3), fill=(255, 255, 255))


# ---------------------------------------------------------------------------
# Slide Frame Composition (Cached Static Chrome + Dynamic Per-Frame Overlays)
# ---------------------------------------------------------------------------

def _safe_run_python_stdout(code: str) -> str:
    blocked = ("input(", "open(", "requests", "numpy", "pandas", "matplotlib", "os.remove", "shutil", "subprocess", "while True")
    if any(b in code for b in blocked):
        return ""
    try:
        res = subprocess.run(
            [sys.executable, "-c", code],
            capture_output=True,
            text=True,
            timeout=1.5,
        )
        if res.returncode == 0 and res.stdout.strip():
            return res.stdout.strip()
    except Exception:
        pass
    return ""


def extract_code_and_output(slide: dict[str, Any]) -> tuple[list[str], list[str]]:
    raw_code = (slide.get("code") or "").strip()
    if raw_code:
        code_lines = raw_code.splitlines()[:13]
    else:
        # Build a clean summary code/concept snippet for non-code slides so right pane is rich
        code_lines = [f"# {clean_markdown(slide['title'])}"]
        for b in (slide.get("keyPoints") or [])[:5]:
            bt = clean_khmer_glyphs(clean_markdown(b))
            if len(bt) > 54:
                bt = bt[:51] + "..."
            code_lines.append(f"# - {bt}")
        if len(code_lines) == 1 and slide.get("lead"):
            lead_txt = clean_khmer_glyphs(clean_markdown(slide["lead"]))
            code_lines.append(f"# {lead_txt[:56]}")

    raw_out = (slide.get("expectedOutput") or "").strip()
    if not raw_out and raw_code:
        raw_out = _safe_run_python_stdout(raw_code)
    if raw_out:
        out_lines = raw_out.splitlines()[:5]
    elif slide.get("tip"):
        out_lines = [f"Tip: {clean_markdown(slide['tip'])}"]
    else:
        out_lines = [f"Ready: {clean_markdown(slide['title'])}"]
    return code_lines, out_lines


def build_base_canvas(
    slide: dict[str, Any],
    mod: dict[str, Any],
    total_slides: int,
    script: dict[str, Any],
    active_step: int,
    fonts: dict[str, ImageFont.FreeTypeFont],
) -> Image.Image:
    """
    Pre-renders static header + 3 progressive Khmer teaching cards for `active_step` (0, 1, 2).
    """
    bg = (9, 15, 31)
    img = Image.new("RGB", (WIDTH, HEIGHT), bg)
    draw = ImageDraw.Draw(img)

    accent = hex_rgb(mod.get("color", "#3b82f6"))
    emerald = (16, 185, 129)

    # Top Header Bar
    draw.rounded_rectangle((22, 12, WIDTH - 22, 66), radius=12, fill=(18, 28, 52), outline=(42, 60, 98), width=1)
    pill_txt = f"SLIDE #{slide['slideNumber']:02d} / {total_slides:02d}"
    pill_w = int(fonts["mono_sm_b"].getlength(pill_txt)) + 20
    draw.rounded_rectangle((34, 22, 34 + pill_w, 56), radius=8, fill=accent)
    draw.text((44, 31), pill_txt, font=fonts["mono_sm_b"], fill=(255, 255, 255))

    # Chapter slide dots on right
    mod_slides = mod["slides"]
    dot_gap = 18 if len(mod_slides) > 10 else 22
    dots_w = len(mod_slides) * dot_gap + 14
    max_title_w = (WIDTH - 34 - dots_w) - (34 + pill_w + 14)
    title_str = f"ជំពូក {to_kh_num(mod['number'])} - {clean_markdown(slide['title'])}"
    t_lines = wrap_text_px(title_str, fonts["kh_title"], max_title_w, 1)
    draw.text((34 + pill_w + 14, 24), t_lines[0] if t_lines else title_str, font=fonts["kh_title"], fill=(248, 250, 252))

    dx = WIDTH - 32 - len(mod_slides) * dot_gap
    for s in mod_slides:
        sn = s["slideNumber"]
        is_cur = sn == slide["slideNumber"]
        is_past = sn < slide["slideNumber"]
        c = accent if is_cur else (emerald if is_past else (48, 65, 102))
        r = 6 if is_cur else 4
        draw.ellipse((dx + 6 - r, 39 - r, dx + 6 + r, 39 + r), fill=c)
        dx += dot_gap

    # Bottom-Left: 3 Progressive Khmer Teaching Cards (x=22..624, y=298..624)
    points = script["kh_points"]
    card_h = 100
    card_gap = 13
    for idx, pt in enumerate(points[:3]):
        cy1 = 298 + idx * (card_h + card_gap)
        cy2 = cy1 + card_h
        is_cur = idx == active_step
        is_done = idx < active_step

        c_bg = (
            mix_rgb((16, 26, 48), accent, 0.22)
            if is_cur
            else mix_rgb((16, 26, 48), emerald, 0.12)
            if is_done
            else (14, 22, 42)
        )
        c_border = accent if is_cur else (mix_rgb((42, 60, 98), emerald, 0.55) if is_done else (34, 48, 80))
        draw.rounded_rectangle((22, cy1, 624, cy2), radius=12, fill=c_bg, outline=c_border, width=2 if is_cur else 1)

        # Number badge
        b_col = accent if is_cur else (emerald if is_done else (42, 58, 92))
        draw.rounded_rectangle((36, cy1 + 18, 68, cy1 + 50), radius=8, fill=b_col)
        draw.text((48, cy1 + 26), str(idx + 1), font=fonts["mono_sm_b"], fill=(255, 255, 255) if (is_cur or is_done) else (148, 163, 184))

        # Step label & Khmer point text
        lbl = "កំពុងពន្យល់..." if is_cur else ("រួចរាល់" if is_done else f"ជំហានទី {to_kh_num(idx + 1)}")
        lbl_c = (147, 197, 253) if is_cur else ((110, 231, 183) if is_done else (100, 116, 139))
        draw.text((82, cy1 + 10), lbl, font=fonts["kh_badge"], fill=lbl_c)

        txt_c = (248, 250, 252) if is_cur else ((203, 213, 225) if is_done else (120, 136, 162))
        wrapped = wrap_text_px(pt, fonts["kh_body_b" if is_cur else "kh_body"], 526, 2)
        for li, line in enumerate(wrapped):
            draw.text((82, cy1 + 36 + li * 26), line, font=fonts["kh_body_b" if is_cur else "kh_body"], fill=txt_c)

    # Right Top Editor Container Chrome (x=640..1258, y=78..452)
    draw.rounded_rectangle((640, 78, 1258, 452), radius=12, fill=(13, 20, 38), outline=(42, 60, 98), width=1)
    draw.rounded_rectangle((641, 79, 1257, 112), radius=11, fill=(21, 32, 58))
    draw.rectangle((641, 102, 1257, 112), fill=(21, 32, 58))
    draw.line((641, 112, 1257, 112), fill=(36, 52, 86), width=1)
    for idx, col in enumerate([(239, 68, 68), (245, 158, 11), (16, 185, 129)]):
        draw.ellipse((656 + idx * 16, 90, 666 + idx * 16, 100), fill=col)
    fname = slide.get("codeTitle") or f"slide_{slide['slideNumber']:02d}.py"
    draw.text((714, 88), fname, font=fonts["mono_sm_b"], fill=(203, 213, 225))

    # Right Bottom Terminal Container Chrome (x=640..1258, y=462..624)
    draw.rounded_rectangle((640, 462, 1258, 624), radius=12, fill=(9, 16, 30), outline=(36, 62, 82), width=1)
    draw.rounded_rectangle((641, 463, 1257, 492), radius=11, fill=(15, 29, 46))
    draw.rectangle((641, 482, 1257, 492), fill=(15, 29, 46))
    draw.line((641, 492, 1257, 492), fill=(30, 56, 74), width=1)
    # Vector play triangle
    draw.polygon([(656, 471), (656, 483), (666, 477)], fill=emerald)
    draw.text((674, 471), "TERMINAL OUTPUT", font=fonts["mono_xs_b"], fill=emerald)

    # Bottom Subtitle Container Chrome (x=22..1258, y=636..708)
    draw.rounded_rectangle((22, 636, 1258, 708), radius=12, fill=(14, 23, 44), outline=(42, 60, 98), width=1)

    return img


def render_animated_frame(
    base_img: Image.Image,
    slide: dict[str, Any],
    mod: dict[str, Any],
    script: dict[str, Any],
    code_lines: list[str],
    out_lines: list[str],
    subtitle_text: str,
    active_step: int,
    slide_t: float,
    chapter_progress: float,
    speaking: bool,
    fonts: dict[str, ImageFont.FreeTypeFont],
) -> Image.Image:
    img = base_img.copy()
    draw = ImageDraw.Draw(img)

    accent = hex_rgb(mod.get("color", "#3b82f6"))
    emerald = (16, 185, 129)
    amber = (245, 158, 11)

    # 1. Animated Real-World Visual Diagram (top-left)
    draw_real_world_visual(
        draw=draw,
        visual_type=script["visual"],
        real_world_label=script["real_world"],
        accent=accent,
        t=slide_t,
        active_step=active_step,
        fonts=fonts,
    )

    # 2. Animated Code Editor (top-right)
    typing_phase = slide_t < 0.42
    done_phase = slide_t > 0.88
    if typing_phase:
        status_txt, status_c = "TYPING...", amber
    elif done_phase:
        status_txt, status_c = "DONE", emerald
    else:
        status_txt, status_c = "RUNNING...", accent
    sw = int(fonts["mono_xs_b"].getlength(status_txt)) + 18
    draw.rounded_rectangle((1244 - sw, 84, 1244, 104), radius=6, fill=mix_rgb((21, 32, 58), status_c, 0.35), outline=status_c, width=1)
    draw.text((1253 - sw, 88), status_txt, font=fonts["mono_xs_b"], fill=status_c)

    total_chars = max(1, sum(len(l) for l in code_lines))
    chars_budget = int(total_chars * min(1.0, slide_t / 0.40)) if typing_phase else total_chars
    exec_line = -1
    if not typing_phase and not done_phase and code_lines:
        run_ratio = (slide_t - 0.42) / 0.46
        exec_line = min(len(code_lines) - 1, int(run_ratio * len(code_lines)))

    chars_left = chars_budget
    line_h = 24
    for li, line in enumerate(code_lines):
        ly = 122 + li * line_h
        if ly + line_h > 444:
            break
        if li == exec_line:
            draw.rounded_rectangle((648, ly - 2, 1250, ly + line_h - 4), radius=5, fill=mix_rgb((13, 20, 38), accent, 0.25))
            draw.polygon([(654, ly + 4), (654, ly + 14), (662, ly + 9)], fill=emerald)
        draw.text((666, ly + 1), f"{li + 1:2d}", font=fonts["mono_xs"], fill=(90, 108, 140))

        if chars_left <= 0:
            continue
        visible = line[:chars_left]
        chars_left -= len(line)
        end_x = draw_code_line(draw, 694, ly, visible, fonts, max_x=1244)
        # Blinking caret during typing
        if typing_phase and chars_left <= 0 and int(slide_t * 16) % 2 == 0:
            draw.rectangle((end_x + 2, ly + 1, end_x + 9, ly + 17), fill=amber)

    # 3. Progressive Terminal Output (bottom-right)
    if slide_t >= 0.44:
        out_ratio = min(1.0, (slide_t - 0.44) / 0.42)
        visible_out_count = max(1, int(math.ceil(out_ratio * len(out_lines))))
        oy = 502
        for oline in out_lines[:visible_out_count]:
            wrapped = wrap_text_px(oline, fonts["mono_out"], 586, 2)
            for wl in wrapped:
                if oy > 604:
                    break
                fnt = fonts["kh_code"] if has_khmer(wl) else fonts["mono_out"]
                draw.text((656, oy), f"> {wl}", font=fnt, fill=(110, 231, 183))
                oy += 22
    else:
        draw.text((656, 506), "> Waiting for code execution...", font=fonts["mono_out"], fill=(100, 116, 139))

    # 4. Animated 8-bar Audio Waveform + Wrapped Khmer Subtitle + Progress Bar
    eq_x = 38
    for bi in range(8):
        amp = (0.25 + 0.75 * abs(math.sin(slide_t * 28.0 + bi * 0.9))) if speaking else 0.16
        bh = int(6 + 26 * amp)
        by1 = 670 - bh // 2
        by2 = 670 + bh // 2
        col = accent if bi % 2 == 0 else emerald
        draw.rounded_rectangle((eq_x + bi * 8, by1, eq_x + bi * 8 + 5, by2), radius=2, fill=col)

    sub_font = fonts["kh_sub"]
    sub_lines = wrap_text_px(subtitle_text, sub_font, 1118, 2)
    if len(sub_lines) > 1 and any(sub_font.getlength(l) > 1110 for l in sub_lines):
        sub_font = fonts["kh_sub_sm"]
        sub_lines = wrap_text_px(subtitle_text, sub_font, 1118, 2)
    sy_start = 654 if len(sub_lines) == 1 else 643
    for li, sl in enumerate(sub_lines):
        draw.text((116, sy_start + li * 26), sl, font=sub_font, fill=(248, 250, 252))

    # Progress bar along bottom edge of subtitle bar
    bar_x1, bar_x2, bar_y = 32, 1248, 701
    draw.rounded_rectangle((bar_x1, bar_y, bar_x2, bar_y + 4), radius=2, fill=(30, 44, 76))
    fill_x = bar_x1 + int((bar_x2 - bar_x1) * max(0.0, min(1.0, chapter_progress)))
    if fill_x > bar_x1 + 2:
        draw.rounded_rectangle((bar_x1, bar_y, fill_x, bar_y + 4), radius=2, fill=accent)

    return img


# ---------------------------------------------------------------------------
# Audio Mastering & 20fps Chapter Video Rendering
# ---------------------------------------------------------------------------

def master_cue_to_wav(
    src_mp3: Path, dst_wav: Path, pad_sec: float, preserve_pitch: bool = False
) -> float:
    if preserve_pitch:
        af = (
            "silenceremove=start_periods=1:start_silence=0.04:start_threshold=-42dB:"
            "stop_periods=-1:stop_silence=0.08:stop_threshold=-42dB,"
            "aresample=24000,"
            "highpass=f=70,"
            "equalizer=f=3200:width_type=o:w=1.3:g=1.2,"
            f"apad=pad_dur={pad_sec:.2f}"
        )
    else:
        af = (
            "silenceremove=start_periods=1:start_silence=0.04:start_threshold=-45dB:"
            "stop_periods=-1:stop_silence=0.07:stop_threshold=-45dB,"
            "asetrate=24000*1.03,aresample=24000,atempo=1.03,"
            "equalizer=f=220:width_type=o:w=1.2:g=1.4,"
            "equalizer=f=3400:width_type=o:w=1.3:g=1.6,"
            f"apad=pad_dur={pad_sec:.2f}"
        )
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-i",
            str(src_mp3),
            "-af",
            af,
            "-ar",
            "24000",
            "-ac",
            "1",
            "-c:a",
            "pcm_s16le",
            str(dst_wav),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    return probe_duration(dst_wav)


def render_module_video(
    mod: dict[str, Any],
    total_slides: int,
    tts_engine: str,
    client: Any,
    voice_id: str,
    model_id: str,
    render_only: bool = False,
) -> dict[str, Any]:
    OUT_VIDEOS_DIR.mkdir(parents=True, exist_ok=True)
    mod_id = mod["id"]
    mod_num = mod["number"]
    fonts = load_fonts()

    print(f"\n=== Chapter {mod_num}: {mod['title']} ({mod['slideCount']} slides) ===", flush=True)

    chapters: list[dict[str, Any]] = []
    vtt_cues: list[tuple[float, float, str]] = []
    poster_png = OUT_VIDEOS_DIR / f"chapter-{mod_num}-kh-poster.png"
    out_mp4 = OUT_VIDEOS_DIR / f"chapter-{mod_num}-kh.mp4"

    with tempfile.TemporaryDirectory(prefix=f"khvid_{mod_id}_") as td:
        tmp_dir = Path(td)
        wav_paths: list[Path] = []
        slide_timeline: list[dict[str, Any]] = []
        cursor_sec = 0.0

        # Pass 1: Master all cue clips into clean WAVs and build exact timeline
        for s_idx, slide in enumerate(mod["slides"]):
            script = get_slide_script(slide, mod)
            cues = list(script["cues"])
            slide_start = cursor_sec
            slide_num_str = f"{slide['slideNumber']:02d}"
            chapters.append(
                {
                    "slideNumber": slide["slideNumber"],
                    "slideId": slide["id"],
                    "title": f"ស្លាយ {to_kh_num(slide_num_str)}៖ {slide['title']}",
                    "heading": clean_markdown(script["real_world"])[:140],
                    "start": round(slide_start, 2),
                    "timeLabel": fmt_time_label(slide_start),
                }
            )

            cue_entries: list[dict[str, Any]] = []
            for c_idx, cue_text in enumerate(cues):
                raw_mp3 = AUDIO_CACHE / f"{slide['id']}_c{c_idx}.mp3"
                if render_only:
                    audio_path = cue_cache_path(tts_engine, voice_id, model_id, cue_text, raw_mp3)
                    if not audio_path.exists():
                        raise FileNotFoundError(f"Missing cached audio: {audio_path}")
                else:
                    audio_path = synthesize_cue(tts_engine, client, voice_id, cue_text, model_id, raw_mp3)

                pad_sec = 0.42 if c_idx == len(cues) - 1 else 0.22
                cue_wav = tmp_dir / f"s{s_idx:02d}_c{c_idx}.wav"
                dur = master_cue_to_wav(
                    audio_path,
                    cue_wav,
                    pad_sec,
                    preserve_pitch=(tts_engine in ("voxcpm", "elevenlabs")),
                )
                wav_paths.append(cue_wav)
                vtt_cues.append((cursor_sec + 0.05, cursor_sec + max(0.3, dur - pad_sec + 0.08), cue_text))
                cue_entries.append(
                    {
                        "text": cue_text,
                        "step": c_idx,
                        "start": cursor_sec,
                        "dur": dur,
                        "speech_dur": max(0.25, dur - pad_sec),
                    }
                )
                cursor_sec += dur

            slide_timeline.append(
                {
                    "slide": slide,
                    "script": script,
                    "start": slide_start,
                    "dur": cursor_sec - slide_start,
                    "cues": cue_entries,
                    "s_idx": s_idx,
                }
            )

        total_dur = max(0.5, cursor_sec)

        # Concatenate mastered WAVs into one chapter WAV
        concat_wav_txt = tmp_dir / "wav_concat.txt"
        concat_wav_txt.write_text(
            "\n".join(f"file '{w.as_posix()}'" for w in wav_paths) + "\n",
            encoding="utf-8",
        )
        chapter_wav = tmp_dir / "chapter_audio.wav"
        subprocess.run(
            [
                "ffmpeg",
                "-y",
                "-f",
                "concat",
                "-safe",
                "0",
                "-i",
                str(concat_wav_txt),
                "-af",
                "loudnorm=I=-16:TP=-1.5:LRA=11",
                "-ar",
                "24000",
                "-ac",
                "1",
                "-c:a",
                "pcm_s16le",
                str(chapter_wav),
            ],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )

        # Pass 2: Stream 20fps animated RGB24 frames directly into ffmpeg
        ff_cmd = [
            "ffmpeg",
            "-y",
            "-f",
            "rawvideo",
            "-vcodec",
            "rawvideo",
            "-pix_fmt",
            "rgb24",
            "-s",
            f"{WIDTH}x{HEIGHT}",
            "-r",
            str(FPS),
            "-i",
            "-",
            "-i",
            str(chapter_wav),
            "-c:v",
            "libx264",
            "-preset",
            "veryfast",
            "-crf",
            "23",
            "-pix_fmt",
            "yuv420p",
            "-c:a",
            "aac",
            "-b:a",
            "96k",
            "-ar",
            "24000",
            "-ac",
            "1",
            "-movflags",
            "+faststart",
            "-shortest",
            str(out_mp4),
        ]
        proc = subprocess.Popen(
            ff_cmd,
            stdin=subprocess.PIPE,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.PIPE,
        )
        assert proc.stdin is not None

        poster_saved = False
        target_poster_idx = 1 if len(slide_timeline) > 1 else 0
        global_frame = 0
        total_frames_est = max(1, int(round(total_dur * FPS)))

        for st in slide_timeline:
            slide = st["slide"]
            script = st["script"]
            code_lines, out_lines = extract_code_and_output(slide)
            slide_dur = max(0.5, st["dur"])

            # Pre-render 3 static base canvases (one per cue step)
            bases = [
                build_base_canvas(slide, mod, total_slides, script, step_i, fonts)
                for step_i in range(3)
            ]

            slide_end_frame = int(round((st["start"] + st["dur"]) * FPS))
            for c_entry in st["cues"]:
                step_i = min(2, c_entry["step"])
                cue_end_frame = int(round((c_entry["start"] + c_entry["dur"]) * FPS))
                while global_frame < cue_end_frame and global_frame < slide_end_frame:
                    now_sec = global_frame / FPS
                    slide_t = max(0.0, min(1.0, (now_sec - st["start"]) / slide_dur))
                    cue_elapsed = now_sec - c_entry["start"]
                    speaking = cue_elapsed <= c_entry["speech_dur"]
                    chap_prog = min(1.0, global_frame / total_frames_est)

                    frame_img = render_animated_frame(
                        base_img=bases[step_i],
                        slide=slide,
                        mod=mod,
                        script=script,
                        code_lines=code_lines,
                        out_lines=out_lines,
                        subtitle_text=c_entry["text"],
                        active_step=step_i,
                        slide_t=slide_t,
                        chapter_progress=chap_prog,
                        speaking=speaking,
                        fonts=fonts,
                    )

                    if not poster_saved and st["s_idx"] == target_poster_idx and slide_t >= 0.52:
                        frame_img.save(poster_png, "PNG")
                        poster_saved = True

                    proc.stdin.write(frame_img.tobytes())
                    global_frame += 1

        # Pad 4 extra frames so -shortest always closes cleanly on audio end
        if slide_timeline:
            last_st = slide_timeline[-1]
            last_code, last_out = extract_code_and_output(last_st["slide"])
            last_base = build_base_canvas(last_st["slide"], mod, total_slides, last_st["script"], 2, fonts)
            last_frame = render_animated_frame(
                base_img=last_base,
                slide=last_st["slide"],
                mod=mod,
                script=last_st["script"],
                code_lines=last_code,
                out_lines=last_out,
                subtitle_text=last_st["cues"][-1]["text"],
                active_step=2,
                slide_t=1.0,
                chapter_progress=1.0,
                speaking=False,
                fonts=fonts,
            )
            if not poster_saved:
                last_frame.save(poster_png, "PNG")
            raw_last = last_frame.tobytes()
            for _ in range(4):
                try:
                    proc.stdin.write(raw_last)
                except BrokenPipeError:
                    break

        proc.stdin.close()
        stderr_out = proc.stderr.read().decode("utf-8", errors="ignore") if proc.stderr else ""
        ret = proc.wait()
        if ret != 0:
            raise RuntimeError(f"ffmpeg failed for {mod_id} (code {ret}):\n{stderr_out[-1200:]}")

    out_vtt = OUT_VIDEOS_DIR / f"chapter-{mod_num}-kh.vtt"
    vtt_lines = ["WEBVTT", ""]
    for start, end, text in vtt_cues:
        vtt_lines.append(f"{fmt_vtt_ts(start)} --> {fmt_vtt_ts(end)}")
        vtt_lines.append(text)
        vtt_lines.append("")
    out_vtt.write_text("\n".join(vtt_lines), encoding="utf-8")

    final_dur = probe_duration(out_mp4)
    size_mb = out_mp4.stat().st_size / (1024 * 1024)
    print(f"  -> {out_mp4.name} ({fmt_time_label(final_dur)}, {size_mb:.2f} MB) + {out_vtt.name} + {poster_png.name}", flush=True)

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


def render_preview_slides(manifest: dict[str, Any], slide_ids: list[str], out_dir: Path) -> None:
    out_dir.mkdir(parents=True, exist_ok=True)
    fonts = load_fonts()
    lookup: dict[str, tuple[dict[str, Any], dict[str, Any]]] = {}
    for mod in manifest["modules"]:
        for slide in mod["slides"]:
            lookup[slide["id"]] = (slide, mod)

    for sid in slide_ids:
        if sid not in lookup:
            print(f"Warning: slide id {sid!r} not found", file=sys.stderr)
            continue
        slide, mod = lookup[sid]
        script = get_slide_script(slide, mod)
        code_lines, out_lines = extract_code_and_output(slide)
        base = build_base_canvas(slide, mod, manifest["totalSlides"], script, 1, fonts)
        frame = render_animated_frame(
            base_img=base,
            slide=slide,
            mod=mod,
            script=script,
            code_lines=code_lines,
            out_lines=out_lines,
            subtitle_text=script["cues"][1],
            active_step=1,
            slide_t=0.62,
            chapter_progress=0.55,
            speaking=True,
            fonts=fonts,
        )
        out_p = out_dir / f"preview_{sid}.png"
        frame.save(out_p, "PNG")
        print(f"Saved preview frame: {out_p}")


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


def resolve_tts(tts_arg: str, voice_id_arg: str | None) -> tuple[str, Any, str]:
    has_el = bool(os.environ.get("ELEVENLABS_API_KEY") or os.environ.get("XI_API_KEY"))
    engine = tts_arg
    if engine == "auto":
        engine = "elevenlabs" if has_el else "gtts"
    if engine == "elevenlabs":
        client, vid = get_elevenlabs_client_and_voice(voice_id_arg)
        return "elevenlabs", client, vid
    print("Using free Google Khmer TTS with full phonetic Python pronunciation.")
    return "gtts", None, "gtts-km"


def fetch_all_audio(
    mods: list[dict[str, Any]],
    tts_engine: str,
    client: Any,
    voice_id: str,
    model_id: str,
) -> None:
    jobs: list[tuple[str, Path]] = []
    for mod in mods:
        for slide in mod["slides"]:
            for c_idx, cue_text in enumerate(build_khmer_narration(slide, mod)):
                jobs.append((cue_text, AUDIO_CACHE / f"{slide['id']}_c{c_idx}.mp3"))

    done = 0
    max_workers = 4 if tts_engine == "elevenlabs" else 8
    with concurrent.futures.ThreadPoolExecutor(max_workers=max_workers) as pool:
        futs = [
            pool.submit(synthesize_cue, tts_engine, client, voice_id, txt, model_id, out_p)
            for txt, out_p in jobs
        ]
        for fut in concurrent.futures.as_completed(futs):
            fut.result()
            done += 1
            if done % 30 == 0 or done == len(jobs):
                print(f"Fetched {done}/{len(jobs)} Khmer voiceover clips", flush=True)


def _render_worker(payload: tuple[dict[str, Any], int, str, str, str]) -> dict[str, Any]:
    mod, total_slides, tts_engine, voice_id, model_id = payload
    return render_module_video(
        mod=mod,
        total_slides=total_slides,
        tts_engine=tts_engine,
        client=None,
        voice_id=voice_id,
        model_id=model_id,
        render_only=True,
    )


def main() -> None:
    load_env_local()
    parser = argparse.ArgumentParser(description="Generate 11-chapter animated Khmer MP4 course videos.")
    parser.add_argument("--tts", choices=["auto", "elevenlabs", "gtts", "voxcpm"], default="auto")
    parser.add_argument("--voice-id", default=None, help="Existing ElevenLabs voice_id.")
    parser.add_argument("--model", default="eleven_v3", help="ElevenLabs TTS model.")
    parser.add_argument("--modules", nargs="*", default=None, help="Optional subset of module IDs.")
    parser.add_argument("--fetch-only", action="store_true", help="Only fetch/cache TTS clips.")
    parser.add_argument("--render-only", action="store_true", help="Only render MP4s from cached TTS clips.")
    parser.add_argument("--preview-slides", nargs="*", default=None, help="Render preview PNGs for specific slide IDs.")
    parser.add_argument("--preview-dir", default=str(CACHE_DIR / "previews"), help="Directory for preview PNGs.")
    parser.add_argument("--workers", type=int, default=4, help="Parallel chapter render workers.")
    args = parser.parse_args()

    manifest = ensure_manifest()

    if args.preview_slides:
        render_preview_slides(manifest, args.preview_slides, Path(args.preview_dir))
        return

    target_set = set(args.modules) if args.modules else None
    mods = [m for m in manifest["modules"] if not target_set or m["id"] in target_set]

    model_id = args.model
    if args.render_only:
        if args.tts == "voxcpm":
            tts_engine = "voxcpm"
            voice_id = args.voice_id or "voxcpm2-chin"
            model_id = "openbmb/VoxCPM2"
        elif args.tts == "elevenlabs":
            tts_engine = "elevenlabs"
            voice_id = args.voice_id or VOICE_ID_PATH.read_text().strip()
        else:
            tts_engine = "gtts"
            voice_id = args.voice_id or "gtts-km"
        client = None
    else:
        if args.tts == "voxcpm":
            raise SystemExit(
                "Use /Library/Frameworks/Python.framework/Versions/3.13/bin/python3.13 "
                "scripts/synth_voxcpm_audio.py first, then --tts voxcpm --render-only."
            )
        tts_engine, client, voice_id = resolve_tts(args.tts, args.voice_id)
        fetch_all_audio(mods, tts_engine, client, voice_id, model_id)
        if args.fetch_only:
            return

    results: dict[str, dict[str, Any]] = {}
    if args.workers > 1 and len(mods) > 1:
        payloads = [(m, manifest["totalSlides"], tts_engine, voice_id, model_id) for m in mods]
        with concurrent.futures.ProcessPoolExecutor(max_workers=args.workers) as pool:
            for res in pool.map(_render_worker, payloads):
                results[res["moduleId"]] = res
    else:
        for mod in mods:
            results[mod["id"]] = render_module_video(
                mod=mod,
                total_slides=manifest["totalSlides"],
                tts_engine=tts_engine,
                client=client,
                voice_id=voice_id,
                model_id=model_id,
                render_only=True,
            )

    if not target_set:
        ordered = {m["id"]: results[m["id"]] for m in manifest["modules"]}
        write_khmer_videos_ts(ordered)


if __name__ == "__main__":
    main()
