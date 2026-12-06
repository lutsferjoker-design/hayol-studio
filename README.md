# 🎬 Hayol Studio (Stickman Studio)

> **"Hayol"** means *"imagination"* in Uzbek — turn whatever you imagine into a 2D animated SVG scene and video, free and open source.

🇺🇿 **[O‘zbekcha hujjat (README.uz.md)](README.uz.md)**

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)
![SVG.js](https://img.shields.io/badge/SVG.js-FF6F61?style=flat)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)

![Hayol Studio Demo](docs/images/demo.gif)

---

## ✨ Key Features

- **🤖 Local AI & Offline Rule-Based Scene Generation:** Write prompts in **Uzbek or English** to stage 2D SVG scenes, characters, and animated backgrounds. Works out of the box in offline **Rule/Catalog** mode or with local **Ollama** (`qwen2.5-coder:3b` / `qwen2.5:1.5b` via `Modelfile`), plus optional cloud/Antigravity gateway support.
- **🎨 Modular Character & Rig Editor:** Combine **65+ characters**, outfits, facial expressions, props, animals, and articulated skeletal rig controls (`Bo‘g‘inlar / Rig`) using `SVG.js` and `Rough.js`.
- **🎭 35+ Ready-to-Use Animated Scenes Included:**
  - `src/backgrounds/hayol/` & [`examples/Hayol_22_Sahna_2_Personaj_KODLAR/`](examples/Hayol_22_Sahna_2_Personaj_KODLAR/Hayol_Kodlar/README_UZ.md) — 22 animated scenes (Uzbek bazaar, bus stops, forests, crime scenes, observatory) + 2 characters (*Orc Warrior*, *Centaur Guardian*).
  - `src/backgrounds/sahnalar/` & [`examples/Hayol_Barcha_Tayyor_Sahnalar/`](examples/Hayol_Barcha_Tayyor_Sahnalar/README_UZ.md) — 13 detailed detective & atmospheric scenes (`BOSHLASH.html` interactive gallery).
- **🎞️ Storyboard & Video Export:** Build multi-shot storyboards across **8 YouTube & Shorts aspect ratios** (`1920×1080`, `1080×1920`, `1280×720`, `2560×1440`, etc.) and export as **PNG, SVG, WebM**, or **MP4** via Playwright + FFmpeg (`story-video/render_scene.py`).
- **🎙️ Microsoft Edge Neural TTS & Lip-Sync:** Generate expressive Uzbek (*Madina*, *Sardor*) and English (*Adam*, *Ava*, *Andrew*, etc.) narration via [`tts/tts_engine.py`](tts/tts_engine.py) with emotion presets, breathing pauses, and automatic mouth lip-sync.
- **💾 Local-First Storage:** Save projects and generated scenes directly in your browser's IndexedDB gallery.

---

## 📸 Screenshots

| AI & Prompt Studio | Skeletal Rig & Manual Editor | Storyboard & Neural TTS |
| :---: | :---: | :---: |
| ![Prompt Studio](docs/images/prompt.png) | ![Rig Editor](docs/images/editor.png) | ![Storyboard and TTS](docs/images/storyboard.png) |

---

## 🚀 Quick Start (Windows)

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- *(Optional for local AI)* [Ollama](https://ollama.com/)
- *(Optional for TTS & MP4 export)* [Python](https://www.python.org/) (3.10+) and [FFmpeg](https://ffmpeg.org/):
  ```bash
  pip install edge-tts playwright
  playwright install chromium
  ```

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/lutsferjoker-design/hayol-studio.git
   cd hayol-studio
   ```

2. Install Node dependencies:
   ```bash
   npm install
   ```

3. *(Optional)* Copy [`.env.example`](.env.example) to `.env.local` if you want to configure custom local Ollama/API variables.

4. Start the development server:
   - On Windows, double-click **`START-STICKMAN-STUDIO.bat`**, or run:
     ```bash
     npm run dev
     ```
   - Open **`http://127.0.0.1:5173`** in your browser.

### Build & Preview
```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```text
hayol-studio/
├── src/
│   ├── ai/                         # AI scene clients, SVG sanitizer & validation
│   ├── assets/                     # Asset registry & metadata
│   ├── backgrounds/
│   │   ├── hayol/                  # 22 animated scenes + fantasy characters
│   │   ├── sahnalar/               # 13 detective & atmospheric scenes
│   │   ├── antwerp/                # Antwerp documentary backgrounds
│   │   └── idaho/                  # Idaho investigation backgrounds
│   ├── characters/                 # 65+ characters & articulated rig system
│   ├── director/                   # Cinematic scene director
│   ├── prompt/                     # Uzbek/English prompt parser
│   ├── ui/                         # Studio UI (Library, Rig Inspector, Storyboard, TTS)
│   └── main.ts                     # Application entry point
├── server/aiGateway.mjs            # Local AI, TTS & MP4 render middleware
├── tts/tts_engine.py               # Microsoft Edge Neural TTS CLI
├── story-video/render_scene.py     # Animated SVG -> MP4 renderer
├── examples/                       # Standalone scene packs, movie demos & universal rig
└── docs/images/                    # Demo GIF, screenshots & social banner
```

---

## 🤝 Contributing

Pull requests, bug reports, and new SVG characters or scenes are welcome! If you find **Hayol Studio** useful, please consider giving it a ⭐ on GitHub.

## 📄 License

Distributed under the **MIT License**. See [LICENSE](LICENSE) for details.
