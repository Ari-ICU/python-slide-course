#!/usr/bin/env python3
"""
Standalone VoxCPM2 Khmer + Voice-Cloning Synthesizer (runs under Python 3.13
where `voxcpm`, `torch`, and `soundfile` are installed).

Does NOT import PIL so it avoids Python 3.13 missing-raqm issues.
Writes lossless `.wav` clips matching `generate_khmer_videos.py` cache paths
for `--tts voxcpm`.
"""

from __future__ import annotations

import argparse
import hashlib
import inspect
import json
import re
import sys
import time
from pathlib import Path
from typing import Any

import numpy as np
import soundfile as sf

SCRIPT_DIR = Path(__file__).resolve().parent
if str(SCRIPT_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPT_DIR))

from khmer_slide_scripts import SLIDE_KHMER_SCRIPTS

ROOT = SCRIPT_DIR.parent
CACHE_DIR = ROOT / ".video-cache"
AUDIO_CACHE = CACHE_DIR / "audio"
MANIFEST_PATH = CACHE_DIR / "slides-manifest.json"
DEFAULT_REF_WAV = CACHE_DIR / "chin_ref.wav"

PHONETIC_VERSION = "v3-khmer-natural"
VOICE_ID = "voxcpm2-chin"
MODEL_ID = "openbmb/VoxCPM2"

