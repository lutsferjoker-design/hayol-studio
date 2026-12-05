import os
import subprocess
import json

SCENES_TIMED = [
    {
        "id": 1,
        "duration": 45.0,
        "chunks": [
            (0.5, "Moscow, Idaho. A small, quiet college town built around the University of Idaho."),
            (10.5, "In the evenings the streetlights glow, warm light spills from windows, and almost everyone knows everyone else."),
            (22.5, "Madison Mogen, Kaylee Goncalves, Xana Kernodle and Ethan Chapin were four young students living ordinary student lives."),
            (35.0, "That Saturday, they spent time with friends, laughed, and made plans for the days ahead. They had their whole lives in front of them.")
        ]
    },
    {
        "id": 2,
        "duration": 40.0,
        "chunks": [
            (0.5, "In the early hours of November 13th, the town was asleep."),
            (10.5, "Then a masked man entered a rented house near campus. Within minutes, four young lives were taken."),
            (25.0, "Two other roommates were home that night. They survived, but they will never forget it. One of them had seen a masked figure inside the house."),
            (34.0, "Police weren't called until late that morning.")
        ]
    },
    {
        "id": 3,
        "duration": 50.0,
        "chunks": [
            (0.5, "The investigation hit a wall. There were no witnesses to the attack. No weapon was found. And nothing seemed to connect the killer to the victims."),
            (14.0, "Weeks passed, and the town lived in fear."),
            (22.0, "Investigators went through footage from many cameras and examined phone records."),
            (37.0, "One detail stood out: a white Hyundai Elantra, seen driving near the house again and again. Whose car was it? At that point, no one knew.")
        ]
    },
    {
        "id": 4,
        "duration": 60.0,
        "chunks": [
            (0.5, "The breakthrough came from inside the house. Next to one of the victims lay a knife sheath, and on it, the killer had left traces of his DNA."),
            (14.0, "But there was a problem. That DNA matched no one in the police databases."),
            (26.0, "So investigators turned to a newer technique: forensic genetic genealogy. A private lab called Othram built a detailed genetic profile from the sheath and compared it with family-tree data."),
            (44.0, "The result pointed to one multigenerational family in Pennsylvania. Step by step, the family tree narrowed. Cell phone data and surveillance footage of the car backed up the lead.")
        ]
    },
    {
        "id": 5,
        "duration": 60.0,
        "chunks": [
            (0.5, "The suspect was a graduate student named Bryan Kohberger. He was studying criminology at Washington State University, in a town right next to Moscow."),
            (16.0, "His Amazon purchase history revealed more: he had bought a military-style knife and a matching sheath. The knife itself was never found."),
            (31.0, "Then investigators collected something from the trash at his parents' house: a cotton swab. The DNA on it matched the DNA on the sheath."),
            (46.0, "About six weeks after the murders, he was arrested in Pennsylvania.")
        ]
    },
    {
        "id": 6,
        "duration": 45.0,
        "chunks": [
            (0.5, "In July 2025, he pleaded guilty, and in doing so, avoided the death penalty. In court, the victims' families and the surviving roommates spoke of their pain and anger."),
            (15.0, "The sentence: four consecutive life terms in prison. When given the chance to speak, he said nothing. Why he did it was never explained in court."),
            (28.5, "What remains are four names. Madison. Kaylee. Xana. Ethan. We remember them not for how they died, but for how they lived.")
        ]
    }
]

TEMP_DIR = "scripts/temp_audio"
os.makedirs(TEMP_DIR, exist_ok=True)
os.makedirs("story-video/audio", exist_ok=True)

scene_files = []

for sc in SCENES_TIMED:
    sc_id = sc["id"]
    dur = sc["duration"]
    chunk_paths = []
    
    print(f"\n--- Generating Scene {sc_id} (Target: {dur}s) ---")
    for idx, (t_sec, text) in enumerate(sc["chunks"]):
        chunk_file = f"{TEMP_DIR}/sc{sc_id}_chunk{idx}.mp3"
        cmd = [
            "python", "tts/tts_engine.py", "4",
            "--text", text,
            "--no-play",
            "--out", chunk_file
        ]
        res = subprocess.run(cmd, capture_output=True, text=True)
        if res.returncode != 0:
            print(f"Error in TTS: {res.stderr}")
        chunk_paths.append((t_sec, chunk_file))

    # Build ffmpeg filter_complex to place each chunk at t_sec, pad to exact dur
    # [0]adelay=X|X[a0]; [1]adelay=Y|Y[a1]; ... [a0][a1]...amix=inputs=N:dropout_transition=0
    inputs = []
    filter_delays = []
    mix_labels = []
    
    for i, (t_sec, c_file) in enumerate(chunk_paths):
        inputs.extend(["-i", c_file])
        delay_ms = int(t_sec * 1000)
        filter_delays.append(f"[{i}]adelay={delay_ms}|{delay_ms}[a{i}]")
        mix_labels.append(f"[a{i}]")

    num_inputs = len(chunk_paths)
    amix_filter = f"{''.join(mix_labels)}amix=inputs={num_inputs}:dropout_transition=0:normalize=0[mixed]"
    # Add silence padding so scene reaches exact duration
    out_scene_file = f"story-video/audio/en_scene{sc_id}_timed.mp3"
    
    filter_complex = f"{';'.join(filter_delays)};{amix_filter};[mixed]apad=whole_dur={dur}[out]"
    
    ffmpeg_cmd = [
        "ffmpeg", "-y",
        *inputs,
        "-filter_complex", filter_complex,
        "-map", "[out]",
        "-t", str(dur),
        "-c:a", "libmp3lame",
        "-b:a", "192k",
        out_scene_file
    ]
    
    run_res = subprocess.run(ffmpeg_cmd, capture_output=True, text=True)
    if run_res.returncode == 0:
        print(f"Scene {sc_id} audio ready: {out_scene_file} ({dur}s)")
        scene_files.append(out_scene_file)
    else:
        print(f"FFmpeg error: {run_res.stderr}")

# Now build master full soundtrack
print("\n--- Assembling 5:00 Master Soundtrack ---")
concat_txt = f"{TEMP_DIR}/concat_list.txt"
with open(concat_txt, "w") as f:
    for sf in scene_files:
        f.write(f"file '../../{sf}'\n")

master_file = "story-video/audio/master_soundtrack_en.mp3"
ffmpeg_concat = [
    "ffmpeg", "-y",
    "-f", "concat",
    "-safe", "0",
    "-i", concat_txt,
    "-c:a", "libmp3lame",
    "-b:a", "192k",
    master_file
]
subprocess.run(ffmpeg_concat, capture_output=True)
print(f"Master Soundtrack created: {master_file}")

