"""
render_scene.py - High-fidelity animated SVG / HTML to MP4 video renderer.
Supports:
- Frame-by-frame animation stepping via Playwright.
- Voice narration via pyttsx3 or clean silent/ambient audio track via ffmpeg.
- Direct SVG wrapping into clean responsive stage with procedural camera & background motion.
- Independent path resolution (can be invoked from any working directory).
"""

import argparse
import json
import os
import shutil
import subprocess
import sys
import tempfile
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

def generate_audio(text: str | None, duration: float, output_audio: Path) -> float:
    """Generate voice audio if text provided, or generate ambient/silent audio track."""
    output_audio.parent.mkdir(parents=True, exist_ok=True)
    
    if text and text.strip():
        try:
            import pyttsx3
            engine = pyttsx3.init()
            # Set speech rate slightly slower for clearer storytelling
            engine.setProperty("rate", 145)
            engine.save_to_file(text.strip(), str(output_audio.resolve()))
            engine.runAndWait()
            actual_duration = get_audio_duration(output_audio)
            return max(actual_duration + 0.5, 3.0)  # Add brief padding
        except Exception as e:
            print(f"[render_scene] Warning: pyttsx3 voice generation failed ({e}), using timed audio track.", file=sys.stderr)

    # Generate silent audio track with exact duration so MP4 has valid stereo AAC
    audio_dur = max(duration, 2.0)
    cmd = [
        "ffmpeg", "-y",
        "-f", "lavfi",
        "-i", f"anullsrc=r=44100:cl=stereo",
        "-t", f"{audio_dur:.2f}",
        "-c:a", "pcm_s16le",
        str(output_audio.resolve())
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    return audio_dur

def wrap_svg_in_html(svg_content: str, width: int = 1280, height: int = 720) -> str:
    """Wraps SVG in a clean viewport-scaled HTML container with living procedural animation driver."""
    return f"""<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Hayol Animation Scene</title>
  <style>
    * {{ margin: 0; padding: 0; box-sizing: border-box; }}
    html, body {{
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #000;
      display: flex;
      justify-content: center;
      align-items: center;
    }}
    .stage {{
      width: {width}px;
      height: {height}px;
      position: relative;
      overflow: hidden;
      display: flex;
      justify-content: center;
      align-items: center;
    }}
    .stage > svg {{
      width: 100%;
      height: 100%;
      display: block;
    }}
  </style>
</head>
<body>
  <div class="stage">
    {svg_content}
  </div>
  <script>
    window.seekSceneFrame = function(tSec, progress) {
      const svg = document.querySelector('svg');
      if (svg && typeof svg.setCurrentTime === 'function') {
        try { svg.setCurrentTime(tSec); } catch (e) {}
      }

      // Step Web Animations / CSS animations
      document.getAnimations().forEach(a => {
        try {
          a.pause();
          a.currentTime = tSec * 1000;
        } catch (e) {}
      });

      if (!svg) return;

      // 1. Cinematic Camera Ken Burns motion (Slow Zoom & Pan)
      const p = Math.max(0, Math.min(1, progress));
      const smoothP = p * p * (3 - 2 * p);
      const zoom = 1.0 + 0.045 * Math.sin(smoothP * Math.PI);
      const panX = -18 * (smoothP - 0.5) + Math.sin(tSec * 1.5) * 2.2;
      const panY = -6 * (smoothP - 0.5) + Math.cos(tSec * 1.2) * 1.4;

      let cam = document.getElementById('camera-viewport-group');
      if (!cam) {
        cam = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        cam.id = 'camera-viewport-group';
        while (svg.firstChild) {
          cam.appendChild(svg.firstChild);
        }
        svg.appendChild(cam);
      }
      cam.setAttribute('transform', `translate(640, 360) scale(${{zoom.toFixed(4)}}) translate(-640, -360) translate(${{panX.toFixed(2)}}, ${{panY.toFixed(2)}})`);

      // 2. Ambient light beams pulsing
      document.querySelectorAll('[data-ambient="light"], .light-beam, [id*="Beam"]').forEach((el, idx) => {
        el.style.opacity = (0.75 + 0.25 * Math.sin(tSec * 2.5 + idx)).toFixed(2);
      });

      // 3. Clouds and drifting horizontal elements
      document.querySelectorAll('#cloudsLayer, #starsLayer, .clouds-group, [data-ambient="drift"]').forEach(el => {
        const shift = (tSec * 18) % 1280;
        el.setAttribute('transform', `translate(${{shift.toFixed(1)}}, 0)`);
      });

      // 4. Parallax ground/environment sway
      document.querySelectorAll('.bg-parallax, [data-asset-type="environment"]').forEach((el, idx) => {
        const sx = Math.sin(tSec * 1.2 + idx) * 3.0;
        const sy = Math.cos(tSec * 0.9 + idx) * 1.8;
        el.setAttribute('transform', `translate(${{sx.toFixed(1)}}, ${{sy.toFixed(1)}})`);
      });

      // 5. Breathing character joint micro-motions
      document.querySelectorAll('[data-asset-type="character"]').forEach((charGroup, idx) => {
        const offset = idx * 1.2;
        const breath = Math.sin((tSec + offset) * 2.0);
        const torso = charGroup.querySelector('[data-joint="torso"]');
        if (torso) {
          torso.setAttribute('transform', `rotate(${{(breath * 3.0).toFixed(1)}} 0 0)`);
        }
      });
    };
  </script>
</body>
</html>"""

def render_scene_to_mp4(
    input_path: Path | None,
    svg_string: str | None,
    output_mp4: Path,
    text: str | None = None,
    duration: float = 6.0,
    fps: int = 24,
    width: int = 1280,
    height: int = 720
):
    temp_dir = Path(tempfile.mkdtemp(prefix="hayol_render_"))
    frames_dir = temp_dir / "frames"
    frames_dir.mkdir(parents=True, exist_ok=True)
    html_file = temp_dir / "scene.html"
    audio_file = temp_dir / "audio.wav"

    try:
        # 1. Prepare HTML file
        if input_path and input_path.suffix.lower() == ".html":
            shutil.copy2(input_path, html_file)
        elif input_path and input_path.suffix.lower() == ".svg":
            svg_text = input_path.read_text(encoding="utf-8")
            html_file.write_text(wrap_svg_in_html(svg_text, width, height), encoding="utf-8")
        elif svg_string:
            html_file.write_text(wrap_svg_in_html(svg_string, width, height), encoding="utf-8")
        else:
            raise ValueError("No input file or SVG string provided.")

        # 2. Audio track & duration
        clip_duration = generate_audio(text, duration, audio_file)
        total_frames = max(1, round(clip_duration * fps))
        print(f"[render_scene] Rendering {total_frames} frames ({clip_duration:.2f}s) at {fps} fps ({width}x{height})...")

        # 3. Capture frames via Playwright
        abs_html_uri = html_file.resolve().as_uri()
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            page = browser.new_page(viewport={"width": width, "height": height})
            page.goto(abs_html_uri, wait_until="load")

            # Hide any UI panels if embedded
            page.add_style_tag(content=".ui-panel, .header-actions { display: none !important; }")

            # Pause all animations and step through currentTime & procedural seek
            for i in range(total_frames):
                t_sec = i / fps
                progress = i / max(1, total_frames - 1)
                page.evaluate(
                    """(args) => {
                        if (typeof window.seekSceneFrame === 'function') {
                            window.seekSceneFrame(args.t, args.p);
                        } else {
                            document.getAnimations().forEach(a => {
                                try {
                                    a.pause();
                                    a.currentTime = args.t * 1000;
                                } catch (e) {}
                            });
                        }
                    }""",
                    {"t": t_sec, "p": progress}
                )
                frame_path = frames_dir / f"f{i:05d}.png"
                page.screenshot(path=str(frame_path), type="png")

            browser.close()

        # 4. Assemble frames + audio into MP4 with FFmpeg
        output_mp4.parent.mkdir(parents=True, exist_ok=True)
        ffmpeg_cmd = [
            "ffmpeg", "-y",
            "-framerate", str(fps),
            "-i", str((frames_dir / "f%05d.png").resolve()),
            "-i", str(audio_file.resolve()),
            "-c:v", "libx264",
            "-preset", "fast",
            "-crf", "20",
            "-pix_fmt", "yuv420p",
            "-c:a", "aac",
            "-b:a", "192k",
            "-shortest",
            str(output_mp4.resolve())
        ]
        subprocess.run(ffmpeg_cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        print(f"[render_scene] Successfully rendered MP4 video: {output_mp4}")

    finally:
        # Cleanup temp directory
        try:
            shutil.rmtree(temp_dir, ignore_errors=True)
        except Exception:
            pass

def main():
    parser = argparse.ArgumentParser(description="Render animated SVG/HTML scene to MP4 video.")
    parser.add_argument("--input", "-i", type=Path, default=None, help="Path to .svg or .html file")
    parser.add_argument("--output", "-o", type=Path, required=True, help="Path to output .mp4 file")
    parser.add_argument("--text", "-t", type=str, default=None, help="Optional text narration to speak")
    parser.add_argument("--duration", "-d", type=float, default=6.0, help="Duration in seconds (default: 6.0)")
    parser.add_argument("--fps", type=int, default=24, help="Frames per second (default: 24)")
    parser.add_argument("--width", type=int, default=1280, help="Canvas width (default: 1280)")
    parser.add_argument("--height", type=int, default=720, help="Canvas height (default: 720)")

    args = parser.parse_args()
    render_scene_to_mp4(
        input_path=args.input,
        svg_string=None,
        output_mp4=args.output,
        text=args.text,
        duration=args.duration,
        fps=args.fps,
        width=args.width,
        height=args.height
    )

if __name__ == "__main__":
    main()
