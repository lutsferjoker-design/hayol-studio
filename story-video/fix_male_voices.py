#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Re-synthesize Scene 2 and Scene 6 in both English and Uzbek
so that the entire documentary is narrated by ONE SINGLE MALE VOICE.
English: en-US-AndrewNeural
Uzbek: uz-UZ-SardorNeural
"""

import sys, time
from pathlib import Path

# Ensure UTF-8 output on Windows terminal
if sys.platform == "win32":
    try:
        sys.stdout.reconfigure(encoding="utf-8")
        sys.stderr.reconfigure(encoding="utf-8")
    except Exception:
        pass

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT.parent / "tts"))
from tts_engine import convert_text_to_speech

TRACKS_TO_FIX = [
    {
        "id": "en_scene2",
        "voice": "en-US-AndrewNeural",
        "emotion": "whisper",
        "text": "In the early hours of November 13th, the town was asleep. <break time=\"400ms\"/> Then a masked man entered a rented house near campus. <break time=\"500ms\"/> Within minutes, four young lives were taken. Two other roommates were home that night. They survived, but they will never forget it. One of them had seen a masked figure inside the house. <break time=\"400ms\"/> Police weren’t called until late that morning."
    },
    {
        "id": "en_scene6",
        "voice": "en-US-AndrewNeural",
        "emotion": "detective",
        "text": "In July 2025, he pleaded guilty, and in doing so, avoided the death penalty. In court, the victims’ families and the surviving roommates spoke of their pain and anger. The sentence: four consecutive life terms in prison. When given the chance to speak, he said nothing. Why he did it was never explained in court. But one thing is clear: this case was solved by the patience of investigators, and by a new kind of DNA science. What remains are four names. Madison. Kaylee. Xana. Ethan. We remember them not for how they died, but for how they lived."
    },
    {
        "id": "uz_scene2",
        "voice": "uz-UZ-SardorNeural",
        "emotion": "whisper",
        "text": "13-noyabrning erta tongida, shahar qattiq uyquda bo‘lgan paytda, kampus yaqinidagi ijaraga olingan uyga niqobli odam kirdi. <break time=\"400ms\"/> Bir necha daqiqa ichida to‘rt begunoh yoshning umri zomin bo‘ldi. O‘sha tunda uyda yana ikki talaba qiz bor edi. Ular omon qolishdi, ammo bu tumni hech qachon unutishmaydi. Ulardan biri uy ichida niqobli siluetni ko‘rgan edi. Politsiyaga esa faqat o‘sha kuni, tushga yaqin xabar berildi."
    },
    {
        "id": "uz_scene6",
        "voice": "uz-UZ-SardorNeural",
        "emotion": "detective",
        "text": "2025-yilning iyulida u o‘z aybini tan oldi va shu orqali o‘lim jazosidan qutulib qoldi. Sudda qurbonlarning oilalari va omon qolgan uy sheriklari o‘z dardi va qahrini bayon qilishdi. Hukm: to‘rtta ketma-ket umrbod qamoq jazosi. Unga so‘nggi so‘z berilganda, u churq etmadi. U nima uchun bunday qilganini sudda hech qachon tushuntirmadi. Ammo bir narsa ayon: bu tergovchilarning sabr-toqati va yangi DNK ilmi tufayli fosh etildi. Biz uchun esa to‘rt buyuk ism qoldi. Medison. Keyli. Zana. Itan. Biz ularni qanday vafot etganlari bilan emas, balki qanday go‘zal yashaganlari bilan eslaymiz."
    }
]

for sc in TRACKS_TO_FIX:
    out_file = ROOT / "audio" / f"{sc['id']}.mp3"
    print(f"\n[SINGLE MALE VOICE] Yaratilmoqda: {sc['id']}.mp3 ({sc['voice']})...")
    convert_text_to_speech(
        text=sc["text"],
        voice=sc["voice"],
        emotion=sc["emotion"],
        output_file=out_file,
        play_after=False
    )
    time.sleep(0.5)

print("\nBarcha sahnalar bitta erkak ovoziga keltirildi!")