# Keep aligned with PHONETIC_PAIRS in generate_khmer_videos.py for --phonetic A/B mode
_RAW_PHONETIC_PAIRS: list[tuple[str, str]] = [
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
    ("Programming", "ប្រូក្រាមមីង"),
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
PHONETIC_PAIRS = sorted(_RAW_PHONETIC_PAIRS, key=lambda kv: len(kv[0]), reverse=True)


def to_tts_khmer(text: str) -> str:
    out = text
    for eng, kh in PHONETIC_PAIRS:
        pattern = r"(?<![A-Za-z0-9_])" + re.escape(eng) + r"(?![A-Za-z0-9_])"
        out = re.sub(pattern, f" {kh} ", out)
    out = out.replace('"', " ").replace("'", " ").replace("`", " ")
    return re.sub(r"\s+", " ", out).strip()


def cue_wav_path(slide_id: str, c_idx: int, cue_text: str) -> Path:
    text_hash = hashlib.sha1(
        f"{PHONETIC_VERSION}|voxcpm|{VOICE_ID}|{MODEL_ID}|{cue_text}".encode("utf-8")
    ).hexdigest()[:12]
    return AUDIO_CACHE / f"{slide_id}_c{c_idx}_{text_hash}.wav"


def find_local_snapshot() -> str:
    hub_dir = Path.home() / ".cache" / "huggingface" / "hub" / "models--openbmb--VoxCPM2" / "snapshots"
    if hub_dir.exists():
        for snap in sorted(hub_dir.iterdir()):
            if (snap / "config.json").exists() and (snap / "model.safetensors").exists():
                return str(snap)
    return MODEL_ID


DEFAULT_MLX_MODEL = "mlx-community/VoxCPM2-4bit"


def load_mlx_model(model_id_or_path: str) -> tuple[Any, int, set[str]]:
    import mlx.core as mx
    from mlx_audio.tts.utils import load

    print(f"Loading MLX VoxCPM2 from: {model_id_or_path}", flush=True)
    model = load(model_id_or_path)
    if hasattr(model, "compile_model"):
        try:
            model.compile_model()
            print("Compiled MLX VoxCPM2 hot paths with mx.compile.", flush=True)
        except Exception as exc:
            print(f"Note: compile_model skipped ({exc}).", flush=True)

    sr = int(getattr(model, "sample_rate", 48000))
    sig = inspect.signature(model.generate)
    accepted = set(sig.parameters.keys())
    print(f"MLX model.generate signature: {sig}", flush=True)
    print(f"Loaded MLX VoxCPM2 (sample_rate={sr}, device={mx.default_device()})", flush=True)
    return model, sr, accepted


def synthesize_mlx(
    model: Any,
    accepted_params: set[str],
    ref_wav: Path,
    ref_text: str | None,
    text: str,
    cfg_value: float,
    steps: int,
) -> np.ndarray:
    clean_text = re.sub(r"\s+", " ", text.replace("\n", " ")).strip()
    kwargs: dict[str, Any] = {"text": clean_text}
    if "ref_audio" in accepted_params:
        kwargs["ref_audio"] = str(ref_wav)
    if ref_text and "ref_text" in accepted_params:
        kwargs["ref_text"] = ref_text
    if "cfg_value" in accepted_params:
        kwargs["cfg_value"] = cfg_value
    if "inference_timesteps" in accepted_params:
        kwargs["inference_timesteps"] = steps

    chunks: list[np.ndarray] = []
    for res in model.generate(**kwargs):
        arr = np.asarray(res.audio, dtype=np.float32).reshape(-1)
        if arr.size > 0:
            chunks.append(arr)
    if not chunks:
        raise RuntimeError(f"MLX VoxCPM2 returned empty audio for: {clean_text[:60]}")
    return chunks[0] if len(chunks) == 1 else np.concatenate(chunks)


def clear_mlx_cache() -> None:
    try:
        import mlx.core as mx

        if hasattr(mx, "clear_cache"):
            mx.clear_cache()
        elif hasattr(mx, "metal") and hasattr(mx.metal, "clear_cache"):
            mx.metal.clear_cache()
    except Exception:
        pass


def load_voxcpm_model(device: str | None) -> Any:
    from voxcpm import VoxCPM

    snap = find_local_snapshot()
    print(f"Loading VoxCPM2 from: {snap} (device={device})", flush=True)
    if Path(snap).exists():
        model = VoxCPM(
            voxcpm_model_path=snap,
            zipenhancer_model_path=None,
            enable_denoiser=False,
            optimize=False,
            device=device,
        )
    else:
        model = VoxCPM.from_pretrained(
            MODEL_ID,
            load_denoiser=False,
            local_files_only=True,
            optimize=False,
            device=device,
        )
    tts_dev = getattr(model.tts_model, "device", "unknown")
    sr = getattr(model.tts_model, "sample_rate", 48000)
    print(f"Loaded VoxCPM2 on device={tts_dev}, sample_rate={sr}", flush=True)
    return model


def build_ref_prompt_cache(model: Any, ref_wav: Path) -> Any | None:
    try:
        cache = model.tts_model.build_prompt_cache(reference_wav_path=str(ref_wav))
        print("Built reusable reference_wav prompt cache.", flush=True)
        return cache
    except Exception as exc:
        print(f"Note: build_prompt_cache unavailable ({exc}); will use model.generate().", flush=True)
        return None


def synthesize_text(
    model: Any,
    ref_wav: Path,
    prompt_cache: Any | None,
    text: str,
    cfg_value: float,
    steps: int,
) -> np.ndarray:
    clean_text = re.sub(r"\s+", " ", text.replace("\n", " ")).strip()
    if prompt_cache is not None:
        try:
            gen = model.tts_model.generate_with_prompt_cache(
                target_text=clean_text,
                prompt_cache=prompt_cache,
                min_len=2,
                max_len=4096,
                inference_timesteps=steps,
                cfg_value=cfg_value,
                retry_badcase=True,
                retry_badcase_max_times=2,
                retry_badcase_ratio_threshold=6.0,
                streaming=False,
            )
            wav_t, _, _ = next(gen)
            try:
                gen.close()
            except Exception:
                pass
            return wav_t.squeeze(0).detach().cpu().numpy()
        except Exception as exc:
            print(f"Prompt cache fallback ({exc}); calling model.generate().", flush=True)

    return model.generate(
        text=clean_text,
        reference_wav_path=str(ref_wav),
        cfg_value=cfg_value,
        inference_timesteps=steps,
        normalize=False,
        denoise=False,
        retry_badcase=True,
        retry_badcase_max_times=2,
    )


def main() -> None:
    parser = argparse.ArgumentParser(description="Synthesize 273 Khmer cues using VoxCPM2 + chin.mp3 clone.")
    parser.add_argument("--backend", choices=["mlx", "torch"], default="mlx", help="Inference backend (default: mlx).")
    parser.add_argument("--mlx-model", default=DEFAULT_MLX_MODEL, help="MLX Hugging Face repo or local path.")
    parser.add_argument("--ref", default=str(DEFAULT_REF_WAV), help="Reference PCM WAV file.")
    parser.add_argument("--ref-text", default=None, help="Optional transcript of reference WAV.")
    parser.add_argument("--steps", type=int, default=7, help="inference_timesteps (default 7).")
    parser.add_argument("--cfg", type=float, default=2.0, help="cfg_value (default 2.0).")
    parser.add_argument("--device", default="auto", help="PyTorch device when --backend torch: auto, mps, cpu.")
    parser.add_argument("--phonetic", action="store_true", help="Map English technical words to Khmer phonetics.")
    parser.add_argument("--modules", nargs="*", default=None, help="Optional subset of chapter IDs (e.g. ch01 ch02).")
    parser.add_argument("--test-slides", nargs="*", default=None, help="Only synthesize cue 0 of these slides for QA.")
    parser.add_argument("--qa-dir", default=None, help="Directory for --test-slides outputs.")
    args = parser.parse_args()

    ref_wav = Path(args.ref).resolve()
    if not ref_wav.exists():
        raise FileNotFoundError(f"Reference WAV not found: {ref_wav}")

    if not MANIFEST_PATH.exists():
        raise FileNotFoundError(f"Manifest not found: {MANIFEST_PATH}")
    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))

    target_mods = set(args.modules) if args.modules else None
    jobs: list[tuple[str, int, str, Path]] = []

    if args.test_slides:
        qa_dir = Path(args.qa_dir or (CACHE_DIR / "qa_voxcpm"))
        qa_dir.mkdir(parents=True, exist_ok=True)
        for sid in args.test_slides:
            sc = SLIDE_KHMER_SCRIPTS.get(sid)
            if not sc:
                print(f"Warning: unknown slide id {sid!r}", file=sys.stderr)
                continue
            cue_text = sc["cues"][0]
            spoken = to_tts_khmer(cue_text) if args.phonetic else cue_text
            tag = "phonetic" if args.phonetic else "raw"
            out_wav = qa_dir / f"{sid}_c0_{tag}.wav"
            jobs.append((sid, 0, spoken, out_wav))
    else:
        AUDIO_CACHE.mkdir(parents=True, exist_ok=True)
        for mod in manifest["modules"]:
            if target_mods and mod["id"] not in target_mods:
                continue
            for slide in mod["slides"]:
                sid = slide["id"]
                cues = SLIDE_KHMER_SCRIPTS[sid]["cues"]
                for c_idx, cue_text in enumerate(cues):
                    out_wav = cue_wav_path(sid, c_idx, cue_text)
                    spoken = to_tts_khmer(cue_text) if args.phonetic else cue_text
                    jobs.append((sid, c_idx, spoken, out_wav))

    pending = [j for j in jobs if args.test_slides or not (j[3].exists() and j[3].stat().st_size > 4000)]
    print(f"Total cues in scope: {len(jobs)} | Pending synthesis: {len(pending)}", flush=True)
    if not pending:
        print("All VoxCPM2 cues already cached.", flush=True)
        return

    if args.backend == "mlx":
        mlx_model, sample_rate, accepted_params = load_mlx_model(args.mlx_model)
        torch_model = None
        prompt_cache = None
    else:
        mlx_model, accepted_params = None, set()
        torch_model = load_voxcpm_model(None if args.device == "auto" else args.device)
        sample_rate = int(getattr(torch_model.tts_model, "sample_rate", 48000))
        prompt_cache = build_ref_prompt_cache(torch_model, ref_wav)

    t0 = time.time()
    for idx, (sid, c_idx, spoken, out_wav) in enumerate(pending, start=1):
        clip_t0 = time.time()
        if args.backend == "mlx":
            wav = synthesize_mlx(
                mlx_model, accepted_params, ref_wav, args.ref_text, spoken, args.cfg, args.steps
            )
            if idx % 5 == 0:
                clear_mlx_cache()
        else:
            wav = synthesize_text(torch_model, ref_wav, prompt_cache, spoken, args.cfg, args.steps)
        sf.write(str(out_wav), wav, sample_rate)
        dt = time.time() - clip_t0
        audio_dur = len(wav) / float(sample_rate)
        if args.test_slides:
            print(
                f"  QA [{sid} c{c_idx}] -> {out_wav} | audio={audio_dur:.2f}s | synth={dt:.2f}s | RTF={dt/max(0.01, audio_dur):.2f}",
                flush=True,
            )
        elif idx % 5 == 0 or idx == len(pending):
            elapsed = time.time() - t0
            avg = elapsed / idx
            eta = avg * (len(pending) - idx)
            print(
                f"Synthesized {idx}/{len(pending)} ({sid}_c{c_idx}) | last={dt:.1f}s (audio {audio_dur:.1f}s) | elapsed={elapsed/60:.1f}m | ETA={eta/60:.1f}m",
                flush=True,
            )


if __name__ == "__main__":
    main()
