import asyncio
import os
import json
import subprocess
import edge_tts

TXT_PATH = r"c:\Users\lutsf\Downloads\bob_antwerp_narrator_en.txt"
OUT_DIR = "story-video/audio/antwerp_vo"
os.makedirs(OUT_DIR, exist_ok=True)

with open(TXT_PATH, "r", encoding="utf-8") as f:
    paragraphs = [p.strip() for p in f if p.strip()]

VOICE = "en-US-AndrewMultilingualNeural"
RATE = "-4%"

async def generate_all():
    manifest = []
    for i, text in enumerate(paragraphs, 1):
        shot_id = f"shot_{i:02d}"
        mp3_file = os.path.join(OUT_DIR, f"{shot_id}.mp3")
        print(f"[{i:02d}/13] Generating {shot_id}.mp3 ({len(text.split())} words)...", flush=True)
        
        communicate = edge_tts.Communicate(text, VOICE, rate=RATE)
        await communicate.save(mp3_file)
        
        probe = subprocess.run([
            "ffprobe", "-v", "error",
            "-show_entries", "format=duration",
            "-of", "default=noprint_wrappers=1:nokey=1",
            mp3_file
        ], capture_output=True, text=True, check=True)
        
        duration = float(probe.stdout.strip())
        shot_duration = round(duration + 0.8, 2)
        
        manifest.append({
            "shotIndex": i,
            "shotId": shot_id,
            "audioFile": mp3_file.replace("\\", "/"),
            "audioDuration": round(duration, 3),
            "shotDuration": shot_duration,
            "wordCount": len(text.split()),
            "text": text
        })
        print(f"  -> Done: {duration:.2f}s (shot duration: {shot_duration}s)", flush=True)
        
    manifest_file = os.path.join(OUT_DIR, "audio_manifest.json")
    with open(manifest_file, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2)

    total_audio = sum(m["audioDuration"] for m in manifest)
    total_shot = sum(m["shotDuration"] for m in manifest)
    print("="*60, flush=True)
    print(f"ALL 13 SHOTS GENERATED!", flush=True)
    print(f"Total Audio Duration: {total_audio:.2f}s ({total_audio/60:.2f} mins)", flush=True)
    print(f"Total Video Timeline: {total_shot:.2f}s ({total_shot/60:.2f} mins)", flush=True)
    print("="*60, flush=True)

if __name__ == "__main__":
    asyncio.run(generate_all())
