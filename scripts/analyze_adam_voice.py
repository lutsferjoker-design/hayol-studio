import subprocess
import json
import os
import wave
import struct
import math

audio_path = r"c:\Users\lutsf\Downloads\ElevenLabs_2026-10-31T13_03_27_Adam - Engaging, Friendly and Bright_pvc_sp95_s75_sb75_v3.mp3"

# Convert to wav temporarily for analysis
wav_path = "temp_adam.wav"
subprocess.run([
    "ffmpeg", "-y", "-i", audio_path,
    "-ac", "1", "-ar", "16000", wav_path
], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

# Read samples
with wave.open(wav_path, "rb") as wf:
    n_channels = wf.getnchannels()
    sampwidth = wf.getsampwidth()
    framerate = wf.getframerate()
    n_frames = wf.getnframes()
    raw = wf.readframes(n_frames)

samples = struct.unpack(f"<{n_frames}h", raw)
duration = n_frames / framerate

print(f"Duration: {duration:.2f}s | Sample Rate: {framerate}Hz | Frames: {n_frames}")

# Calculate RMS energy in 50ms windows
frame_len = int(framerate * 0.05) # 50ms
energies = []
for i in range(0, n_frames - frame_len, frame_len):
    chunk = samples[i:i+frame_len]
    rms = math.sqrt(sum(s*s for s in chunk) / frame_len)
    t = (i + frame_len/2) / framerate
    energies.append((t, rms))

# Determine silence threshold (relative to peak)
max_rms = max(e[1] for e in energies)
avg_rms = sum(e[1] for e in energies) / len(energies)
silence_thresh = max_rms * 0.06

# Find pauses / silences
pauses = []
in_pause = False
pause_start = 0

for t, rms in energies:
    if rms < silence_thresh:
        if not in_pause:
            in_pause = True
            pause_start = t
    else:
        if in_pause:
            in_pause = False
            pause_dur = t - pause_start
            if pause_dur >= 0.15: # at least 150ms to count as a deliberate pause
                pauses.append((pause_start, t, pause_dur))

if in_pause:
    pause_dur = duration - pause_start
    if pause_dur >= 0.15:
        pauses.append((pause_start, duration, pause_dur))

print(f"\n--- PAUSE & SILENCE ANALYSIS ---")
print(f"Total Pauses Detected: {len(pauses)}")
total_pause_time = sum(p[2] for p in pauses)
speech_time = duration - total_pause_time
print(f"Total Speech Time: {speech_time:.2f}s ({speech_time/duration*100:.1f}%)")
print(f"Total Pause Time: {total_pause_time:.2f}s ({total_pause_time/duration*100:.1f}%)")
print(f"Average Pause Duration: {(total_pause_time / len(pauses) if pauses else 0):.2f}s")

for idx, (st, en, dur) in enumerate(pauses, 1):
    print(f"  Pause {idx}: {st:.2f}s -> {en:.2f}s (davomiyligi: {dur*1000:.0f}ms)")

# Try to transcribe using whisper or speech recognition if available, or ffmpeg/windows
if os.path.exists(wav_path):
    os.remove(wav_path)

