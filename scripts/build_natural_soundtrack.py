import os
import subprocess

# We want punchy, documentary-style narration with natural breathing pauses (0.6s - 1.0s)
# and only ONE intentional 2.0s dramatic pause in Scene 2 during the murder blackout.

SCENES_NATURAL = [
    {
        "id": 1,
        # Moscow town introduction into the 4 students
        "text": "Moscow, Idaho. A small, quiet college town built around the University of Idaho. In the evenings the streetlights glow, warm light spills from windows, and almost everyone knows everyone else. In November 2022, Madison Mogen, Kaylee Goncalves, Xana Kernodle and Ethan Chapin were four young students living ordinary student lives. That Saturday, they spent time with friends, laughed, and made plans for the days ahead. They had their whole lives in front of them."
    },
    {
        "id": 2,
        # Split into 2 parts for the 2.0s dramatic blackout pause
        "parts": [
            "In the early hours of November 13th, the town was asleep. Then a masked man entered a rented house near campus. Within minutes, four young lives were taken.",
            "Two other roommates were home that night. They survived, but they will never forget it. One of them had seen a masked figure inside the house. Police weren't called until late that morning."
        ]
    },
    {
        "id": 3,
        # Investigation hit a wall, surveillance white elantra
        "text": "The investigation hit a wall. There were no witnesses to the attack. No weapon was found. And nothing seemed to connect the killer to the victims. Weeks passed, and the town lived in fear. Investigators went through footage from many cameras and examined phone records. One detail stood out: a white Hyundai Elantra, seen driving near the house again and again. Whose car was it? At that point, no one knew."
    },
    {
        "id": 4,
        # Lab breakthrough, DNA sheath, genetic genealogy
        "text": "The breakthrough came from inside the house. Next to one of the victims lay a knife sheath, and on it, the killer had left traces of his DNA. But there was a problem. That DNA matched no one in the police databases. So investigators turned to a newer technique: forensic genetic genealogy. A private lab called Othram built a detailed genetic profile from the sheath and compared it with family-tree data. The result pointed to one multigenerational family in Pennsylvania. Step by step, the family tree narrowed. Cell phone data and surveillance footage of the car backed up the lead."
    },
    {
        "id": 5,
        # Suspect Bryan Kohberger, Amazon knife, trash swab match, arrest
        "text": "The suspect was a graduate student named Bryan Kohberger. He was studying criminology at Washington State University, in a town right next to Moscow. His Amazon purchase history revealed more: he had bought a military-style knife and a matching sheath. The knife itself was never found. Then investigators collected something from the trash at his parents' house: a cotton swab. The DNA on it matched the DNA on the sheath. About six weeks after the murders, he was arrested in Pennsylvania."
    },
    {
        "id": 6,
        # Verdict 4 life terms, vigil memorial
        "text": "In July 2025, he pleaded guilty, and in doing so, avoided the death penalty. In court, the victims' families and the surviving roommates spoke of their pain and anger. The sentence: four consecutive life terms in prison. When given the chance to speak, he said nothing. Why he did it was never explained in court. What remains are four names. Madison. Kaylee. Xana. Ethan. We remember them not for how they died, but for how they lived."
    }
]

TEMP_DIR = "scripts/temp_natural"
os.makedirs(TEMP_DIR, exist_ok=True)
os.makedirs("story-video/audio", exist_ok=True)

scene_durations = []
scene_files = []

for sc in SCENES_NATURAL:
    sc_id = sc["id"]
    out_file = f"story-video/audio/en_scene{sc_id}_natural.mp3"
    
    if "parts" in sc:
        # Scene 2 with dramatic pause
        p1_file = f"{TEMP_DIR}/sc{sc_id}_p1.mp3"
        p2_file = f"{TEMP_DIR}/sc{sc_id}_p2.mp3"
        
        subprocess.run(["python", "tts/tts_engine.py", "4", "--text", sc["parts"][0], "--no-play", "--out", p1_file], check=True)
        subprocess.run(["python", "tts/tts_engine.py", "4", "--text", sc["parts"][1], "--no-play", "--out", p2_file], check=True)
        
        # Get duration of p1
        dur_p1 = float(subprocess.check_output([
            "ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", p1_file
        ]).strip())
        
        # Delay p2 by dur_p1 + 2.0s dramatic pause
        delay_ms = int((dur_p1 + 2.0) * 1000)
        filter_str = f"[0:a]apad=pad_dur=2.0[a0];[a0][1:a]concat=n=2:v=0:a=1[out]"
        
        cmd = [
            "ffmpeg", "-y",
            "-i", p1_file,
            "-i", p2_file,
            "-filter_complex", filter_str,
            "-map", "[out]",
            "-c:a", "libmp3lame", "-b:a", "192k",
            out_file
        ]
        subprocess.run(cmd, check=True)
    else:
        temp_single = f"{TEMP_DIR}/sc{sc_id}_raw.mp3"
        subprocess.run(["python", "tts/tts_engine.py", "4", "--text", sc["text"], "--no-play", "--out", temp_single], check=True)
        # Copy to out_file with 0.5s padding at end for scene fade transition
        cmd = [
            "ffmpeg", "-y",
            "-i", temp_single,
            "-af", "apad=pad_dur=0.5",
            "-c:a", "libmp3lame", "-b:a", "192k",
            out_file
        ]
        subprocess.run(cmd, check=True)

    dur = float(subprocess.check_output([
        "ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", out_file
    ]).strip())
    
    scene_durations.append((sc_id, dur, out_file))
    scene_files.append(out_file)
    print(f"Scene {sc_id} Natural Narration: {dur:.2f}s -> {out_file}")

# Combine into master natural soundtrack
concat_txt = f"{TEMP_DIR}/concat_natural.txt"
with open(concat_txt, "w") as f:
    for sf in scene_files:
        f.write(f"file '../../{sf}'\n")

master_file = "story-video/audio/master_soundtrack_natural.mp3"
subprocess.run([
    "ffmpeg", "-y",
    "-f", "concat",
    "-safe", "0",
    "-i", concat_txt,
    "-c:a", "libmp3lame", "-b:a", "192k",
    master_file
], check=True)

total_dur = float(subprocess.check_output([
    "ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", master_file
]).strip())

print(f"\n Master Natural Soundtrack created: {master_file} ({total_dur:.2f}s / {int(total_dur//60)}m {int(total_dur%60)}s)")

