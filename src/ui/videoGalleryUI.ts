// ============================================================================
// VIDEO GALLERY UI — Yaratilgan Videolar Studiyasi
// Displays all previously created movies, cinematic shots, and animated clips.
// Features in-dialog player, category filters, search, and direct MP4 download.
// ============================================================================

export interface CreatedVideo {
  id: string;
  title: string;
  category: 'movies' | 'shots' | 'samples';
  categoryLabel: string;
  duration: string;
  badge: string;
  badgeGradient: string;
  videoUrl: string;
  moviePageUrl?: string;
  posterUrl: string;
  description: string;
  tags: string[];
  fileSize: string;
  resolution: string;
  fps: number;
}

export const CREATED_VIDEOS_DATA: CreatedVideo[] = [
  // ── 1. TO'LIQ FILMLAR (FLAGSHIP MOVIES) ──────────────────────────────────
  {
    id: 'antwerp-heist',
    title: "💎 Bob's Case Files: Antwerp Olmos O'g'irligi",
    category: 'movies',
    categoryLabel: "To'liq Film",
    duration: '8.5 daqiqa (8:30)',
    badge: '13 KADR · 8.5 MIN',
    badgeGradient: 'linear-gradient(135deg, #f59e0b, #b91c1c)',
    videoUrl: '/antwerp_diamond_heist_documentary.mp4',
    moviePageUrl: './examples/antwerp_heist_movie.html',
    posterUrl: '/previews/thumbnail.png',
    description: "Leonardo Notarbartolo va 'Turin maktabi' jinoiy guruhining 2003-yilda Antwerp Butunjahon Olmos Markazidagi shov-shuvli o'g'irligi. Buzilmas seyf xonasi, sensorlarni aldash, August Van Camp fermasida qoldirilgan dalillar va detektiv Bob ning to'liq tergovi.",
    tags: ['Leonardo Notarbartolo', 'Speedy', 'The King of Keys', 'The Monster', 'August Van Camp', 'Detektiv Bob', '1080p', '60fps'],
    fileSize: '44.9 MB',
    resolution: '1920x1080 (Full HD)',
    fps: 60,
  },
  {
    id: 'watts-investigation',
    title: '🎬 Vatts Oilasi Fojiasi: Shanann va Bolalar Siri',
    category: 'movies',
    categoryLabel: "To'liq Film",
    duration: '10 daqiqa (10:00)',
    badge: '10 MIN · TERGOV FILMI',
    badgeGradient: 'linear-gradient(135deg, #ef4444, #dc2626)',
    videoUrl: '/watts_investigation_10min.mp4',
    moviePageUrl: './examples/watts_investigation_movie.html',
    posterUrl: '/previews/preview_act1.png',
    description: "2018-yil avgust oyida Frederik shahrida sodir bo'lgan sirli voqealar. Shanann Vatts va qizlarining g'oyib bo'lishi, Nikole Atkinsonning politsiyaga xabari, Kris Vattsning xatti-harakatlari va poligraf tekshiruvi orqali ochilgan haqiqat.",
    tags: ['Shanann Watts', 'Chris Watts', 'Nikole Atkinson', 'Tammy Lee', 'Tergov', '1080p'],
    fileSize: '15.6 MB',
    resolution: '1920x1080 (Full HD)',
    fps: 30,
  },
  {
    id: 'idaho-investigation',
    title: '🎬 Aydaxo Talabalar Uyi Fojiasi',
    category: 'movies',
    categoryLabel: "To'liq Film",
    duration: '3 daqiqa (3:00)',
    badge: '3 MIN · 6 TA SAHNA',
    badgeGradient: 'linear-gradient(135deg, #e11d48, #be123c)',
    videoUrl: '/idaho_investigation_full_movie.mp4',
    moviePageUrl: './examples/idaho_investigation_movie.html',
    posterUrl: '/previews/idaho_movie_preview.png',
    description: "Moskva (Aydaxo) shahridagi King Road uyi, soat tungi 03:00 dan 04:30 gacha bo'lgan vaqt oralig'i, oq rangli Hyundai Elantra harakati, qoldirilgan pichoq qini va politsiya ekspertizasining yakuniy xulosasi.",
    tags: ['Aydaxo', 'King Road', 'Hyundai Elantra', 'Tergov', '1080p'],
    fileSize: '26.4 MB',
    resolution: '1920x1080 (Full HD)',
    fps: 30,
  },
  {
    id: 'grand-story-60s',
    title: '🌟 60 Soniyalik Grand Kino Hikoya',
    category: 'movies',
    categoryLabel: "To'liq Film",
    duration: '1 daqiqa (0:60)',
    badge: '60s KINO · BARCHA PERSONAJLAR',
    badgeGradient: 'linear-gradient(135deg, #f59e0b, #d97706)',
    videoUrl: '/grand_story_60s.mp4',
    moviePageUrl: './examples/grand_story_60s.html',
    posterUrl: '/previews/grand_story_preview.png',
    description: "Studiyaning barcha mashhur personajlari: Batman (Qorong'u ritsari), Momqaldiroq xudosi Tor, Graf Drakula, Qabriston skeleti va Yovuz Goblin o'rtasidagi shiddatli to'qnashuv va dinamik kino sahnalari.",
    tags: ['Batman', 'Thor', 'Dracula', 'Skelet', 'Goblin', '1080p', '60fps'],
    fileSize: '8.2 MB',
    resolution: '1920x1080 (Full HD)',
    fps: 60,
  },

  // ── 2. ANTWERP HEIST 60 FPS KADRLAR SERIYASI ────────────────────────────
  {
    id: 'shot-01a',
    title: '🎞️ Kadr 01a: Bank Xavfsizlik Koridori & Kameralar',
    category: 'shots',
    categoryLabel: '60fps Kadr',
    duration: '15 soniya',
    badge: '60 FPS · KADR 01A',
    badgeGradient: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
    videoUrl: '/kadirlar_60fps/01_shot_01a.mp4',
    posterUrl: '/previews/preview_shot01b_vault_detectives.png',
    description: "Antwerp olmos markazi koridoridagi xavfsizlik kameralari, infraqizil nurlar va politsiyachilar nazorati.",
    tags: ['Antwerp Heist', 'Bank', 'Kameralar', '60fps'],
    fileSize: '524 KB',
    resolution: '1280x720',
    fps: 60,
  },
  {
    id: 'shot-01b',
    title: '🎞️ Kadr 01b: Seyf Xonasi Eshigi va Magnit Qulf',
    category: 'shots',
    categoryLabel: '60fps Kadr',
    duration: '20 soniya',
    badge: '60 FPS · KADR 01B',
    badgeGradient: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
    videoUrl: '/kadirlar_60fps/02_shot_01b.mp4',
    posterUrl: '/previews/preview_shot01b_vault_detectives.png',
    description: "Yer osti ikki qavatli seyf darvozasi, uning 10 ta xavfsizlik qatlami va tergovchilar ko'zdan kechirishi.",
    tags: ['Seyf Eshigi', 'Sensorlar', 'Detektiv Bob', '60fps'],
    fileSize: '786 KB',
    resolution: '1280x720',
    fps: 60,
  },
  {
    id: 'shot-02a',
    title: '🎞️ Kadr 02a: Leonardo Notarbartolo va Seyf Rejasi',
    category: 'shots',
    categoryLabel: '60fps Kadr',
    duration: '18 soniya',
    badge: '60 FPS · KADR 02A',
    badgeGradient: 'linear-gradient(135deg, #6366f1, #4338ca)',
    videoUrl: '/kadirlar_60fps/03_shot_02a.mp4',
    posterUrl: '/previews/preview_shot02a_bob_office.png',
    description: "Leonardo ijara olgan seyf qutisi bahonasida har bir detal va mexanizmni qalam bilan chizib rejalashtirishi.",
    tags: ['Leonardo', 'Rejalashtirish', 'Detektiv Bob', '60fps'],
    fileSize: '524 KB',
    resolution: '1280x720',
    fps: 60,
  },
  {
    id: 'shot-02b',
    title: '🎞️ Kadr 02b: Magnit Sensorlarni Aldash',
    category: 'shots',
    categoryLabel: '60fps Kadr',
    duration: '12 soniya',
    badge: '60 FPS · KADR 02B',
    badgeGradient: 'linear-gradient(135deg, #6366f1, #4338ca)',
    videoUrl: '/kadirlar_60fps/04_shot_02b.mp4',
    posterUrl: '/previews/frame_04_shot02b_preview.png',
    description: "Maxsus alyumin plastinka va lenta yordamida eshik datchiklarini signallarsiz chetlab o'tish jarayoni.",
    tags: ['Sensorlar', 'Magnit', 'Xakerlik', '60fps'],
    fileSize: '262 KB',
    resolution: '1280x720',
    fps: 60,
  },
  {
    id: 'shot-05a',
    title: '🎞️ Kadr 05a: Turin Maktabi Guruhi Yig‘ilishi',
    category: 'shots',
    categoryLabel: '60fps Kadr',
    duration: '20 soniya',
    badge: '60 FPS · KADR 05A',
    badgeGradient: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
    videoUrl: '/kadirlar_60fps/09_shot_05a.mp4',
    posterUrl: '/previews/preview_shot05a_gang_planning.png',
    description: "Turin maktabi jinoiy guruhining ko'chma xonadondagi yig'ilishi va harakat rejasini tuzishi.",
    tags: ['Leonardo', 'The Monster', 'The King of Keys', '60fps'],
    fileSize: '1.7 MB',
    resolution: '1280x720',
    fps: 60,
  },
  {
    id: 'shot-05b',
    title: '🎞️ Kadr 05b: Lak Purkash & Soxta Kalitlar (Tebranuvchi Chiroq)',
    category: 'shots',
    categoryLabel: '60fps Kadr',
    duration: '20 soniya',
    badge: '60 FPS · KADR 05B',
    badgeGradient: 'linear-gradient(135deg, #f59e0b, #d97706)',
    videoUrl: '/kadirlar_60fps/10_shot_05b.mp4',
    posterUrl: '/previews/preview_shot05a_gang_planning.png',
    description: "Tebranuvchi sariq lampochka ostida soxta kalitlar nusxasini olish, lak purkash va datchiklarni aldash ssenariysi.",
    tags: ['Leonardo', 'Locksmith', 'Soxta Kalit', 'Tebranuvchi Chiroq', '60fps'],
    fileSize: '1.7 MB',
    resolution: '1280x720',
    fps: 60,
  },
  {
    id: 'shot-09a',
    title: '🎞️ Kadr 17 (09a): E19 Trassasida Tungi Qochish',
    category: 'shots',
    categoryLabel: '60fps Kadr',
    duration: '19 soniya',
    badge: '60 FPS · KADR 17 (09A)',
    badgeGradient: 'linear-gradient(135deg, #0284c7, #0369a1)',
    videoUrl: '/kadirlar_60fps/17_shot_09a.mp4',
    posterUrl: '/previews/preview_shot09b_highway.png',
    description: "E19 avtomagistralida tungi qochish, yon chiroqlari yoqilgan o'tib turgan mashinalar, yomg'ir va yo'l bo'yidagi harakatlanuvchi kalamushlar.",
    tags: ['E19 Highway', 'Tungi Trassa', 'Mashinalar', 'Kalamushlar', '60fps'],
    fileSize: '4.2 MB',
    resolution: '1280x720',
    fps: 60,
  },
  {
    id: 'shot-09b',
    title: '🎞️ Kadr 18 (09b): Dalillarni Yo‘l Chetidagi Axlatga Tashlash',
    category: 'shots',
    categoryLabel: '60fps Kadr',
    duration: '20 soniya',
    badge: '60 FPS · KADR 18 (09B)',
    badgeGradient: 'linear-gradient(135deg, #059669, #047857)',
    videoUrl: '/kadirlar_60fps/18_shot_09b.mp4',
    posterUrl: '/previews/preview_shot09b_highway.png',
    description: "Trassa bo'yida shoshilinch axlat tashlash sahnasi: orqa fonda yorug'lik sochib o'tayotgan mashinalar, yo'l to'sig'i va chetlarida qimirlab turgan jonli kalamushlar.",
    tags: ['Leonardo', 'Speedy', 'O‘tib turgan mashina', 'Kalamushlar', 'Axlat', '60fps'],
    fileSize: '4.8 MB',
    resolution: '1280x720',
    fps: 60,
  },
  {
    id: 'shot-10a',
    title: '🎞️ Kadr 19 (10a): August Van Camp O‘rmonda Dalillarni Topishi',
    category: 'shots',
    categoryLabel: '60fps Kadr',
    duration: '20 soniya',
    badge: '60 FPS · KADR 19 (10A)',
    badgeGradient: 'linear-gradient(135deg, #10b981, #059669)',
    videoUrl: '/kadirlar_60fps/19_shot_10a.mp4',
    posterUrl: '/previews/preview_shot10a_woods.png',
    description: "August Van Camp o‘rmon yo‘lida sayr qilib, axlat va yelvizakda qimirlab turgan hujjatlar, konvertlar, cheklar hamda yarim yeyilgan sendvichni hayrat bilan topishi.",
    tags: ['August Van Camp', 'Dokumentlar', 'Yomg‘ir', 'Dalillar', 'Sendvich', '60fps'],
    fileSize: '5.2 MB',
    resolution: '1280x720',
    fps: 60,
  },
  {
    id: 'shot-12b',
    title: '🎞️ Kadr 12b: Qochish Avtomobili va E19 O‘rmon Yo‘li',
    category: 'shots',
    categoryLabel: '60fps Kadr',
    duration: '30 soniya',
    badge: '60 FPS · KADR 12B',
    badgeGradient: 'linear-gradient(135deg, #ec4899, #be185d)',
    videoUrl: '/kadirlar_60fps/24_shot_12b.mp4',
    posterUrl: '/previews/frame_120s.png',
    description: "Speedy boshqaruvidagi qochish mashinasining shoshilinch holda o'rmon yo'liga burilishi va asabiy taranglik.",
    tags: ['Speedy', 'Qochish', 'E19 O‘rmon', '60fps'],
    fileSize: '5.9 MB',
    resolution: '1280x720',
    fps: 60,
  },
  {
    id: 'shot-13a',
    title: '🎞️ Kadr 13a: August Van Camp Fermasidagi Dalillar',
    category: 'shots',
    categoryLabel: '60fps Kadr',
    duration: '28 soniya',
    badge: '60 FPS · KADR 13A',
    badgeGradient: 'linear-gradient(135deg, #10b981, #047857)',
    videoUrl: '/kadirlar_60fps/25_shot_13a.mp4',
    posterUrl: '/previews/test_cast_preview.png',
    description: "Fermer August Van Camp o'rmondan topgan yarim yeb tashlangan sendvich, cheklar va o'g'irlangan hujjatlar.",
    tags: ['August Van Camp', 'Sendvich', 'Dalillar', '60fps'],
    fileSize: '3.7 MB',
    resolution: '1280x720',
    fps: 60,
  },
  {
    id: 'shot-13b',
    title: '🎞️ Kadr 13b: Detektiv Bob Tergov Yakuni & Sud',
    category: 'shots',
    categoryLabel: '60fps Kadr',
    duration: '35 soniya',
    badge: '60 FPS · KADR 13B',
    badgeGradient: 'linear-gradient(135deg, #f59e0b, #d97706)',
    videoUrl: '/kadirlar_60fps/26_shot_13b.mp4',
    posterUrl: '/previews/preview_shot12a_courtroom.png',
    description: "Detektiv Bob ning DNK dalillari orqali Leonardo Notarbartoloni qo'lga olishi va sud zolidagi yakun.",
    tags: ['Detektiv Bob', 'Sud', 'DNK', 'Antwerp Yakuni', '60fps'],
    fileSize: '6.8 MB',
    resolution: '1280x720',
    fps: 60,
  },

  // ── 3. NAMUNA VA QAHRAMONLAR ANIMATSIYALARI ─────────────────────────────
  {
    id: 'sample-detektiv-opening',
    title: '🎭 Detektiv Bob: Ofis Tergov Boshlanishi',
    category: 'samples',
    categoryLabel: 'Namuna Animatsiya',
    duration: '22 soniya',
    badge: 'DETEKTIV OFISI',
    badgeGradient: 'linear-gradient(135deg, #0284c7, #0369a1)',
    videoUrl: '/namuna/detektiv_opening.mp4',
    posterUrl: '/previews/preview_shot02a_bob_office.png',
    description: "Detektiv Bob ning qorong'u ofisida yong'in devori, shahar xaritasi va tergov doskasi bilan tanishuv sahnasi.",
    tags: ['Detektiv Bob', 'Ofis', 'Doska', 'Kino'],
    fileSize: '1.97 MB',
    resolution: '1280x720',
    fps: 30,
  },
  {
    id: 'sample-camp-scene',
    title: '🎭 August Van Camp: O‘rmon va Qishloq Manzarasi',
    category: 'samples',
    categoryLabel: 'Namuna Animatsiya',
    duration: '30 soniya',
    badge: 'VAN CAMP FERMASI',
    badgeGradient: 'linear-gradient(135deg, #16a34a, #15803d)',
    videoUrl: '/namuna/camp_scene.mp4',
    posterUrl: '/previews/test_cast_preview.png',
    description: "Qishloq kiyimidagi qariya August Van Camp yog'och hassasi bilan o'rmon chetida kezib dalillarni payqashi.",
    tags: ['August Van Camp', 'O‘rmon', 'Fermer', 'Animatsiya'],
    fileSize: '5.45 MB',
    resolution: '1280x720',
    fps: 30,
  },
  {
    id: 'sample-jangchi-ajdar',
    title: '🎭 Qahramon Jangchi va Qizil Ajdarho Jangi',
    category: 'samples',
    categoryLabel: 'Namuna Animatsiya',
    duration: '25 soniya',
    badge: 'JANG SAHNASI',
    badgeGradient: 'linear-gradient(135deg, #dc2626, #991b1b)',
    videoUrl: '/namuna/jangchi_va_ajdar.mp4',
    posterUrl: '/previews/preview_act3.png',
    description: "Qilich va qalqon bilan qurollangan jasur jangchining olov purkayotgan qizil qanotli ajdaho bilan jangi.",
    tags: ['Jangchi', 'Ajdarho', 'Qilich', 'Epik'],
    fileSize: '2.12 MB',
    resolution: '1280x720',
    fps: 30,
  },
  {
    id: 'sample-7-yulduz',
    title: '🎭 7 Yulduz Tilagi: Sehrli Tun Animatsiyasi',
    category: 'samples',
    categoryLabel: 'Namuna Animatsiya',
    duration: '20 soniya',
    badge: 'SEHRLI TUN',
    badgeGradient: 'linear-gradient(135deg, #9333ea, #7e22ce)',
    videoUrl: '/namuna/7_yulduz_tilagi_anim.mp4',
    posterUrl: '/previews/preview_act4.png',
    description: "Yulduzli osmon, mayin miltillovchi yulduzlar va ertaknamo muhitdagi sokin kinematik animatsiya.",
    tags: ['Yulduzlar', 'Sehr', 'Ertak', 'Tun'],
    fileSize: '1.93 MB',
    resolution: '1280x720',
    fps: 30,
  },
];

