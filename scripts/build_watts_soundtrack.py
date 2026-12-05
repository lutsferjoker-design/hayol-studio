import os
import subprocess
import json
from pathlib import Path

# Scene narration texts for 10-minute documentary
SCENES = [
    {
        "id": 1,
        "title": "1-Sahna: Saratoga Trail — Sirli Yo'qolish",
        "target_duration": 75.0,
        "text": "August 13, 2018. Frederick, Colorado. Saratoga Trail is the kind of quiet, sunny suburban street where nothing terrible is ever supposed to happen. Shanann Watts, thirty-four years old and fifteen weeks pregnant, was scheduled for an ultrasound at nine in the morning. She never arrived. Her close friend, Nickole Atkinson, grew worried after Shanann stopped answering messages and calls. Nickole drove straight to the house, saw Shanann's car parked inside the garage, and found all front doors deadbolted from the inside. At one-forty in the afternoon, she dialed the police."
    },
    {
        "id": 2,
        "title": "2-Sahna: Bodi-kamera va Qulflangan Uy",
        "target_duration": 75.0,
        "text": "Officer Scott Coonrod of the Frederick Police Department arrived to conduct a welfare check. Moments later, a white work truck pulled into the driveway. Chris Watts stepped out. To the officer's surprise, Chris did not run to the door. He walked slowly, casually chatting while unlocking the front entrance. Inside, investigators found Shanann's purse on the kitchen counter with her driver's license and credit cards. Her cell phone was wedged between sofa cushions. On the nightstand upstairs lay her diamond wedding ring. None of this made sense. If a pregnant mother had left voluntarily, why leave her car, her purse, her medication, and her ring behind?"
    },
    {
        "id": 3,
        "title": "3-Sahna: Qo'shni Neytning Kuzatuv Kamerasi",
        "target_duration": 75.0,
        "text": "Officer Coonrod looked across the street. Neighbor Nathaniel Trinastich had a high-definition surveillance camera pointed directly toward the Watts driveway. They walked inside Nate's living room to review the footage. At five-eighteen that morning, Chris had backed his pickup truck into the garage, obscured from view, loading unknown items into the bed for nearly twenty minutes before driving away. As the footage played, Chris began nervously rocking back and forth, clutching the back of his head with both hands. When Chris stepped outside, Nate turned directly to Officer Coonrod and whispered: 'He doesn't act like that. He's fidgety. He's not acting right at all.'"
    },
    {
        "id": 4,
        "title": "4-Sahna: Mashhur Televizion Intervyu",
        "target_duration": 75.0,
        "text": "By the next morning, national news crews had surrounded the house. Chris Watts stood on his front porch, wearing a North Carolina basketball t-shirt, and gave a televised live interview that would shock millions. Crossing his arms and occasionally smiling, his voice lacked any tremor of grief. 'If you're out there, just come home,' he told reporters. 'This house doesn't feel right without the kids running around.' Viewers across the country noticed the complete absence of tears and the inappropriate smirk. Behind the scenes, the Colorado Bureau of Investigation and the FBI had already arrived. The investigation was quietly shifting from a missing persons search to a homicide inquiry."
    },
    {
        "id": 5,
        "title": "5-Sahna: Poligraf va Tergovchi Temmi Li",
        "target_duration": 75.0,
        "text": "On August 15th, Chris Watts voluntarily arrived at the police station to undergo a polygraph exam administered by CBI Special Agent Tammy Lee. Sitting across from him, Agent Lee maintained an unflinchingly calm, measured demeanor. 'If you had anything to do with their disappearance,' she warned him, 'the polygraph will tell us.' For hours, sensors monitored his pulse, breathing, and galvanic skin response. The result was not ambiguous. The threshold for truth was positive four; a score of minus four meant deception. Chris Watts scored a staggering minus eighteen. When Agent Lee returned to the room, she leaned in and said quietly: 'There's not a doubt in my mind that you're not telling me the truth.'"
    },
    {
        "id": 6,
        "title": "6-Sahna: Ruhiy Sinish va Tan Olish",
        "target_duration": 80.0,
        "text": "Confronted with the minus eighteen polygraph, Chris's composure disintegrated. Agent Tammy Lee and Detective Michael Coder shifted tactics, offering him a face-saving scenario to let his guard down. Feeling cornered, Chris asked to speak privately with his father, Ronnie Watts. In the quiet room, leaning his head into his hands, Chris whispered the first confession: his family was gone, and their bodies were never coming back. He gave investigators the GPS coordinates of Cervi three-nineteen, a remote crude oil battery site sixty miles away, operated by his employer, Anadarko Petroleum."
    },
    {
        "id": 7,
        "title": "7-Sahna: Ikki Xil Hayot va Cervi 319",
        "target_duration": 75.0,
        "text": "Forensic investigators raced to the barren plains of Roggen, Colorado. At the Cervi three-nineteen site, they uncovered Shanann buried in a shallow grave near the tanks. Inside two massive twenty-foot steel oil batteries, submerged in crude oil through narrow eight-inch top hatches, were the remains of four-year-old Bella and three-year-old Celeste. Back at headquarters, digital forensics revealed the motive Chris had tried so desperately to hide: tens of thousands of dollars in debt, secret phone lines, and an intense romantic affair with a co-worker, Nichol Kessinger. He had traded his family's lives for a fresh start."
    },
    {
        "id": 8,
        "title": "8-Sahna: Sud Hukmi va Begunoh Qurbonlar Xotirasi",
        "target_duration": 70.0,
        "text": "Three months later, in Weld County District Court, Judge Marcelo Kopcow pronounced justice: five consecutive life sentences without the possibility of parole, plus eighty-four years. Shanann's father, Frank Rzucek, spoke through tears: 'They had whole lives ahead of them. You took our world.' In the end, this case remains a harrowing psychological study of deceit and how quickly a suburban mask can slip. We honor the memory of Shanann, Bella, Celeste, and unborn Nico—remembered not for the cruelty that took them, but for the love and light they brought to this world."
    }
]

