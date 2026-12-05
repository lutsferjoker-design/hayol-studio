"""
make_video.py - Render animated HTML scene + audio into an MP4 clip.
Usage: python make_video.py scenes/s01.html audio/s01.wav clips/s01.mp4 [--fps 24]
"""

import argparse
import os
import shutil
import subprocess
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

def get_audio_duration(audio_path: Path) -> float:
    """Get audio duration in seconds using ffprobe."""
    cmd = [
        "ffprobe", "-v", "error",
        "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1",
        str(audio_path.resolve())
    ]
    result = subprocess.run(cmd, capture_output=True, text=True, check=True)
    return float(result.stdout.strip())

def render_clip(html_path: Path, audio_path: Path, output_clip: Path, fps: int = 24):
    project_root = output_clip.parent.parent if output_clip.parent.name in ["clips", "scenes", "audio"] else output_clip.parent
    frames_dir = project_root / "frames"
    frames_dir.mkdir(parents=True, exist_ok=True)

    # Clear existing frames
    for f in frames_dir.glob("*.png"):
        f.unlink()

    duration = get_audio_duration(audio_path)
    total_frames = max(1, round(duration * fps))
    print(f"[make_video] Audio duration: {duration:.2f}s | Total frames: {total_frames} @ {fps} fps")

    abs_html_uri = html_path.resolve().as_uri()

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page(viewport={"width": 1280, "height": 720})
        page.goto(abs_html_uri)

        # Inject CSS to hide UI panels if any exist
        page.add_style_tag(content=".ui-panel { display: none !important; }")

        for i in range(total_frames):
            t_ms = (i / fps) * 1000.0
            page.evaluate(
                """(t) => {
                    document.getAnimations().forEach(a => {
                        a.pause();
                        a.currentTime = t;
                    });
                }""",
                t_ms
            )
            frame_path = frames_dir / f"f{i:04d}.png"
            page.screenshot(path=str(frame_path))

        browser.close()

    print(f"[make_video] Rendered {total_frames} frames to {frames_dir}")

    # Run ffmpeg to assemble frames + audio into MP4
    output_clip.parent.mkdir(parents=True, exist_ok=True)
    ffmpeg_cmd = [
        "ffmpeg", "-y",
        "-framerate", str(fps),
        "-i", str((frames_dir / "f%04d.png").resolve()),
        "-i", str(audio_path.resolve()),
        "-c:v", "libx264",
        "-pix_fmt", "yuv420p",
        "-c:a", "aac",
        "-shortest",
        str(output_clip.resolve())
    ]
    subprocess.run(ffmpeg_cmd, check=True)
    print(f"[make_video] Created clip: {output_clip}")

    # Cleanup frames
    for f in frames_dir.glob("*.png"):
        try:
            f.unlink()
        except Exception:
            pass

def main():
    parser = argparse.ArgumentParser(description="Render HTML scene + audio to MP4 clip.")
    parser.add_argument("html", type=Path, help="Path to scene.html")
    parser.add_argument("audio", type=Path, help="Path to audio file (wav/mp3)")
    parser.add_argument("output", type=Path, help="Path to output mp4 clip")
    parser.add_argument("--fps", type=int, default=24, help="Frames per second (default: 24)")

    args = parser.parse_args()
    render_clip(args.html, args.audio, args.output, args.fps)

if __name__ == "__main__":
    main()
