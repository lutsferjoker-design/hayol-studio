# 🎬 Hayol Studio (Stickman Studio)

> **"Hayol"** — tasavvuringizdagi g‘oyani **2D SVG animatsiya va videoga** aylantiruvchi bepul, ochiq kodli (Open Source) ijodiy studiya.

🇬🇧 **[English documentation (README.md)](README.md)**

![Hayol Studio Demo](docs/images/demo.gif)

---

## ✨ Asosiy imkoniyatlar

- **🤖 Prompt va AI orqali sahna yaratish:** O‘zbekcha yoki inglizcha matn yozib, harakatli 2D SVG sahnalar, personajlar va fonlarni yaratish (**Qoidalar** internetsiz rejimi, **Antigravity AI** va mahalliy **Ollama** `hayol-ai` / `qwen2.5`).
- **🎨 Personajlar va Rig (Bo‘g‘inlar) tahrirlagichi:** **65+ personaj**, kiyimlar, yuz ifodalari, buyumlar, hayvonlar va bo‘g‘inlar boshqaruvi (`SVG.js` + `Rough.js`).
- **🎭 35+ tayyor jonli sahnalar to‘plami:**
  - `src/backgrounds/hayol/` va [`Hayol_22_Sahna_2_Personaj_KODLAR/`](Hayol_22_Sahna_2_Personaj_KODLAR/Hayol_Kodlar/README_UZ.md) — 22 ta jonli sahna + 2 ta personaj (*Ork*, *Kentavr*).
  - `src/backgrounds/sahnalar/` va [`Hayol_Barcha_Tayyor_Sahnalar/`](Hayol_Barcha_Tayyor_Sahnalar/README_UZ.md) — 13 ta tayyor detektiv sahnasi (`BOSHLASH.html` bilan).
- **🎞️ Kadrlar doskasi (Storyboard) va Video eksport:** YouTube’ning **8 xil formatida** (`1920×1080`, `1080×1920 Shorts`, `1280×720` va b.) kadrlar tuzish, **PNG, SVG, WebM** va Playwright + FFmpeg (`story-video/render_scene.py`) orqali **MP4** eksport qilish.
- **🎙️ Microsoft Edge Neural TTS va Lab Sinxronizatsiyasi:** [`tts/tts_engine.py`](tts/tts_engine.py) orqali o‘zbekcha (*Madina*, *Sardor*) va inglizcha neyron ovozlarda emotsiyali nutq yaratish.
- **💾 Mahalliy galereya:** Yaratilgan rasmlar va loyihalar brauzerning IndexedDB xotirasida saqlanadi.

---

## 📸 Skrinshotlar

| Prompt Studiyasi | Bo‘g‘inlar (Rig) va Tahrirlash | Storyboard va Neural TTS |
| :---: | :---: | :---: |
| ![Prompt](docs/images/prompt.png) | ![Editor](docs/images/editor.png) | ![Storyboard](docs/images/storyboard.png) |

---

## 🚀 O‘rnatish va ishga tushirish

1. Repozitoriyni yuklab oling:
   ```bash
   git clone https://github.com/lutsferjoker-design/hayol-studio.git
   cd hayol-studio
   ```
2. Paketlarni o‘rnating:
   ```bash
   npm install
   ```
3. Windows’da **`START-STICKMAN-STUDIO.bat`** faylini ishga tushiring yoki terminaldan:
   ```bash
   npm run dev
   ```
4. Brauzerda **`http://127.0.0.1:5173`** manzilini oching.

### Tekshirish va yig‘ish
```bash
npm run build
npm run preview
```

### Python bog‘liqliklari (ixtiyoriy — ovoz va MP4 eksport uchun)
- **Microsoft Neural TTS:** `pip install edge-tts`
- **MP4 video eksport:** `pip install playwright` va tizimda `ffmpeg` o‘rnatilgan bo‘lishi kerak.

---

## 📄 Litsenziya
**MIT License** — batafsil ma’lumot uchun [LICENSE](LICENSE) fayliga qarang.