out_dir = Path("story-video/audio/watts")
out_dir.mkdir(parents=True, exist_ok=True)

def get_duration(mp3_path):
    cmd = [
        "ffprobe", "-v", "error", "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1", str(mp3_path)
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, check=True)
    return float(res.stdout.strip())

scene_files = []

for sc in SCENES:
    sc_id = sc["id"]
    target_dur = sc["target_duration"]
    raw_mp3 = out_dir / f"watts_raw_scene{sc_id}.mp3"
    final_mp3 = out_dir / f"watts_scene{sc_id}.mp3"
    
    print(f"\n[TTS] Generating Scene {sc_id} ({sc['title']})...")
    # Brian Neural TTS: voice '4'
    tts_cmd = [
        "python", "tts/tts_engine.py", "4",
        "--text", sc["text"],
        "--out", str(raw_mp3),
        "--no-play"
    ]
    subprocess.run(tts_cmd, check=True)
    
    raw_dur = get_duration(raw_mp3)
    diff = target_dur - raw_dur
    print(f" -> Raw duration: {raw_dur:.2f}s | Target: {target_dur}s (diff: {diff:.2f}s)")
    
    if diff > 0:
        # Pad with silence at the end using apad filter
        pad_cmd = [
            "ffmpeg", "-y", "-i", str(raw_mp3),
            "-af", f"apad=whole_dur={target_dur}",
            "-t", str(target_dur),
            "-c:a", "libmp3lame", "-b:a", "192k",
            str(final_mp3)
        ]
        subprocess.run(pad_cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    else:
        # If slightly longer, just copy or adjust
        pad_cmd = [
            "ffmpeg", "-y", "-i", str(raw_mp3),
            "-t", str(target_dur),
            "-c:a", "libmp3lame", "-b:a", "192k",
            str(final_mp3)
        ]
        subprocess.run(pad_cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        
    actual_dur = get_duration(final_mp3)
    print(f" -> Final Scene {sc_id} length: {actual_dur:.2f}s")
    scene_files.append(final_mp3)

# Build concat file for master soundtrack
concat_list = out_dir / "concat_list.txt"
with open(concat_list, "w") as f:
    for fpath in scene_files:
        f.write(f"file '{fpath.resolve().as_posix()}'\n")

master_mp3 = out_dir / "watts_master_10min.mp3"
print("\n[CONCAT] Merging 8 scenes into 10-minute master soundtrack...")
concat_cmd = [
    "ffmpeg", "-y", "-f", "concat", "-safe", "0",
    "-i", str(concat_list),
    "-c", "copy",
    str(master_mp3)
]
subprocess.run(concat_cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

total_dur = get_duration(master_mp3)
print(f"\n=======================================================")
print(f"🎉 10-Minute Master Audio Created!")
print(f"📁 Path: {master_mp3}")
print(f"⏱ Total Duration: {total_dur:.2f}s (~{total_dur/60:.2f} minutes)")
print(f"=======================================================")

