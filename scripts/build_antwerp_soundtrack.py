import os
import subprocess
import json

MANIFEST_PATH = "story-video/audio/antwerp_vo/audio_manifest.json"
OUT_SOUNDTRACK = "story-video/audio/antwerp_master_soundtrack.mp3"

with open(MANIFEST_PATH, "r", encoding="utf-8") as f:
    manifest = json.load(f)

# Create ffmpeg concat list with padding/silence
concat_list_file = "story-video/audio/antwerp_vo/concat_list.txt"

# First, create a 0.8s silence audio
silence_file = "story-video/audio/antwerp_vo/silence_08.mp3"
subprocess.run([
    "ffmpeg", "-y", "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono",
    "-t", "0.8", "-q:a", "9", silence_file
], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

with open(concat_list_file, "w", encoding="utf-8") as f:
    for m in manifest:
        # Relative path for ffmpeg concat
        audio_name = os.path.basename(m["audioFile"])
        f.write(f"file '{audio_name}'\n")
        f.write(f"file 'silence_08.mp3'\n")

print("Concatenating 13 voice tracks...")
# Concat all VO clips
subprocess.run([
    "ffmpeg", "-y", "-f", "concat", "-safe", "0",
    "-i", concat_list_file,
    "-c:a", "libmp3lame", "-b:a", "192k",
    "story-video/audio/antwerp_vo/temp_full_vo.mp3"
], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

# Check if we have background noir music
# We can check story-video/audio/noir_opening.mp3 or ambient drone
bg_music = "story-video/audio/noir_opening.mp3"
if os.path.exists(bg_music):
    print("Mixing VO with noir atmospheric music...")
    # Loop background music softly at -18dB under VO
    subprocess.run([
        "ffmpeg", "-y",
        "-i", "story-video/audio/antwerp_vo/temp_full_vo.mp3",
        "-stream_loop", "-1", "-i", bg_music,
        "-filter_complex",
        "[1:a]volume=0.15[bg];[0:a][bg]amix=inputs=2:duration=first:dropout_transition=2[out]",
        "-map", "[out]",
        "-c:a", "libmp3lame", "-b:a", "192k",
        OUT_SOUNDTRACK
    ], check=True)
else:
    # Just copy full VO
    subprocess.run([
        "ffmpeg", "-y",
        "-i", "story-video/audio/antwerp_vo/temp_full_vo.mp3",
        "-c:a", "copy",
        OUT_SOUNDTRACK
    ], check=True)

# Probe final duration
probe = subprocess.run([
    "ffprobe", "-v", "error",
    "-show_entries", "format=duration",
    "-of", "default=noprint_wrappers=1:nokey=1",
    OUT_SOUNDTRACK
], capture_output=True, text=True, check=True)

duration = float(probe.stdout.strip())
print("\n" + "="*60)
print(f"MASTER SOUNDTRACK CREATED: {OUT_SOUNDTRACK}")
print(f"Total Duration: {duration:.2f}s ({duration/60:.2f} mins)")
print("="*60)

