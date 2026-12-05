#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Microsoft Text-To-Speech (TTS) Engine for Hayol / Stickman Studio.
Powered by Microsoft Edge Neural Voices with SSML emotion modulation,
natural pause breaks, and offline SAPI5 fallback.
"""

import sys
import os
import asyncio
import datetime
import argparse
from pathlib import Path

# Ensure UTF-8 output on Windows terminal
if sys.platform == "win32":
    try:
        sys.stdout.reconfigure(encoding="utf-8")
        sys.stderr.reconfigure(encoding="utf-8")
    except Exception:
        pass

# Available Character Personas / Voices (Including newest ultra-expressive Copilot models)
VOICES = {
    # 🌟 NEW GENERATION: Ultra-expressive conversational human voices
    "adam": ("Adam (ElevenLabs)", "en-US-BrianNeural", "🌟 ASOSIY HIKOYACHI — Jonli, samimiy va do'stona (Engaging, Friendly & Bright)"),
    "0": ("Adam (ElevenLabs)", "en-US-BrianNeural", "🌟 ASOSIY HIKOYACHI — Jonli, samimiy va do'stona (Engaging, Friendly & Bright)"),
    "1": ("Ava", "en-US-AvaNeural", "🌟 Eng jonli ayol ovozi (Expressive, Caring, Natural)"),
    "2": ("Andrew", "en-US-AndrewNeural", "🌟 Issiq va ishonchli erkak ovozi (Warm, Authentic, Confident)"),
    "3": ("Emma", "en-US-EmmaNeural", "Quvnoq va jonli ayol (Cheerful, Animated)"),
    "4": ("Brian", "en-US-BrianNeural", "Samimiy va erkin erkak (Casual, Friendly)"),
    "5": ("Ana", "en-US-AnaNeural", "Talaba qiz (Yosh qiz - Cute student)"),
    "6": ("Eric", "en-US-EricNeural", "Talaba yigit (Yosh yigit - Student)"),
    "7": ("Christopher", "en-US-ChristopherNeural", "Hikoyachi / Detektiv (Jiddiy erkak - Storyteller)"),
    "8": ("Guy", "en-US-GuyNeural", "Ehtirosli erkak ovozi (Passionate)"),
    "9": ("Jenny", "en-US-JennyNeural", "Standart do'stona ayol (Friendly, Soft)"),
    "10": ("Aria", "en-US-AriaNeural", "Pozitiv va yoqimli ayol (Positive, Confident)"),
    "11": ("Roger", "en-US-RogerNeural", "Bosiq qariya / Hikoyachi (Older Male - Calm)"),
    "12": ("Michelle", "en-US-MichelleNeural", "Rasmiy ayol / Ekspert (Professional)"),
    "13": ("Steffan", "en-US-SteffanNeural", "Dramatik / Sirli erkak (Dramatic, Dark)"),
    "14": ("Madina", "uz-UZ-MadinaNeural", "🇺🇿 O'zbek ayol ovozi (Uzbek Female)"),
    "15": ("Sardor", "uz-UZ-SardorNeural", "🇺🇿 O'zbek erkak ovozi (Uzbek Male)"),
}

# Emotion modulation presets (Pitch, Rate, Volume)
EMOTION_PRESETS = {
    "adam": {"pitch": "+0Hz", "rate": "+4%", "volume": "+5%", "name": "🌟 Adam Hikoyachi (ElevenLabs Pacing - 750ms pauza)"},
    "narrator": {"pitch": "+0Hz", "rate": "+4%", "volume": "+5%", "name": "🎙️ Hikoyachi (Adam Uslubi)"},
    "neutral": {"pitch": "+0Hz", "rate": "+0%", "volume": "+0%", "name": "Oddiy (Natural / Tabiiy)"},
    "fearful": {"pitch": "+8Hz", "rate": "+4%", "volume": "+10%", "name": "Qo'rquv / Vahima 😱 (Scared)"},
    "whisper": {"pitch": "-6Hz", "rate": "-12%", "volume": "-15%", "name": "Sirli / Shivirlash 🤫 (Whisper)"},
    "cheerful": {"pitch": "+6Hz", "rate": "+8%", "volume": "+10%", "name": "Hayajon / Xursandlik 😃 (Excited)"},
    "sad": {"pitch": "-8Hz", "rate": "-14%", "volume": "-10%", "name": "Qayg'u / Xafalik 😢 (Sad)"},
    "angry": {"pitch": "-3Hz", "rate": "+10%", "volume": "+20%", "name": "Jahldor / Qat'iy 😡 (Angry)"},
    "detective": {"pitch": "-3Hz", "rate": "-8%", "volume": "+5%", "name": "Detektiv / Tergov 🕵️ (Dramatic)"},
}

DEFAULT_VOICE = "adam"

def resolve_voice(voice_input: str) -> str:
    """Resolve user input (number or voice name) to Microsoft voice ID."""
    v = str(voice_input).strip().lower()
    if v in VOICES:
        return VOICES[v][1]
    for key, (name, voice_id, desc) in VOICES.items():
        if v == name.lower() or v == voice_id.lower() or v in desc.lower():
            return voice_id
    if "neural" in v:
        return voice_input.strip()
    return VOICES[DEFAULT_VOICE][1]

async def generate_speech_edge(text: str, voice: str, rate: str, pitch: str, volume: str, output_path: Path):
    """Generate speech using Microsoft Edge Neural TTS with SSML pause breaks."""
    import edge_tts
    import edge_tts.communicate

    orig_mkssml = edge_tts.communicate.mkssml

    def custom_mkssml(tc, escaped_text):
        if isinstance(escaped_text, bytes):
            escaped_text = escaped_text.decode("utf-8")

        # Allow unescaped natural pause breaks like <break time="500ms"/>
        unescaped = (escaped_text
            .replace("&lt;break time=&quot;", "<break time=\"")
            .replace("&quot;/&gt;", "\"/>")
            .replace("&quot; /&gt;", "\"/>")
        )

        return (
            "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='en-US'>"
            f"<voice name='{tc.voice}'>"
            f"<prosody pitch='{tc.pitch}' rate='{tc.rate}' volume='{tc.volume}'>"
            f"{unescaped}"
            "</prosody></voice></speak>"
        )

    try:
        edge_tts.communicate.mkssml = custom_mkssml
        communicate = edge_tts.Communicate(text, voice, rate=rate, pitch=pitch, volume=volume)
        await communicate.save(str(output_path.resolve()))
    finally:
        edge_tts.communicate.mkssml = orig_mkssml

def generate_speech_pyttsx3(text: str, output_path: Path):
    """Fallback offline speech using Windows SAPI5 (pyttsx3)."""
    import pyttsx3
    import re
    # Remove XML breaks for pyttsx3
    clean_text = re.sub(r'<[^>]+>', ' ', text)
    engine = pyttsx3.init()
    engine.setProperty('rate', 150)
    engine.save_to_file(clean_text, str(output_path.resolve()))
    engine.runAndWait()

def convert_text_to_speech(
    text: str,
    voice: str,
    rate: str = "+0%",
    pitch: str = "+0Hz",
    volume: str = "+0%",
    emotion: str = None,
    output_file: Path = None,
    play_after: bool = True
):
    if not text.strip():
        print("[XATO] Matn bo'sh! Iltimos, matn kiriting.")
        return False

    # Apply emotion preset if specified
    if emotion and emotion.lower() in EMOTION_PRESETS:
        preset = EMOTION_PRESETS[emotion.lower()]
        pitch = preset["pitch"]
        rate = preset["rate"]
        volume = preset["volume"]
        print(f"[EMOTSIYA] '{preset['name']}' rejimi faollashtirildi.")

    script_dir = Path(__file__).resolve().parent
    project_root = script_dir.parent
    ovoz_dir = project_root / "ovoz"
    ovoz_dir.mkdir(parents=True, exist_ok=True)

    if not output_file:
        output_file = ovoz_dir / "output.mp3"

    print(f"\n[MICROSOFT NEURAL TTS] Ovoz yaratilmoqda...")
    print(f" -> Ovoz personaji: {voice}")
    print(f" -> Emotsiya: {emotion or 'Standart'}")
    print(f" -> Tezlik: {rate} | Ohang (Pitch): {pitch} | Balandlik: {volume}")
    print(f" -> Matn uzunligi: {len(text)} ta belgi")

    success = False
    try:
        asyncio.run(generate_speech_edge(text, voice, rate, pitch, volume, output_file))
        print(f"[MUVAFFAQINCH] Ovoz muvaffaqiyatli saqlandi: {output_file}")
        success = True
    except Exception as e:
        print(f"[OGOHLANTIRISH] Microsoft online serverga ulanishda xatolik ({e}).")
        print("[OFFLINE REJIM] Windows ichki ovoz tizimi (SAPI5) orqali yaratilmoqda...")
        try:
            generate_speech_pyttsx3(text, output_file)
            print(f"[MUVAFFAQINCH] Offline ovoz saqlandi: {output_file}")
            success = True
        except Exception as e2:
            print(f"[XATO] Ovoz yaratib bo'lmadi: {e2}")
            return False

    # Also save a timestamped copy in ovoz/ folder for history
    try:
        timestamp = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
        history_file = ovoz_dir / f"ovoz_{timestamp}.mp3"
        import shutil
        shutil.copy2(output_file, history_file)
        print(f"[ARXIV] Nusxasi saqlandi: {history_file.name}")
    except Exception:
        pass

    if success and play_after:
        try:
            print("[IJRO] Ovoz eshittirilmoqda...")
            os.startfile(str(output_file.resolve()))
        except Exception:
            pass

    return success

def show_menu():
    print("\n" + "="*65)
    print("      MICROSOFT NEURAL TTS (EMOTIONAL & HUMAN) - HAYOL STUDIO")
    print("="*65)
    print("Mavjud personaj ovozlari:")
    for k, (name, vid, desc) in VOICES.items():
        print(f"  [{k:>2}] {name:<14} -> {desc}")
    print("\nEmotsiya rejimlari (--emotion):")
    for ek, edata in EMOTION_PRESETS.items():
        print(f"  - {ek:<12} -> {edata['name']}")
    print("="*65)

def main():
    parser = argparse.ArgumentParser(description="Microsoft Emotional TTS for Hayol Studio")
    parser.add_argument("voice", nargs="?", default="4", help="Ovoz raqami yoki nomi (1-15)")
    parser.add_argument("--file", "-f", default="chapter.txt", help="O'qiladigan txt fayl")
    parser.add_argument("--text", "-t", default=None, help="To'g'ridan-to'g'ri matn berish")
    parser.add_argument("--emotion", "-e", default=None, help="Emotsiya (fearful, whisper, cheerful, sad, angry, detective)")
    parser.add_argument("--rate", "-r", default="+0%", help="Ovoz tezligi (+0%%, -10%%, +10%%)")
    parser.add_argument("--pitch", "-p", default="+0Hz", help="Ovoz ohangi (+0Hz, +8Hz, -6Hz)")
    parser.add_argument("--volume", "-v", default="+0%", help="Ovoz balandligi (+0%%, +10%%, -15%%)")
    parser.add_argument("--out", "-o", default=None, help="Chiqish mp3 fayli yo'li")
    parser.add_argument("--no-play", action="store_true", help="Ovozni avtomatik eshittirmaslik")
    parser.add_argument("--list", action="store_true", help="Ovozlar ro'yxatini ko'rish")

    # Preprocess sys.argv to handle negative values (e.g. --rate -12% -> --rate=-12%)
    cleaned_argv = []
    i = 1
    while i < len(sys.argv):
        arg = sys.argv[i]
        if arg in ('--rate', '-r', '--pitch', '-p', '--volume', '-v') and i + 1 < len(sys.argv) and not sys.argv[i + 1].startswith('--'):
            cleaned_argv.append(f"{arg}={sys.argv[i + 1]}")
            i += 2
        else:
            cleaned_argv.append(arg)
            i += 1

    args = parser.parse_args(cleaned_argv)

    if args.list:
        show_menu()
        return

    script_dir = Path(__file__).resolve().parent
    raw_path = Path(args.file)
    if raw_path.is_absolute() and raw_path.exists():
        file_path = raw_path
    elif raw_path.exists():
        file_path = raw_path.resolve()
    elif (script_dir / args.file).exists():
        file_path = (script_dir / args.file).resolve()
    elif (script_dir / "chapter.txt").exists():
        file_path = (script_dir / "chapter.txt").resolve()
    else:
        file_path = raw_path

    if args.text:
        content = args.text
    else:
        if not file_path.exists():
            if (script_dir / "chapter.txt").exists():
                file_path = script_dir / "chapter.txt"
            else:
                print(f"[XATO] Fayl topilmadi: {file_path}")
                return
        with open(file_path, "r", encoding="utf-8") as f:
            content = f.read()

    voice_id = resolve_voice(args.voice)
    output_path = Path(args.out) if args.out else None

    convert_text_to_speech(
        text=content,
        voice=voice_id,
        rate=args.rate,
        pitch=args.pitch,
        volume=args.volume,
        emotion=args.emotion,
        output_file=output_path,
        play_after=not args.no_play
    )

if __name__ == "__main__":
    main()
