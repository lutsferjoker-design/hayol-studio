"""
build_story.py - Pipeline to generate narration audio, render animated clips, and assemble final.mp4
Usage: python build_story.py [--scenes scenes.json] [--force] [--fps 24]
"""

import argparse
import json
import os
import subprocess
import sys
from pathlib import Path

def build_story(scenes_json_path: Path, fps: int = 24, force: bool = False):
    project_root = scenes_json_path.resolve().parent
    with open(scenes_json_path, "r", encoding="utf-8") as f:
        scenes = json.load(f)

    render_script = project_root / "render_scene.py"
    clip_paths = []

    for idx, scene in enumerate(scenes, start=1):
        scene_id = f"s{idx:02d}"
        
        # Determine source file (html or svg)
        source_rel = scene.get("html") or scene.get("svg")
        if not source_rel:
            print(f"[build_story] Error: scene {scene_id} missing 'html' or 'svg' property.", file=sys.stderr)
            continue
            
        source_path = (project_root / source_rel).resolve()
        if not source_path.exists():
            # Try workspace root relative
            alt_path = (project_root.parent / source_rel).resolve()
            if alt_path.exists():
                source_path = alt_path
            else:
                print(f"[build_story] Error: Scene file not found: {source_path}", file=sys.stderr)
                continue

        clip_path = project_root / "clips" / f"{scene_id}.mp4"
        text = scene.get("text", "").strip()
        duration = float(scene.get("duration", 5.0))

        if clip_path.exists() and not force:
            print(f"[build_story] Clip {scene_id} already exists, skipping render: {clip_path}")
        else:
            print(f"[build_story] Rendering clip {scene_id} from {source_path.name}...")
            cmd = [
                sys.executable, str(render_script),
                "--input", str(source_path),
                "--output", str(clip_path),
                "--duration", str(duration),
                "--fps", str(fps)
            ]
            if text:
                cmd.extend(["--text", text])

            subprocess.run(cmd, check=True)

        clip_paths.append(clip_path)

    if not clip_paths:
        print("[build_story] No clips were generated.", file=sys.stderr)
        return

    # Concatenate clips into final.mp4 using ffmpeg concat demuxer
    final_output = project_root / "final.mp4"
    concat_txt = project_root / "concat_list.txt"

    with open(concat_txt, "w", encoding="utf-8") as f:
        for clip in clip_paths:
            safe_path = str(clip.resolve()).replace("'", "'\\''")
            f.write(f"file '{safe_path}'\n")

    print(f"[build_story] Concatenating {len(clip_paths)} clips into {final_output}...")
    concat_cmd = [
        "ffmpeg", "-y",
        "-f", "concat",
        "-safe", "0",
        "-i", str(concat_txt.resolve()),
        "-c", "copy",
        str(final_output.resolve())
    ]
    subprocess.run(concat_cmd, check=True, stdout=subprocess.DEVNULL)
    print(f" SUCCESS! Created final video: {final_output}")

def main():
    default_scenes = Path(__file__).resolve().parent / "scenes.json"
    parser = argparse.ArgumentParser(description="Build animated story video from scenes.json.")
    parser.add_argument("--scenes", type=Path, default=default_scenes, help="Path to scenes.json")
    parser.add_argument("--fps", type=int, default=24, help="Frames per second (default: 24)")
    parser.add_argument("--force", action="store_true", help="Force re-rendering of all clips")

    args = parser.parse_args()
    build_story(args.scenes, args.fps, args.force)

if __name__ == "__main__":
    main()
