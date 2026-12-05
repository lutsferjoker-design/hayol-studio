# Stickman Studio — Hayol

Prompt va tayyor kutubxona elementlari yordamida **2D SVG personajlar, jonli animatsiyali sahnalar va videolar** yaratish studiyasi. TypeScript, Vite, `@svgdotjs/svg.js` va `roughjs` asosida qurilgan.

## Asosiy imkoniyatlar

- **Prompt asosida sahna yaratish:** O‘zbekcha yoki inglizcha matn bo‘yicha tayyor katalogdan yoki AI yordamida harakatli SVG sahnalar yaratish.
- **Qo‘lda tahrirlash (`Manual`) va Rig boshqaruvi:** Personaj pozalari, yuz ifodalari, kiyimlar, buyumlar, bo‘g‘inlar (rig) va qatlamlarni erkin sozlash.
- **Kadrlar doskasi (`Storyboard`) va Video eksport:** Sahnalar ketma-ketligini tuzish, PNG, SVG, WebM hamda Playwright + FFmpeg (`story-video/render_scene.py`) orqali MP4 video eksport qilish.
- **YouTube o‘lcham shablonlari:** 8 xil tayyor format (1280×720 muqova, 1920×1080 Full HD, 1080×1920 Shorts, banner va boshqalar).
- **Ovoz studiyasi (Microsoft Edge Neural TTS):** [tts/tts_engine.py](tts/tts_engine.py) orqali o‘zbekcha (*Madina*, *Sardor*) va inglizcha neyron ovozlarda emotsiyali nutq yaratish va personaj labi bilan sinxronlash.
- **Galereya:** Yaratilgan sahna va rasmlarni brauzerning IndexedDB xotirasida saqlash.

## Loyiha tuzilishi

```text
hayol/
├── src/
│   ├── ai/                         # AI mijozlari, SVG sanitizer va validatsiya
│   ├── assets/                     # Kutubxona reyestri va metama'lumotlar
│   ├── backgrounds/
│   │   ├── hayol/                  # 22 ta jonli sahna + 2 ta personaj (ork, kentavr)
│   │   ├── sahnalar/               # 13 ta tayyor detektiv/atmosfera sahnasi
│   │   ├── antwerp/                # Antwerp hikoyasi fonlari
│   │   └── idaho/                  # Idaho hikoyasi fonlari
│   ├── characters/                 # Barcha personajlar va rig tizimi
│   ├── director/                   # Kinematik sahna rejissyori
│   ├── movie/                      # To‘liq filmlar ssenariylari
│   ├── prompt/                     # O‘zbekcha/inglizcha prompt tahlilchisi
│   ├── ui/                         # Studiya UI panellari (Kutubxona, Inspector, TTS va b.)
│   └── main.ts                     # Asosiy ilova kirish nuqtasi
├── server/aiGateway.mjs            # Mahalliy AI, TTS va video-render gateway
├── tts/tts_engine.py               # Microsoft Edge Neural TTS skripti
├── story-video/render_scene.py     # SVG -> MP4 video render skripti
├── Hayol_22_Sahna_2_Personaj_KODLAR/   # 22 ta sahna va 2 ta personaj to‘plami (mustaqil demo bilan)
├── Hayol_Barcha_Tayyor_Sahnalar/       # 13 ta tayyor detektiv sahnasi (BOSHLASH.html bilan)
├── public/                         # Statik SVG, audio va preview rasmlar
└── scripts/                        # Fon tekshirish (`bg-check.mjs`) va video render skriptlari
```

## O‘rnatish va ishga tushirish

### 1. Paketlarni o‘rnatish
```powershell
npm install
```

### 2. Dasturni ishga tushirish
Windows’da `START-STICKMAN-STUDIO.bat` faylini ishga tushiring yoki terminaldan:
```powershell
npm run dev
```
So‘ng brauzerda `http://127.0.0.1:5173` manzilini oching.

### 3. Tekshirish va yig‘ish (`build`)
```powershell
npm run build
npm run preview
```

### 4. Python bog‘liqliklari (ixtiyoriy — ovoz va MP4 render uchun)
- **Microsoft Neural TTS** uchun: `pip install edge-tts`
- **MP4 video eksport** uchun: `pip install playwright` va tizimda `ffmpeg` o‘rnatilgan bo‘lishi kerak.

## AI ulanishi

- **Antigravity AI (`/api/ai/agent`):** API kalitsiz ishlaydigan standart sahna generatori.
- **Mahalliy LLM (Ollama):** Kompyuteringizda Ollama (`http://127.0.0.1:11434`) ishlayotgan bo‘lsa, `Modelfile` asosida `hayol-ai` (`qwen2.5-coder:3b`) yoki `qwen2.5:1.5b` modellaridan foydalanish mumkin.
- **Muhit o‘zgaruvchilari:** Namuna uchun [.env.example](.env.example) faylini `.env.local` ga nusxalang (`.env*` fayllar `.gitignore` orqali GitHub’dan himoyalangan).
