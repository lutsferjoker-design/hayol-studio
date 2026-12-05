#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Synthesizes all 6 scenes for the Idaho Investigation Documentary.
Both English (Andrew/Ava Neural) and Uzbek (Sardor/Madina Neural) tracks.
"""

import os
import sys
import asyncio
from pathlib import Path

# Ensure UTF-8 output on Windows terminal
if sys.platform == "win32":
    try:
        sys.stdout.reconfigure(encoding="utf-8")
        sys.stderr.reconfigure(encoding="utf-8")
    except Exception:
        pass

ROOT = Path(__file__).resolve().parent
AUDIO_DIR = ROOT / "audio"
AUDIO_DIR.mkdir(parents=True, exist_ok=True)

# Add tts path
sys.path.insert(0, str(ROOT.parent / "tts"))
from tts_engine import convert_text_to_speech, resolve_voice

SCENES_EN = [
    {
        "id": "en_scene1",
        "voice": "en-US-AndrewNeural",
        "emotion": "detective",
        "text": "Moscow, Idaho. A small, quiet college town built around the University of Idaho. In the evenings the streetlights glow, warm light spills from windows, and almost everyone knows everyone else. In November 2022, it was a place where life moved at an easy pace. Madison Mogen, Kaylee Goncalves, Xana Kernodle and Ethan Chapin were four young students living ordinary student lives. That Saturday, they spent time with friends, laughed, and made plans for the days ahead. They had their whole lives in front of them."
    },
    {
        "id": "en_scene2",
        "voice": "en-US-AvaNeural",
        "emotion": "whisper",
        "text": "In the early hours of November 13th, the town was asleep. <break time=\"400ms\"/> Then a masked man entered a rented house near campus. <break time=\"500ms\"/> Within minutes, four young lives were taken. Two other roommates were home that night. They survived, but they will never forget it. One of them had seen a masked figure inside the house. <break time=\"400ms\"/> Police weren’t called until late that morning."
    },
    {
        "id": "en_scene3",
        "voice": "en-US-AndrewNeural",
        "emotion": "detective",
        "text": "The investigation hit a wall. There were no witnesses to the attack. No weapon was found. And nothing seemed to connect the killer to the victims. Weeks passed, and the town lived in fear. Investigators went through footage from many cameras and examined phone records. One detail stood out: a white Hyundai Elantra, seen driving near the house again and again. Whose car was it? At that point, no one knew."
    },
    {
        "id": "en_scene4",
        "voice": "en-US-AndrewNeural",
        "emotion": "neutral",
        "text": "The breakthrough came from inside the house. Next to one of the victims lay a knife sheath, and on it, the killer had left traces of his DNA. But there was a problem. That DNA matched no one in the police databases. So investigators turned to a newer technique: forensic genetic genealogy. A private lab called Othram built a detailed genetic profile from the sheath and compared it with family-tree data. The result pointed to one multigenerational family in Pennsylvania. Step by step, the family tree narrowed. Cell phone data and surveillance footage of the car backed up the lead."
    },
    {
        "id": "en_scene5",
        "voice": "en-US-AndrewNeural",
        "emotion": "detective",
        "text": "The suspect was a graduate student named Bryan Kohberger. He was studying criminology at Washington State University, in a town right next to Moscow. His Amazon purchase history revealed more: he had bought a military-style knife and a matching sheath. The knife itself was never found. Then investigators collected something from the trash at his parents’ house: a cotton swab. The DNA on it matched the DNA on the sheath. About six weeks after the murders, he was arrested in Pennsylvania."
    },
    {
        "id": "en_scene6",
        "voice": "en-US-AvaNeural",
        "emotion": "sad",
        "text": "In July 2025, he pleaded guilty, and in doing so, avoided the death penalty. In court, the victims’ families and the surviving roommates spoke of their pain and anger. The sentence: four consecutive life terms in prison. When given the chance to speak, he said nothing. Why he did it was never explained in court. But one thing is clear: this case was solved by the patience of investigators, and by a new kind of DNA science. What remains are four names. Madison. Kaylee. Xana. Ethan. We remember them not for how they died, but for how they lived."
    }
]

SCENES_UZ = [
    {
        "id": "uz_scene1",
        "voice": "uz-UZ-SardorNeural",
        "emotion": "detective",
        "text": "Moskva shaharchasi, Aydaxo. Aydaxo universiteti atrofida barpo etilgan kichik va osoyishta talabalar shaharchasi. Kechqurunlari ko‘cha chiroqlari mayin porlaydi, derazalardan iliq nur taraladi va deyarli hamma bir-birini taniydi. 2022-yilning noyabrida bu yerda hayot xotirjam oqardi. Medison Mohen, Keyli Gonkalves, Zana Kernodle va Itan Chapin oddiy talabalik hayotini kechirayotgan to‘rt yosh talaba edi. O‘sha shanba kuni ular do‘stlari bilan birga bo‘lishdi, kulishdi va kelgusi kunlar uchun rejalar tuzishdi. Ularning butun hayoti hali oldinda edi."
    },
    {
        "id": "uz_scene2",
        "voice": "uz-UZ-MadinaNeural",
        "emotion": "whisper",
        "text": "13-noyabrning erta tongida, shahar qattiq uyquda bo‘lgan paytda, kampus yaqinidagi ijaraga olingan uyga niqobli odam kirdi. <break time=\"400ms\"/> Bir necha daqiqa ichida to‘rt begunoh yoshning umri zomin bo‘ldi. O‘sha tunda uyda yana ikki talaba qiz bor edi. Ular omon qolishdi, ammo bu tumni hech qachon unutishmaydi. Ulardan biri uy ichida niqobli siluetni ko‘rgan edi. Politsiyaga esa faqat o‘sha kuni, tushga yaqin xabar berildi."
    },
    {
        "id": "uz_scene3",
        "voice": "uz-UZ-SardorNeural",
        "emotion": "detective",
        "text": "Tergov boshi berk ko‘chaga kirib qoldi. Hujumni ko‘rgan guvohlar yo‘q edi. Jinoyat quroli topilmadi. Qotilni qurbonlar bilan bog‘lovchi hech qanday ip uchi ham ko‘rinmadi. Haftalar o‘tdi, shahar esa qo‘rquv ichida yashadi. Tergovchilar yuzlab videokameralar yozuvlarini va telefon aloqalarini sinchiklab tekshirdilar. Bitta muhim detal ajralib turdi: uy oldidan qayta-qayta o‘tgan oq rangli Hyundai Elantra avtomobili. Bu kimning mashinasi edi? O‘sha paytda buni hech kim bilmasdi."
    },
    {
        "id": "uz_scene4",
        "voice": "uz-UZ-SardorNeural",
        "emotion": "neutral",
        "text": "Kutilgan kashfiyot uyning ichidan chiqdi. Qurbonlardan birining yonida pichoq g‘ilofi yotgan edi va unda qotil o‘z DNK izini qoldirgan edi. Biroq muammo bor edi: bu DNK politsiya bazasidagi hech bir kishiga to‘g‘ri kelmadi. Shunda tergovchilar yangi usulga murojaat qilishdi: sud-genetik genealogiyasi. Othram xususiy laboratoriyasi g‘ilofdagi DNKdan batafsil genetik profil tuzdi va uni ommaviy oila daraxti ma’lumotlari bilan solishtirdi. Natija Pensilvaniyadagi bitta ko‘p avlodli oilani ko‘rsatdi. Qadam-baqadam oila daraxti torayib bordi. Telefon signallari va oq mashina harakati bu izni to‘liq tasdiqladi."
    },
    {
        "id": "uz_scene5",
        "voice": "uz-UZ-SardorNeural",
        "emotion": "detective",
        "text": "Gumondor Brayan Koberger ismli magistratura talabasi edi. U Moskva shaharchasining yonginasidagi Vashington Davlat Universitetida kriminologiya bo‘yicha tahsil olayotgan edi. Uning Amazon xaridlari ko‘p narsani oydinlashtirdi: u harbiy uslubdagi pichoq va mos g‘ilof sotib olgan edi. Pichoqning o‘zi hech qachon topilmadi. So‘ng tergovchilar uning ota-onasi uyidagi axlat qutisidan dalil to‘plashdi: paxtali tayoqcha. Undagi DNK g‘ilofdagi DNK bilan aynan bir xil chiqdi. Qotillikdan qariyb olti hafta o‘tib, u Pensilvaniyada hibsga olindi."
    },
    {
        "id": "uz_scene6",
        "voice": "uz-UZ-MadinaNeural",
        "emotion": "sad",
        "text": "2025-yilning iyulida u o‘z aybini tan oldi va shu orqali o‘lim jazosidan qutulib qoldi. Sudda qurbonlarning oilalari va omon qolgan uy sheriklari o‘z dardi va qahrini bayon qilishdi. Hukm: to‘rtta ketma-ket umrbod qamoq jazosi. Unga so‘nggi so‘z berilganda, u churq etmadi. U nima uchun bunday qilganini sudda hech qachon tushuntirmadi. Ammo bir narsa ayon: bu tergovchilarning sabr-toqati va yangi DNK ilmi tufayli fosh etildi. Biz uchun esa to‘rt buyuk ism qoldi. Medison. Keyli. Zana. Itan. Biz ularni qanday vafot etganlari bilan emas, balki qanday go‘zal yashaganlari bilan eslaymiz."
    }
]

def generate_all():
    all_scenes = SCENES_EN + SCENES_UZ
    print(f"Jami {len(all_scenes)} ta audio fayl yaratilmoqda...")
    for idx, sc in enumerate(all_scenes, 1):
        out_file = AUDIO_DIR / f"{sc['id']}.mp3"
        print(f"\n[{idx}/{len(all_scenes)}] {sc['id']}.mp3...")
        convert_text_to_speech(
            text=sc["text"],
            voice=sc["voice"],
            emotion=sc["emotion"],
            output_file=out_file,
            play_after=False
        )
    print("\nBarcha audio fayllar muvaffaqiyatli saqlandi!")

if __name__ == "__main__":
    generate_all()