export class VideoGalleryUI {
  private container: HTMLElement;
  private videos: CreatedVideo[] = [...CREATED_VIDEOS_DATA];
  private selectedCategory: 'all' | 'movies' | 'shots' | 'samples' = 'all';
  private searchQuery: string = '';
  private currentActiveVideo: CreatedVideo = CREATED_VIDEOS_DATA[0];

  constructor(container: HTMLElement) {
    this.container = container;
    this.render();
    this.bindEvents();
  }

  public render(): void {
    const filteredVideos = this.getFilteredVideos();

    this.container.innerHTML = `
      <div style="display:flex; flex-direction:column; gap:16px;">
        
        <!-- ══════════════════════════════════════════════════════════════════ -->
        <!-- 1. FEATURED VIDEO PLAYER (ACTIVE NOW PLAYING)                     -->
        <!-- ══════════════════════════════════════════════════════════════════ -->
        <div style="background:linear-gradient(135deg, rgba(15,23,42,0.9), rgba(30,41,59,0.7)); border:1px solid #334155; border-radius:12px; padding:14px; display:flex; flex-direction:column; gap:10px; box-shadow:0 10px 25px -5px rgba(0,0,0,0.5);">
          
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <div style="display:flex; align-items:center; gap:8px;">
              <span style="font-size:1.3rem;">🎬</span>
              <div>
                <span id="player-category-badge" style="font-size:0.68rem; background:${this.currentActiveVideo.badgeGradient}; color:#fff; padding:2px 7px; border-radius:99px; font-weight:800; display:inline-block; margin-bottom:2px;">
                  ${this.currentActiveVideo.badge}
                </span>
                <h3 id="player-video-title" style="margin:0; font-size:1.05rem; font-weight:700; color:#f8fafc;">
                  ${this.currentActiveVideo.title}
                </h3>
              </div>
            </div>

            <div style="display:flex; gap:8px; align-items:center;">
              ${this.currentActiveVideo.moviePageUrl ? `
                <a
                  id="player-open-page-btn"
                  href="${this.currentActiveVideo.moviePageUrl}"
                  target="_blank"
                  class="btn-secondary"
                  style="text-decoration:none; display:inline-flex; align-items:center; gap:6px; font-size:0.8rem; padding:6px 12px; color:#38bdf8; border-color:#0284c7; background:rgba(2,132,199,0.15);"
                  title="Interaktiv film sahifasini yangi oynada ochish"
                >
                  <span>🌐 Film Sahifasi</span>
                  <span style="font-size:0.75rem;">↗</span>
                </a>
              ` : `
                <a
                  id="player-open-page-btn"
                  href="#"
                  target="_blank"
                  class="btn-secondary"
                  style="display:none; text-decoration:none; align-items:center; gap:6px; font-size:0.8rem; padding:6px 12px; color:#38bdf8; border-color:#0284c7; background:rgba(2,132,199,0.15);"
                >
                  <span>🌐 Film Sahifasi</span>
                  <span style="font-size:0.75rem;">↗</span>
                </a>
              `}

              <a
                id="player-download-btn"
                href="${this.currentActiveVideo.videoUrl}"
                download
                class="btn-secondary"
                style="text-decoration:none; display:inline-flex; align-items:center; gap:6px; font-size:0.8rem; padding:6px 12px; color:#34d399; border-color:#059669; background:rgba(5,150,105,0.15);"
                title="Videoni kompyuterga yuklab olish"
              >
                <span>⬇️ MP4 Yuklab Olish</span>
                <span id="player-file-size" style="font-size:0.72rem; color:#94a3b8;">(${this.currentActiveVideo.fileSize})</span>
              </a>
            </div>
          </div>

          <!-- Video element -->
          <div style="position:relative; width:100%; border-radius:10px; overflow:hidden; background:#000; aspect-ratio:16/9; max-height:420px; display:flex; align-items:center; justify-content:center;">
            <video
              id="main-gallery-video"
              src="${this.currentActiveVideo.videoUrl}"
              controls
              playsinline
              preload="metadata"
              poster="${this.currentActiveVideo.posterUrl}"
              style="width:100%; height:100%; object-fit:contain; background:#000;"
            ></video>
          </div>

          <p id="player-description" style="margin:2px 0 0 0; font-size:0.85rem; color:#cbd5e1; line-height:1.4;">
            ${this.currentActiveVideo.description}
          </p>

          <div id="player-tags" style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
            <span style="font-size:0.75rem; color:#94a3b8;">Format:</span>
            <span class="tag-chip" style="font-size:0.7rem; background:#1e293b; color:#93c5fd; padding:2px 7px; border-radius:4px; border:1px solid #334155;">
              ${this.currentActiveVideo.resolution}
            </span>
            <span class="tag-chip" style="font-size:0.7rem; background:#1e293b; color:#a7f3d0; padding:2px 7px; border-radius:4px; border:1px solid #334155;">
              ${this.currentActiveVideo.fps} FPS
            </span>
            ${this.currentActiveVideo.tags.map(t => `
              <span class="tag-chip" style="font-size:0.7rem; background:#1e293b; color:#cbd5e1; padding:2px 7px; border-radius:4px; border:1px solid #334155;">
                #${t}
              </span>
            `).join('')}
          </div>
        </div>

        <!-- ══════════════════════════════════════════════════════════════════ -->
        <!-- 2. FILTER TABS & SEARCH BAR                                       -->
        <!-- ══════════════════════════════════════════════════════════════════ -->
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <!-- Category tabs -->
          <div style="display:flex; gap:6px; flex-wrap:wrap;" role="tablist">
            <button
              type="button"
              class="video-category-tab ${this.selectedCategory === 'all' ? 'active' : ''}"
              data-category="all"
              style="padding:6px 12px; border-radius:8px; font-size:0.82rem; font-weight:700; cursor:pointer; border:1px solid ${this.selectedCategory === 'all' ? '#f59e0b' : '#334155'}; background:${this.selectedCategory === 'all' ? 'rgba(245,158,11,0.2)' : '#0f172a'}; color:${this.selectedCategory === 'all' ? '#fbbf24' : '#94a3b8'}; transition:all 0.15s ease;"
            >
              🌟 Barchasi (${this.videos.length})
            </button>
            <button
              type="button"
              class="video-category-tab ${this.selectedCategory === 'movies' ? 'active' : ''}"
              data-category="movies"
              style="padding:6px 12px; border-radius:8px; font-size:0.82rem; font-weight:700; cursor:pointer; border:1px solid ${this.selectedCategory === 'movies' ? '#ef4444' : '#334155'}; background:${this.selectedCategory === 'movies' ? 'rgba(239,68,68,0.2)' : '#0f172a'}; color:${this.selectedCategory === 'movies' ? '#f87171' : '#94a3b8'}; transition:all 0.15s ease;"
            >
              🎬 To‘liq Filmlar (${this.videos.filter(v => v.category === 'movies').length})
            </button>
            <button
              type="button"
              class="video-category-tab ${this.selectedCategory === 'shots' ? 'active' : ''}"
              data-category="shots"
              style="padding:6px 12px; border-radius:8px; font-size:0.82rem; font-weight:700; cursor:pointer; border:1px solid ${this.selectedCategory === 'shots' ? '#3b82f6' : '#334155'}; background:${this.selectedCategory === 'shots' ? 'rgba(59,130,246,0.2)' : '#0f172a'}; color:${this.selectedCategory === 'shots' ? '#60a5fa' : '#94a3b8'}; transition:all 0.15s ease;"
            >
              🎞️ Antwerp 60 FPS Kadrlar (${this.videos.filter(v => v.category === 'shots').length})
            </button>
            <button
              type="button"
              class="video-category-tab ${this.selectedCategory === 'samples' ? 'active' : ''}"
              data-category="samples"
              style="padding:6px 12px; border-radius:8px; font-size:0.82rem; font-weight:700; cursor:pointer; border:1px solid ${this.selectedCategory === 'samples' ? '#10b981' : '#334155'}; background:${this.selectedCategory === 'samples' ? 'rgba(16,185,129,0.2)' : '#0f172a'}; color:${this.selectedCategory === 'samples' ? '#34d399' : '#94a3b8'}; transition:all 0.15s ease;"
            >
              🎭 Qahramonlar & Namuna (${this.videos.filter(v => v.category === 'samples').length})
            </button>
          </div>

          <!-- Search filter -->
          <div style="display:flex; align-items:center; gap:6px;">
            <input
              type="text"
              id="video-gallery-search"
              class="input-text"
              placeholder="Videoni nomi yoki qahramon bo‘yicha izlash..."
              value="${this.searchQuery}"
              style="padding:6px 12px; font-size:0.82rem; background:#0f172a; border:1px solid #334155; border-radius:6px; color:#f8fafc; min-width:240px;"
            />
          </div>
        </div>

        <!-- ══════════════════════════════════════════════════════════════════ -->
        <!-- 3. VIDEO CARDS GRID                                               -->
        <!-- ══════════════════════════════════════════════════════════════════ -->
        <div id="video-cards-grid" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(280px, 1fr)); gap:14px; max-height:460px; overflow-y:auto; padding-right:4px;">
          ${filteredVideos.length === 0 ? `
            <div style="grid-column:1/-1; text-align:center; padding:40px; color:#94a3b8; font-size:0.9rem;">
              Izlash bo‘yicha hech qanday video topilmadi.
            </div>
          ` : filteredVideos.map(video => `
            <div
              class="video-card ${video.id === this.currentActiveVideo.id ? 'active' : ''}"
              data-video-id="${video.id}"
              style="background:#0f172a; border:1px solid ${video.id === this.currentActiveVideo.id ? '#f59e0b' : '#1e293b'}; border-radius:10px; overflow:hidden; display:flex; flex-direction:column; cursor:pointer; transition:all 0.2s ease; box-shadow:0 4px 10px rgba(0,0,0,0.3);"
            >
              <!-- Thumbnail / Poster container -->
              <div style="position:relative; width:100%; aspect-ratio:16/9; background:#000; overflow:hidden;">
                <img
                  src="${video.posterUrl}"
                  alt="${video.title}"
                  loading="lazy"
                  style="width:100%; height:100%; object-fit:cover; transition:transform 0.3s ease;"
                  onerror="this.src='/previews/thumbnail.png'"
                />
                
                <!-- Duration Badge -->
                <span style="position:absolute; bottom:6px; right:6px; background:rgba(0,0,0,0.8); color:#f8fafc; font-size:0.7rem; font-weight:700; padding:2px 6px; border-radius:4px; border:1px solid rgba(255,255,255,0.15);">
                  ${video.duration}
                </span>

                <!-- Category Badge -->
                <span style="position:absolute; top:6px; left:6px; background:${video.badgeGradient}; color:#fff; font-size:0.65rem; font-weight:800; padding:2px 7px; border-radius:99px;">
                  ${video.categoryLabel}
                </span>

                <!-- Play Overlay Icon -->
                <div class="video-play-overlay" style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center; background:rgba(0,0,0,0.35); opacity:0.85; transition:opacity 0.2s ease;">
                  <div style="width:40px; height:40px; border-radius:50%; background:rgba(245,158,11,0.9); display:flex; align-items:center; justify-content:center; color:#000; font-size:1.1rem; box-shadow:0 0 15px rgba(245,158,11,0.5);">
                    ▶
                  </div>
                </div>
              </div>

              <!-- Card Content -->
              <div style="padding:10px 12px; display:flex; flex-direction:column; gap:6px; flex:1;">
                <h4 style="margin:0; font-size:0.88rem; font-weight:700; color:#f8fafc; line-height:1.3; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;">
                  ${video.title}
                </h4>
                
                <p style="margin:0; font-size:0.75rem; color:#94a3b8; line-height:1.3; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;">
                  ${video.description}
                </p>

                <!-- Actions row -->
                <div style="display:flex; justify-content:space-between; align-items:center; margin-top:auto; padding-top:6px; border-top:1px solid #1e293b;">
                  <button
                    type="button"
                    class="btn-secondary-sm play-video-card-btn"
                    data-video-id="${video.id}"
                    style="font-size:0.75rem; padding:4px 9px; color:#fbbf24; border-color:rgba(245,158,11,0.5); background:rgba(245,158,11,0.12);"
                  >
                    ▶️ Ko‘rish
                  </button>

                  <div style="display:flex; gap:5px;">
                    ${video.moviePageUrl ? `
                      <a
                        href="${video.moviePageUrl}"
                        target="_blank"
                        class="btn-secondary-sm"
                        style="text-decoration:none; font-size:0.73rem; padding:4px 8px; color:#38bdf8; border-color:#0284c7; background:rgba(2,132,199,0.1);"
                        title="Film sahifasini ochish"
                      >
                        🌐 Film
                      </a>
                    ` : ''}
                    <a
                      href="${video.videoUrl}"
                      download
                      class="btn-secondary-sm"
                      style="text-decoration:none; font-size:0.73rem; padding:4px 8px; color:#34d399; border-color:#059669; background:rgba(5,150,105,0.1);"
                      title="MP4 yuklab olish"
                    >
                      ⬇️ MP4
                    </a>
                  </div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>

      </div>
    `;
  }

  private getFilteredVideos(): CreatedVideo[] {
    return this.videos.filter((video) => {
      // Category match
      if (this.selectedCategory !== 'all' && video.category !== this.selectedCategory) {
        return false;
      }
      // Search match
      if (this.searchQuery.trim()) {
        const query = this.searchQuery.toLowerCase().trim();
        const matchesTitle = video.title.toLowerCase().includes(query);
        const matchesDesc = video.description.toLowerCase().includes(query);
        const matchesTags = video.tags.some((t) => t.toLowerCase().includes(query));
        return matchesTitle || matchesDesc || matchesTags;
      }
      return true;
    });
  }

  public setActiveVideo(videoId: string): void {
    const video = this.videos.find((v) => v.id === videoId);
    if (!video) return;
    this.currentActiveVideo = video;

    const videoEl = this.container.querySelector<HTMLVideoElement>('#main-gallery-video');
    const titleEl = this.container.querySelector<HTMLElement>('#player-video-title');
    const badgeEl = this.container.querySelector<HTMLElement>('#player-category-badge');
    const descEl = this.container.querySelector<HTMLElement>('#player-description');
    const downloadBtn = this.container.querySelector<HTMLAnchorElement>('#player-download-btn');
    const fileSizeEl = this.container.querySelector<HTMLElement>('#player-file-size');
    const pageBtn = this.container.querySelector<HTMLAnchorElement>('#player-open-page-btn');
    const tagsContainer = this.container.querySelector<HTMLElement>('#player-tags');

    if (videoEl) {
      videoEl.src = video.videoUrl;
      videoEl.poster = video.posterUrl;
      videoEl.load();
      videoEl.play().catch(() => {});
    }

    if (titleEl) titleEl.textContent = video.title;
    if (badgeEl) {
      badgeEl.textContent = video.badge;
      badgeEl.style.background = video.badgeGradient;
    }
    if (descEl) descEl.textContent = video.description;
    if (downloadBtn) downloadBtn.href = video.videoUrl;
    if (fileSizeEl) fileSizeEl.textContent = `(${video.fileSize})`;

    if (pageBtn) {
      if (video.moviePageUrl) {
        pageBtn.style.display = 'inline-flex';
        pageBtn.href = video.moviePageUrl;
      } else {
        pageBtn.style.display = 'none';
      }
    }

    if (tagsContainer) {
      tagsContainer.innerHTML = `
        <span style="font-size:0.75rem; color:#94a3b8;">Format:</span>
        <span class="tag-chip" style="font-size:0.7rem; background:#1e293b; color:#93c5fd; padding:2px 7px; border-radius:4px; border:1px solid #334155;">
          ${video.resolution}
        </span>
        <span class="tag-chip" style="font-size:0.7rem; background:#1e293b; color:#a7f3d0; padding:2px 7px; border-radius:4px; border:1px solid #334155;">
          ${video.fps} FPS
        </span>
        ${video.tags.map(t => `
          <span class="tag-chip" style="font-size:0.7rem; background:#1e293b; color:#cbd5e1; padding:2px 7px; border-radius:4px; border:1px solid #334155;">
            #${t}
          </span>
        `).join('')}
      `;
    }

    // Update active highlight in cards
    this.container.querySelectorAll('.video-card').forEach((card) => {
      const isCurrent = card.getAttribute('data-video-id') === videoId;
      (card as HTMLElement).style.borderColor = isCurrent ? '#f59e0b' : '#1e293b';
    });

    // Smooth scroll to top player
    this.container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  private bindEvents(): void {
    // Category tabs
    this.container.querySelectorAll<HTMLButtonElement>('.video-category-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const cat = tab.getAttribute('data-category') as 'all' | 'movies' | 'shots' | 'samples';
        if (cat) {
          this.selectedCategory = cat;
          this.render();
          this.bindEvents();
        }
      });
    });

    // Search input
    const searchInput = this.container.querySelector<HTMLInputElement>('#video-gallery-search');
    searchInput?.addEventListener('input', () => {
      this.searchQuery = searchInput.value;
      this.updateCardsGrid();
    });

    // Card click & card play button click
    this.container.addEventListener('click', (event) => {
      const target = event.target as HTMLElement;
      const playBtn = target.closest<HTMLButtonElement>('.play-video-card-btn');
      const card = target.closest<HTMLElement>('.video-card');

      if (playBtn) {
        const videoId = playBtn.getAttribute('data-video-id');
        if (videoId) this.setActiveVideo(videoId);
        return;
      }

      // If clicked card area (except links)
      if (card && !target.closest('a')) {
        const videoId = card.getAttribute('data-video-id');
        if (videoId) this.setActiveVideo(videoId);
      }
    });
  }

  private updateCardsGrid(): void {
    const grid = this.container.querySelector('#video-cards-grid');
    if (!grid) return;
    const filteredVideos = this.getFilteredVideos();

    if (filteredVideos.length === 0) {
      grid.innerHTML = `
        <div style="grid-column:1/-1; text-align:center; padding:40px; color:#94a3b8; font-size:0.9rem;">
          Izlash bo‘yicha hech qanday video topilmadi.
        </div>
      `;
      return;
    }

    grid.innerHTML = filteredVideos.map(video => `
      <div
        class="video-card ${video.id === this.currentActiveVideo.id ? 'active' : ''}"
        data-video-id="${video.id}"
        style="background:#0f172a; border:1px solid ${video.id === this.currentActiveVideo.id ? '#f59e0b' : '#1e293b'}; border-radius:10px; overflow:hidden; display:flex; flex-direction:column; cursor:pointer; transition:all 0.2s ease; box-shadow:0 4px 10px rgba(0,0,0,0.3);"
      >
        <div style="position:relative; width:100%; aspect-ratio:16/9; background:#000; overflow:hidden;">
          <img
            src="${video.posterUrl}"
            alt="${video.title}"
            loading="lazy"
            style="width:100%; height:100%; object-fit:cover;"
            onerror="this.src='/previews/thumbnail.png'"
          />
          <span style="position:absolute; bottom:6px; right:6px; background:rgba(0,0,0,0.8); color:#f8fafc; font-size:0.7rem; font-weight:700; padding:2px 6px; border-radius:4px; border:1px solid rgba(255,255,255,0.15);">
            ${video.duration}
          </span>
          <span style="position:absolute; top:6px; left:6px; background:${video.badgeGradient}; color:#fff; font-size:0.65rem; font-weight:800; padding:2px 7px; border-radius:99px;">
            ${video.categoryLabel}
          </span>
          <div class="video-play-overlay" style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center; background:rgba(0,0,0,0.35); opacity:0.85;">
            <div style="width:40px; height:40px; border-radius:50%; background:rgba(245,158,11,0.9); display:flex; align-items:center; justify-content:center; color:#000; font-size:1.1rem; box-shadow:0 0 15px rgba(245,158,11,0.5);">
              ▶
            </div>
          </div>
        </div>

        <div style="padding:10px 12px; display:flex; flex-direction:column; gap:6px; flex:1;">
          <h4 style="margin:0; font-size:0.88rem; font-weight:700; color:#f8fafc; line-height:1.3; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;">
            ${video.title}
          </h4>
          <p style="margin:0; font-size:0.75rem; color:#94a3b8; line-height:1.3; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;">
            ${video.description}
          </p>

          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:auto; padding-top:6px; border-top:1px solid #1e293b;">
            <button
              type="button"
              class="btn-secondary-sm play-video-card-btn"
              data-video-id="${video.id}"
              style="font-size:0.75rem; padding:4px 9px; color:#fbbf24; border-color:rgba(245,158,11,0.5); background:rgba(245,158,11,0.12);"
            >
              ▶️ Ko‘rish
            </button>
            <div style="display:flex; gap:5px;">
              ${video.moviePageUrl ? `
                <a
                  href="${video.moviePageUrl}"
                  target="_blank"
                  class="btn-secondary-sm"
                  style="text-decoration:none; font-size:0.73rem; padding:4px 8px; color:#38bdf8; border-color:#0284c7; background:rgba(2,132,199,0.1);"
                  title="Film sahifasini ochish"
                >
                  🌐 Film
                </a>
              ` : ''}
              <a
                href="${video.videoUrl}"
                download
                class="btn-secondary-sm"
                style="text-decoration:none; font-size:0.73rem; padding:4px 8px; color:#34d399; border-color:#059669; background:rgba(5,150,105,0.1);"
                title="MP4 yuklab olish"
              >
                ⬇️ MP4
              </a>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  }
}

