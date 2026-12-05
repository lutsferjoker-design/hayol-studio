import math
import struct
import wave
import subprocess
import os

SAMPLE_RATE = 44100
DURATION = 14.0
TOTAL_SAMPLES = int(SAMPLE_RATE * DURATION)

def generate_yulduz_soundtrack():
    print(f"[SOUNDTRACK] Generating {DURATION}s magical starry night audio...")
    samples = [0.0] * TOTAL_SAMPLES

    # 1. Warm Ambient Pad (C major chord: C3, G3, C4, E4)
    pad_freqs = [130.81, 196.00, 261.63, 329.63, 392.00]
    for idx, f in enumerate(pad_freqs):
        amp = 0.08 / (idx + 1)
        for i in range(TOTAL_SAMPLES):
            t = i / SAMPLE_RATE
            # gentle breathing modulation
            mod = 0.8 + 0.2 * math.sin(2 * math.pi * 0.2 * t + idx)
            val = math.sin(2 * math.pi * f * t) + 0.3 * math.sin(4 * math.pi * f * t)
            samples[i] += amp * mod * val

    # 2. Night Crickets & Ambient Wind
    for i in range(TOTAL_SAMPLES):
        t = i / SAMPLE_RATE
        # Crickets: pulsing 4800Hz / 5200Hz bursts
        cricket_pulse = math.sin(2 * math.pi * 7.0 * t)
        if cricket_pulse > 0.4:
            c_val = math.sin(2 * math.pi * 4900 * t) * (cricket_pulse - 0.4)
            samples[i] += 0.025 * c_val

        # Soft night wind modulation
        wind_t = 0.015 * math.sin(2 * math.pi * 0.15 * t) * math.sin(2 * math.pi * 220 * t)
        samples[i] += wind_t

    # 3. Celestial Star Chimes (Glockenspiel / Magical harp arpeggios)
    # Timings corresponding to star pulse and shooting star
    chime_events = [
        (0.5, [523.25, 659.25, 783.99, 1046.50]),
        (2.2, [1318.51, 1567.98, 2093.00]),         # Shooting star 1
        (4.5, [659.25, 783.99, 987.77, 1318.51]),
        (7.0, [523.25, 783.99, 1046.50, 1567.98]), # Big star swell
        (9.2, [1174.66, 1318.51, 1760.00]),        # Shooting star 2
        (11.5, [783.99, 1046.50, 1318.51, 1567.98])
    ]

    for start_t, freqs in chime_events:
        for f_idx, freq in enumerate(freqs):
            note_start = start_t + f_idx * 0.12
            start_samp = int(note_start * SAMPLE_RATE)
            decay_len = int(1.8 * SAMPLE_RATE)
            for j in range(decay_len):
                idx = start_samp + j
                if idx >= TOTAL_SAMPLES:
                    break
                t_note = j / SAMPLE_RATE
                env = math.exp(-3.5 * t_note)
                harm = (math.sin(2 * math.pi * freq * t_note) +
                        0.4 * math.sin(4 * math.pi * freq * t_note) +
                        0.15 * math.sin(6 * math.pi * freq * t_note))
                samples[idx] += 0.09 * env * harm

    # 4. Shooting star magical woosh (filtered sweep)
    for start_t in [2.0, 9.0]:
        start_samp = int(start_t * SAMPLE_RATE)
        sweep_len = int(1.2 * SAMPLE_RATE)
        for j in range(sweep_len):
            idx = start_samp + j
            if idx >= TOTAL_SAMPLES:
                break
            p = j / sweep_len
            freq = 2400 - 1600 * p
            env = math.sin(math.pi * p) * 0.04
            samples[idx] += env * math.sin(2 * math.pi * freq * (j / SAMPLE_RATE))

    # 5. Little friendly dog muffled woof at t=6.2s
    woof_t = 6.2
    for rep in [0, 0.28]:
        w_start = int((woof_t + rep) * SAMPLE_RATE)
        w_len = int(0.18 * SAMPLE_RATE)
        for j in range(w_len):
            idx = w_start + j
            if idx >= TOTAL_SAMPLES:
                break
            p = j / w_len
            freq = 260 - 80 * p
            env = math.sin(math.pi * p) ** 2 * 0.07
            samples[idx] += env * (math.sin(2 * math.pi * freq * (j / SAMPLE_RATE)) +
                                  0.5 * math.sin(4 * math.pi * freq * (j / SAMPLE_RATE)))

    # Fade in and fade out (0.5s)
    fade_s = int(0.5 * SAMPLE_RATE)
    for i in range(fade_s):
        fi = i / fade_s
        samples[i] *= fi
        samples[TOTAL_SAMPLES - 1 - i] *= fi

    # Normalize audio to -1 dB
    max_amp = max(abs(s) for s in samples) or 1.0
    scale = 0.88 / max_amp
    print(f"Max amp: {max_amp:.4f}, scaling by {scale:.4f}")

    os.makedirs('story-video/audio', exist_ok=True)
    wav_path = 'story-video/audio/yulduz_ambient.wav'
    mp3_path = 'story-video/audio/yulduz_ambient.mp3'

    with wave.open(wav_path, 'wb') as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        raw_data = bytearray()
        for s in samples:
            val = int(max(-32767, min(32767, s * scale * 32767)))
            raw_data.extend(struct.pack('<h', val))
        wf.writeframes(raw_data)

    subprocess.run([
        'ffmpeg', '-y', '-i', wav_path,
        '-codec:a', 'libmp3lame', '-b:a', '192k',
        mp3_path
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    if os.path.exists(wav_path):
        os.remove(wav_path)

    print(f"[SUCCESS] Ambient audio ready: {mp3_path} ({os.path.getsize(mp3_path)} bytes)")

if __name__ == '__main__':
    generate_yulduz_soundtrack()

