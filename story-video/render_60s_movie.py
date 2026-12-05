"""
render_60s_movie.py - Fast and high-fidelity 60-second multi-scene movie renderer
Uses Playwright native compositor recording (1280x720 @ 25fps) + audio narration + ffmpeg concatenation.
"""

import json
import os
import shutil
import subprocess
import sys
import tempfile
import time
from pathlib import Path

# Force UTF-8 on Windows consoles
if sys.stdout and hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
if sys.stderr and hasattr(sys.stderr, 'reconfigure'):
    sys.stderr.reconfigure(encoding='utf-8', errors='replace')

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent
SCENES_JSON = ROOT / "scenes_60s.json"
CLIPS_DIR = ROOT / "clips"
AUDIO_DIR = ROOT / "audio"
CLIPS_DIR.mkdir(parents=True, exist_ok=True)
AUDIO_DIR.mkdir(parents=True, exist_ok=True)

FINAL_OUTPUT = ROOT / "grand_story_60s.mp4"
WORKSPACE_FINAL = ROOT.parent / "grand_story_60s.mp4"

# Scene music frequencies / sound design for background ambiance
SCENE_SOUNDS = [
    # Scene 1: Night mystery (A minor pad)
    "anoisesrc=d=12:c=pink:r=44100:a=0.015, lowpass=f=350, volume=0.8 [amb]; sine=frequency=220:duration=12, volume=0.04 [s1]; sine=frequency=330:duration=12, volume=0.03 [s2]; [amb][s1][s2]amix=inputs=3:duration=first",
    # Scene 2: Police & Noir (Pulsing bass beat)
    "sine=frequency=110:duration=12, volume=0.06 [b1]; sine=frequency=165:duration=12, volume=0.04 [b2]; anoisesrc=d=12:c=brown:r=44100:a=0.02, lowpass=f=250 [rumble]; [b1][b2][rumble]amix=inputs=3:duration=first",
    # Scene 3: High tech lab & kitchen sizzle
    "sine=frequency=440:duration=12, volume=0.04 [p1]; sine=frequency=660:duration=12, volume=0.03 [p2]; anoisesrc=d=12:c=white:r=44100:a=0.012, bandpass=f=2000:width_type=h:w=500 [sizzle]; [p1][p2][sizzle]amix=inputs=3:duration=first",
    # Scene 4: White House regal fanfare
    "sine=frequency=261.63:duration=12, volume=0.05 [c1]; sine=frequency=329.63:duration=12, volume=0.05 [c2]; sine=frequency=392.0:duration=12, volume=0.05 [c3]; [c1][c2][c3]amix=inputs=3:duration=first",
    # Scene 5: Grand victory celebration
    "sine=frequency=392.0:duration=12, volume=0.06 [v1]; sine=frequency=523.25:duration=12, volume=0.06 [v2]; anoisesrc=d=12:c=pink:r=44100:a=0.02, bandpass=f=1200:w=400 [cheer]; [v1][v2][cheer]amix=inputs=3:duration=first"
]

def generate_voice_file(text: str, out_wav: Path) -> bool:
    try:
        import pyttsx3
        engine = pyttsx3.init()
        # Find best English or default voice
        voices = engine.getProperty('voices')
        for v in voices:
            if "zira" in v.name.lower() or "david" in v.name.lower():
                engine.setProperty('voice', v.id)
                break
        engine.setProperty('rate', 142)
        engine.save_to_file(text, str(out_wav.resolve()))
        engine.runAndWait()
        return True
    except Exception as e:
        print(f"[render_60s] TTS error: {e}", file=sys.stderr)
        return False

def build_scene_audio(text: str, duration: float, idx: int, out_audio: Path):
    temp_voice = out_audio.with_suffix(".voice.wav")
    has_voice = generate_voice_file(text, temp_voice)
    synth_filter = SCENE_SOUNDS[idx % len(SCENE_SOUNDS)]

    if has_voice and temp_voice.exists():
        # Mix voice + atmospheric synth track
        cmd = [
            "ffmpeg", "-y",
            "-i", str(temp_voice.resolve()),
            "-f", "lavfi", "-i", synth_filter,
            "-filter_complex",
            "[0:a]volume=2.2,apad=whole_dur=12.0[voice];"
            "[1:a]volume=0.25,atrim=0:12.0[amb];"
            "[voice][amb]amix=inputs=2:duration=first:dropout_transition=2[out]",
            "-map", "[out]",
            "-t", f"{duration:.2f}",
            "-c:a", "pcm_s16le",
            str(out_audio.resolve())
        ]
        subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        try:
            temp_voice.unlink(missing_ok=True)
        except Exception:
            pass
    else:
        # Generate pure ambient track
        cmd = [
            "ffmpeg", "-y",
            "-f", "lavfi", "-i", synth_filter,
            "-t", f"{duration:.2f}",
            "-c:a", "pcm_s16le",
            str(out_audio.resolve())
        ]
        subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

def render_scene_clip(scene_path: Path, text: str, duration: float, idx: int, out_mp4: Path):
    print(f"\n=======================================================")
    print(f"[render_60s] Rendering Act {idx+1}: {scene_path.name} ({duration}s)")
    print(f"=======================================================")
    
    # 1. Create Audio
    audio_path = AUDIO_DIR / f"act_{idx+1:02d}.wav"
    build_scene_audio(text, duration, idx, audio_path)
    print(f"  -> Generated audio: {audio_path.name}")

    # 2. Record video via Playwright native compositor
    rec_tmp = Path(tempfile.mkdtemp(prefix=f"hayol_act{idx+1}_"))
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            context = browser.new_context(
                record_video_dir=str(rec_tmp),
                record_video_size={"width": 1280, "height": 720},
                viewport={"width": 1280, "height": 720}
            )
            page = context.new_page()
            page.goto(scene_path.resolve().as_uri(), wait_until="load")
            
            # Allow animations to play for the exact scene duration
            record_ms = int(duration * 1000)
            page.wait_for_timeout(record_ms)
            
            context.close()
            browser.close()

        recorded_webms = list(rec_tmp.glob("*.webm"))
        if not recorded_webms:
            raise RuntimeError(f"No webm recorded in {rec_tmp}")
        
        raw_video = recorded_webms[0]
        print(f"  -> Captured video: {raw_video.stat().st_size / 1024:.1f} KB")

        # 3. Transcode + Mux to MP4 with accurate 12.0s timing
        mux_cmd = [
            "ffmpeg", "-y",
            "-i", str(raw_video.resolve()),
            "-i", str(audio_path.resolve()),
            "-t", f"{duration:.2f}",
            "-c:v", "libx264",
            "-preset", "medium",
            "-crf", "18",
            "-pix_fmt", "yuv420p",
            "-c:a", "aac",
            "-b:a", "192k",
            "-shortest",
            str(out_mp4.resolve())
        ]
        subprocess.run(mux_cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        print(f"  -> Completed Clip: {out_mp4.name} ({out_mp4.stat().st_size / 1024:.1f} KB)")

    finally:
        shutil.rmtree(rec_tmp, ignore_errors=True)

def main():
    start_time = time.time()
    with open(SCENES_JSON, "r", encoding="utf-8") as f:
        scenes = json.load(f)

    print(f"===========================================================")
    print(f"🎬 STARTING 60-SECOND GRAND STORY MOVIE RENDER")
    print(f"Total Scenes: {len(scenes)} (each {scenes[0].get('duration', 12)}s = 60s total)")
    print(f"===========================================================")

    clip_paths = []
    for idx, scene in enumerate(scenes):
        html_rel = scene.get("html")
        scene_file = (ROOT / html_rel).resolve()
        if not scene_file.exists():
            scene_file = (ROOT.parent / html_rel).resolve()
        if not scene_file.exists():
            print(f"Error: scene file not found: {html_rel}", file=sys.stderr)
            sys.exit(1)

        clip_out = CLIPS_DIR / f"clip_act_{idx+1:02d}.mp4"
        duration = float(scene.get("duration", 12.0))
        text = scene.get("text", "")

        render_scene_clip(scene_file, text, duration, idx, clip_out)
        clip_paths.append(clip_out)

    # 4. Concatenate all 5 clips into final 60-second masterpiece
    concat_list = ROOT / "concat_60s.txt"
    with open(concat_list, "w", encoding="utf-8") as f:
        for clip in clip_paths:
            safe_p = str(clip.resolve()).replace("'", "'\\''")
            f.write(f"file '{safe_p}'\n")

    print(f"\n=======================================================")
    print(f"[render_60s] Concatenating 5 Acts into Final 60s Movie...")
    print(f"=======================================================")

    concat_cmd = [
        "ffmpeg", "-y",
        "-f", "concat",
        "-safe", "0",
        "-i", str(concat_list.resolve()),
        "-c", "copy",
        str(FINAL_OUTPUT.resolve())
    ]
    subprocess.run(concat_cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    # Copy to workspace root for immediate access
    shutil.copy2(FINAL_OUTPUT, WORKSPACE_FINAL)
    elapsed = time.time() - start_time

    print(f"\n🎉 SUCCESS! 60-SECOND GRAND MOVIE GENERATED IN {elapsed:.1f}s!")
    print(f"Output files:")
    print(f"  1. {FINAL_OUTPUT}")
    print(f"  2. {WORKSPACE_FINAL}")
    
    # Check duration with ffprobe
    probe = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(WORKSPACE_FINAL)],
        capture_output=True, text=True
    )
    print(f"Verified Final Duration: {probe.stdout.strip()} seconds")

if __name__ == "__main__":
    main()
