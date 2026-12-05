import { AssetRegistry, AssetRegistryEntry } from '../assets/registry';
import { SceneObjectV2 } from '../scene/sceneSchema';
import { SYNONYM_DICTIONARY } from '../prompt/dictionary';
import { getCharacterRenderer } from '../characters/characterRegistry';
import { getProp } from '../props/propRegistry';
import { getBackground, getRandomBackgroundId } from '../backgrounds/backgroundRegistry';
import { HAYOL_BARCHA_SCENE_LIST } from '../backgrounds/sahnalar';
import { SVG } from '@svgdotjs/svg.js';
import { ASSET_LABELS, CATEGORY_LABELS } from './labels';
import { ALL_CHARACTERS, CHAR_MAIN_CATEGORIES, CharacterCatalogItem } from './characterCatalog';
import { ALL_ANIMALS, ANIMAL_CATEGORIES, AnimalCatalogItem } from './animalCatalog';

export interface AssetLibraryCallbacks {
  onAddObject: (obj: SceneObjectV2) => void;
  onChangeBackground: (bgAsset: string) => void;
  onSelectObject: (objectId: string) => void;
}

export type MainCategory = 'characters' | 'props' | 'animals' | 'backgrounds';

export const CHARACTER_LIB_CONFIGS: Record<string, { label: string; scale?: number; y?: number; pose?: string; expression?: string }> = {
  sherlock: { label: 'Sherlok Xolms', pose: 'inspecting', expression: 'focus' },
  warrior: { label: 'Ritsar (Jangchi)', pose: 'stand', expression: 'confident' },
  king: { label: 'Qirol (Shoh)', scale: 1.15, y: 460, pose: 'stand', expression: 'confident' },
  zombie: { label: 'Vahimali Zombi', pose: 'stand', expression: 'angry' },
  pirate: { label: 'Qaroqchi (Kapitan)', pose: 'stand', expression: 'confident' },
  scientist: { label: 'Olim (Tadqiqotchi)', pose: 'stand', expression: 'neutral' },
  chef: { label: 'Bosh Oshpaz', pose: 'stand', expression: 'happy' },
  soldier: { label: 'Maxsus Kuchlar Asqari', pose: 'stand', expression: 'confident' },
  taxi_driver: { label: 'Taksi Haydovchisi', pose: 'stand', expression: 'confident' },
  daydi: { label: 'Daydi (Boshpanasiz)', pose: 'stand', expression: 'neutral' },
  noir_detective: { label: 'Maxfiy Detektiv', pose: 'stand', expression: 'confident' },
  police_officer: { label: 'Politsiya Xodimi', pose: 'stand', expression: 'confident' },
  trump: { label: 'Prezident (Trump)', pose: 'stand', expression: 'confident' },
  toxic_zombie: { label: 'Toksik Zombi', pose: 'stand', expression: 'angry' },
  frost_zombie: { label: 'Muz Zombi (Qor Murdasi)', pose: 'stand', expression: 'angry' },
  schoolboy: { label: 'Maktab O‘quvchisi (O‘g‘il)', pose: 'stand', expression: 'happy' },
  schoolgirl: { label: 'Maktab O‘quvchisi (Qiz)', pose: 'stand', expression: 'happy' },
  student_girl: { label: 'Talaba Qiz (Pushti kofta)', pose: 'stand', expression: 'happy' },
  student_girl_2: { label: 'Talaba Qiz 2 (Yashil sviter)', pose: 'stand', expression: 'happy' },
  student_girl_3: { label: 'Talaba Qiz 3 (Ko‘k kurtka)', pose: 'stand', expression: 'happy' },
  student_guy: { label: 'Talaba Yigit (Univ futbolka)', pose: 'stand', expression: 'happy' },
  roommates: { label: 'Ikki Uy Sherigi (Qo‘rqqan talabalar)', pose: 'scared', expression: 'scared' },
  investigation_detective: { label: 'Tergovchi Detektiv (Kostyumli)', pose: 'stand', expression: 'neutral' },
  police_chief: { label: 'Politsiya Boshlig‘i (Chief)', pose: 'stand', expression: 'confident' },
  fbi_agent: { label: 'FBI Agenti (Jiletli)', pose: 'stand', expression: 'confident' },
  dna_expert: { label: 'DNK Mutaxassisi (Oq xalat)', pose: 'stand', expression: 'neutral' },
  suspect: { label: 'Gumondor (Fuqarolik kiyimi)', pose: 'stand', expression: 'neutral' },
  suspect_court: { label: 'Gumondor (Sud/Mahbus kiyimi)', pose: 'stand', expression: 'sad' },
  judge: { label: 'Sudya (Adolat mantiyasi)', pose: 'stand', expression: 'confident' },
  roommate_one: { label: 'Uy Sherigi 1 (Dylan — Yashil xudi)', pose: 'stand', expression: 'scared' },
  roommate_two: { label: 'Uy Sherigi 2 (Bethany — Sviter)', pose: 'stand', expression: 'scared' },
  // ── Antwerp Diamond Heist Cast (Bob's Case Files) ──
  bob: { label: "Bob (Boshlovchi Detektiv)", pose: 'thinkChin', expression: 'neutral' },
  leonardo: { label: "Leonardo (Olmos savdogari)", pose: 'stand', expression: 'confident' },
  leonardoCourt: { label: "Leonardo (Sudlanuvchi)", pose: 'handcuffed', expression: 'sad' },
  electronicsExpert: { label: "The Genius (Elektronik)", pose: 'stand', expression: 'neutral' },
  locksmith: { label: "The King of Keys (Qulf ustasi)", pose: 'stand', expression: 'confident' },
  lookout: { label: "Speedy (Kuzatuvchi)", pose: 'nervous', expression: 'scared' },
  monster: { label: "The Monster (Qora siluet)", scale: 1.15, pose: 'stand', expression: 'neutral' },
  forestOwner: { label: "August Van Camp (Fermer)", pose: 'walkWithStick', expression: 'neutral' },
  civilian: { label: 'Oddiy Inson (Fuqaro)', pose: 'stand', expression: 'happy' },
  street_musician: { label: 'Ko‘cha Musiqachisi (Gitarachi)', pose: 'stand', expression: 'happy' },
  superman: { label: 'Supermen (Po‘lat Odam)', pose: 'stand', expression: 'confident' },
  batman: { label: 'Betmen (Qora Ritsar)', pose: 'stand', expression: 'confident' },
  thor: { label: 'Tor (Momaqaldiroq Xudosi)', pose: 'stand', expression: 'confident' },
  goblin: { label: 'Yovuz Goblin', pose: 'stand', expression: 'angry' },
  vampire: { label: 'Graf Drakula (Vampir)', pose: 'stand', expression: 'scary' },
  skeleton: { label: 'Qadimgi Skelet', pose: 'stand', expression: 'neutral' },
  cyclops: { label: 'Siklop (Bir Ko‘zli Dev)', pose: 'stand', expression: 'angry' },
  centaur: { label: 'Kentavr (Ot-Odam)', pose: 'stand', expression: 'confident' },
  griffin: { label: 'Grifon (Burgut-Arslon)', pose: 'stand', expression: 'confident' },
  wizard: { label: 'Buyuk Sehrgar', pose: 'stand', expression: 'confident' },
  ninja: { label: 'Ninja (Qora Soya)', pose: 'strike', expression: 'confident' },
  astronaut: { label: 'Astronavt (Kosmonavt)', pose: 'zero_g', expression: 'neutral' },
  samurai: { label: 'Samuray (Ronin)', pose: 'iai_slash', expression: 'confident' },
  viking: { label: 'Viking (Shimol Bo‘risi)', pose: 'shield_bash', expression: 'angry' },
  cyborg: { label: 'Kiborg (Robot)', pose: 'target_lock', expression: 'neutral' },
  mummy: { label: 'Mumiya (Qadimgi Fir’avn)', pose: 'curse', expression: 'scary' },
  joker: { label: 'Joker (Arthur Fleck — Illustrated)', pose: 'staircase_dance', expression: 'happy' },
  cowboy: { label: 'Kovboy (G‘arb Qahramoni)', pose: 'quick_draw', expression: 'confident' },
  sea_king: { label: 'Dengiz Qiroli (Poseydon)', pose: 'raise_trident', expression: 'commanding' },
  mountaineer: { label: 'Alpinist (Tog‘ Sayyohi)', pose: 'climb_ice', expression: 'determined' },
  pennywise: { label: 'Pennywise (IT — Raqqos Kloun)', pose: 'balloon', expression: 'scary' },
  dead_elder: { label: 'Murda Qari Boboy', pose: 'stand', expression: 'neutral' },
  grandpa: { label: 'Qari Boboy (Oqsoqol Bobo)', pose: 'stand', expression: 'happy' },
  grandma: { label: 'Qari Kampir (Buvijon / Momojon)', pose: 'stand', expression: 'happy' },
  centaur_guardian: { label: 'Kentavr (O‘rmon Qo‘riqchisi)', scale: 1.0, pose: 'stand', expression: 'confident' },
  orc_warrior: { label: 'Ork (Temir Qalqonli Jangchi)', scale: 1.0, pose: 'stand', expression: 'angry' },
  orc: { label: 'Ork (Jangchi)', scale: 1.0, pose: 'stand', expression: 'angry' },
};

export class AssetLibraryUI {
  private activeCategory: MainCategory = 'characters';
  private searchQuery = '';
  private activeCharCategory = 'all';
  private activeCharSubCategory = 'all';
  private charSearchQuery = '';
  private activeAnimalCategory = 'all';
  private animalSearchQuery = '';

  constructor(private containerEl: HTMLElement, private callbacks: AssetLibraryCallbacks) {}

  public render() {
    this.containerEl.innerHTML = `
      <div class="asset-library-container">
        <!-- 4 TA ASOSIY BO'LIM TUGMALARI (KATEGORIYALAR) -->
        <div class="library-categories-nav" role="tablist" aria-label="Kutubxona bo‘limlari">
          <button type="button" class="lib-cat-tab active" data-cat="characters" role="tab" aria-selected="true" title="Personajlar to'plami">
            <span class="lib-cat-icon">🎭</span>
            <span class="lib-cat-text">Personajlar</span>
          </button>
          <button type="button" class="lib-cat-tab" data-cat="props" role="tab" aria-selected="false" title="Qurol va buyumlar">
            <span class="lib-cat-icon">📦</span>
            <span class="lib-cat-text">Buyumlar</span>
          </button>
          <button type="button" class="lib-cat-tab" data-cat="animals" role="tab" aria-selected="false" title="Hayvonlar va jonzotlar">
            <span class="lib-cat-icon">🐾</span>
            <span class="lib-cat-text">Hayvonlar</span>
          </button>
          <button type="button" class="lib-cat-tab" data-cat="backgrounds" role="tab" aria-selected="false" title="Orqa fon va manzaralar">
            <span class="lib-cat-icon">🌄</span>
            <span class="lib-cat-text">Orqa fon</span>
          </button>
        </div>

        <!-- 1. PERSONAJLAR BO'LIMI (KATEGORIYALANGAN & QIDIRUVLI) -->
        <div class="category-panel" id="panel-characters">
          <div class="panel-section-title">
            <span>🎭 PERSONAJLAR KUTUBXONASI</span>
            <span class="featured-badge" id="characters-count-badge">59 ta</span>
          </div>

          <!-- Kategoriya navigatsiyasi va qidiruv -->
          <div class="char-filter-wrapper">
            <div class="char-search-container">
              <span class="char-search-icon">🔍</span>
              <input type="text" id="character-search-input" class="char-search-input" placeholder="Personaj qidirish (Sherlok, askar, talaba, sudya...)" />
              <button type="button" id="character-search-clear" class="char-search-clear" style="display:none;" title="Tozalash">✕</button>
            </div>

            <!-- Asosiy bo'limlar (Kategoriyalar) -->
            <div class="char-category-pills" id="char-main-categories-pills"></div>

            <!-- Ichki bo'limlar (Subkategoriyalar) -->
            <div class="char-subcat-pills" id="char-subcategories-pills"></div>
          </div>

          <!-- Dinamik personajlar ro'yxati -->
          <div id="characters-catalog-list" class="char-cards-grid"></div>
        </div>

        <!-- 2. BUYUMLAR BO'LIMI -->
        <div class="category-panel" id="panel-props" style="display: none;">
          <div class="panel-section-title">
            <span>📦 BUYUMLAR VA QUROLLAR</span>
            <span class="featured-badge" id="props-count-badge">14 ta</span>
          </div>

          <div class="asset-search-box">
            <span class="search-icon">🔍</span>
            <input type="search" id="prop-search-input" placeholder="Buyum yoki qurol qidirish..." aria-label="Buyum qidirish"/>
          </div>

          <div class="prop-items-grid" id="prop-items-grid"></div>

          <div class="placeholder-slot-card">
            <div class="placeholder-icon">➕</div>
            <div class="placeholder-title">Yangi buyumlar</div>
            <div class="placeholder-desc">Yangi qurollar, sehrli ashyolar va mebellar qo‘shiladi.</div>
          </div>
        </div>

        <!-- 3. HAYVONLAR BO'LIMI -->
        <div class="category-panel" id="panel-animals" style="display: none;">
          <div class="panel-section-title">
            <span>🐾 HAYVONLAR VA JONZOTLAR</span>
            <span class="featured-badge" id="animals-count-badge">15 ta</span>
          </div>

          <!-- Qidiruv Maydoni -->
          <div class="char-search-box">
            <span class="char-search-icon">🔍</span>
            <input
              type="text"
              id="animal-search-input"
              class="char-search-input"
              placeholder="Hayvon nomi, turi yoki xususiyati bo'yicha qidiring..."
              autocomplete="off"
            />
            <button type="button" id="animal-search-clear" class="char-search-clear" style="display:none;" title="Tozalash">✕</button>
          </div>

          <!-- Kategoriya Tugmalari -->
          <div class="char-categories-wrapper" style="margin-bottom: 12px;">
            <div class="char-main-pills-row" id="animal-categories-pills">
              <!-- JS orqali to'ldiriladi: Barchasi, Yirtqichlar, Uy & Ferma, Qushlar, Afsonaviy -->
            </div>
          </div>

          <!-- Hayvonlar Kartalari Ro'yxati -->
          <div id="animals-catalog-list" class="char-catalog-list">
            <!-- Dinamik generatsiya qilinadi -->
          </div>
        </div>

        <!-- 4. ORQA FON BO'LIMI -->
        <div class="category-panel" id="panel-backgrounds" style="display: none;">
          <div class="panel-section-title">
            <span>🌄 ORQA FON VA MANZARALAR</span>
            <span class="featured-badge">Manzara</span>
          </div>

          <!-- Tasodifiy Fon Tanlash Tugmasi -->
          <div style="margin-bottom: 14px;">
            <button type="button" id="btn-random-bg" style="width: 100%; padding: 10px 14px; background: linear-gradient(135deg, #6366f1, #8b5cf6, #ec4899); border: 1px solid rgba(255,255,255,0.25); border-radius: 8px; color: #fff; font-weight: 700; font-size: 0.85rem; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; box-shadow: 0 4px 14px rgba(99, 102, 241, 0.4); transition: transform 0.15s, box-shadow 0.15s;">
              <span style="font-size: 1.1rem;">🎲</span> <span>Tasodifiy Fon Tanlash (Random Background)</span>
            </button>
          </div>

          <div class="backgrounds-grid" id="backgrounds-grid">
            <!-- ── ✨ HAYOL: 22 TA JONLI HARAKATLI SAHNA (YANGI SAHNALAR TO‘PLAMI) ── -->
            <div style="grid-column: 1 / -1; margin: 6px 0; padding: 12px 16px; background: linear-gradient(135deg, rgba(168, 85, 247, 0.18), rgba(59, 130, 246, 0.15)); border-left: 4px solid #a855f7; border-radius: 8px; display: flex; align-items: center; justify-content: space-between;">
              <span style="font-weight: 800; color: #c084fc; font-size: 0.95rem;">✨ HAYOL: 22 TA YANGI JONLI SAHNA</span>
              <span style="font-size: 0.75rem; background: linear-gradient(135deg, #a855f7, #6366f1); color: #fff; padding: 3px 10px; border-radius: 12px; font-weight: 700;">Yangi To‘plam</span>
            </div>

            <!-- 1. Quyoshli shahar bekati -->
            <div class="bg-card" data-bg="city_bus_stop">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #1e3a5f, #408e7b); border: 2px solid #38bdf8;">
                <span>🚏</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Quyoshli Shahar Bekati <span style="font-size: 10px; color: #38bdf8; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Shisha soyabonli bekat, kelib to‘xtaydigan 24-avtobus, tebranadigan daraxtlar</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 2. Yomg'irli tungi bekat -->
            <div class="bg-card" data-bg="rainy_bus_stop">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #0f172a, #1e293b); border: 2px solid #60a5fa;">
                <span>🌧️</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Yomg‘irli Tungi Bekat <span style="font-size: 10px; color: #60a5fa; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Yog‘ayotgan jonli yomg‘ir, ko‘k avtobus va faralar, ko‘lmakdagi halqalar</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 3. Kuzgi qishloq bekati -->
            <div class="bg-card" data-bg="village_bus_stop">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #78350f, #a16207); border: 2px solid #f59e0b;">
                <span>🍂</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Kuzgi Qishloq Bekati <span style="font-size: 10px; color: #f59e0b; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Oltin kuzgi uchuvchi barglar, 17-avtobus va sokin qishloq tepaliklari</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 4. Keksa daraxt tagidagi murda -->
            <div class="bg-card" data-bg="body_under_oak">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #14532d, #365314); border: 2px solid #84cc16;">
                <span>🌳</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Keksa Daraxt Tagidagi Murda <span style="font-size: 10px; color: #84cc16; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Katta daraxt ildizi, yotgan murda, dalil belgilari va shamolda tebranuvchi shoxlar</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 5. Archa tagidagi murda -->
            <div class="bg-card" data-bg="body_under_pine">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #064e3b, #0f172a); border: 2px solid #2dd4bf;">
                <span>🌲</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Archa Tagidagi Murda <span style="font-size: 10px; color: #2dd4bf; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Oy nuri ostidagi archa, suzuvchi tuman, tergov projektori va yotgan murda</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 6. Shaharda zombi hujumi -->
            <div class="bg-card" data-bg="zombie_city">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #450a0a, #1f2937); border: 2px solid #ef4444;">
                <span>🧟</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Shaharda Zombi Hujumi <span style="font-size: 10px; color: #ef4444; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Qochayotgan odamlar, harakatdagi zombilar, yonayotgan mashina va qon izlari</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 7. Ombordagi to'qnashuv -->
            <div class="bg-card" data-bg="zombie_warehouse">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #1c1917, #374151); border: 2px solid #f97316;">
                <span>🏚️</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Ombordagi To‘qnashuv <span style="font-size: 10px; color: #f97316; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Tashlandiq ombor, yonayotgan bochka, miltillovchi signal va zombilar to‘dasi</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 8. Tor ko'chadagi jinoyat -->
            <div class="bg-card" data-bg="crime_alley">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #18181b, #27272a); border: 2px solid #eab308;">
                <span>🚨</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Tor Ko‘chadagi Jinoyat <span style="font-size: 10px; color: #eab308; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Sariq politsiya lentasi, tergovchilar, chaqnoq kameralar va suratga olayotgan olomon</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 9. Hovlidagi jinoyat joyi -->
            <div class="bg-card" data-bg="crime_courtyard">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #1e293b, #334155); border: 2px solid #38bdf8;">
                <span>🏢</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Hovlidagi Jinoyat Joyi <span style="font-size: 10px; color: #38bdf8; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Ko‘p qavatli uy hovlisi, politsiya mashinasi va lenta ortidan kuzatayotgan qo‘shnilar</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 10. O'rmon yo'lidagi hodisa -->
            <div class="bg-card" data-bg="crime_forest_road">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #0f172a, #134e4a); border: 2px solid #14b8a6;">
                <span>🛣️</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">O‘rmon Yo‘lidagi Hodisa <span style="font-size: 10px; color: #14b8a6; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">O‘rmon chetidagi to‘silgan yo‘l, projektor nuri, suzuvchi tuman va guvohlar</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 11. Quyoshli yashil o'rmon -->
            <div class="bg-card" data-bg="sunlit_forest">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #15803d, #4ade80); border: 2px solid #22c55e;">
                <span>🌲</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Quyoshli Yashil O‘rmon <span style="font-size: 10px; color: #22c55e; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Barglar orasidan tushayotgan mayin quyosh nuri, uchuvchi kapalak va shoxlar</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 12. Tumanli tungi o'rmon -->
            <div class="bg-card" data-bg="moonlit_forest">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #0b132b, #1c2541); border: 2px solid #818cf8;">
                <span>🌙</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Tumanli Tungi O‘rmon <span style="font-size: 10px; color: #818cf8; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Oy nuri, baland archalar, daryo ustidagi yog‘och ko‘prik, suzuvchi tuman va qo‘ng‘izlar</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 13. Sahrodagi temiryo'l -->
            <div class="bg-card" data-bg="desert_railway">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #c2410c, #f59e0b); border: 2px solid #fb923c;">
                <span>🚂</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Sahrodagi Temiryo‘l <span style="font-size: 10px; color: #fb923c; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Qum tepaliklari, harakatdagi poyezd, aylanuvchi tegirmon va suzuvchi tutun</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 14. Yomg'irli eski ko'cha -->
            <div class="bg-card" data-bg="rainy_old_street">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #1e293b, #475569); border: 2px solid #94a3b8;">
                <span>🌧️</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Yomg‘irli Eski Ko‘cha <span style="font-size: 10px; color: #94a3b8; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Eski uylar, tinimsiz yog‘ayotgan yomg‘ir, ko‘lmakdagi halqalar va iliq chiroqlar</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 15. Kuzgi ko'l -->
            <div class="bg-card" data-bg="autumn_lake">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #9a3412, #0e7490); border: 2px solid #f97316;">
                <span>🍁</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Kuzgi Ko‘l & Qayiq <span style="font-size: 10px; color: #f97316; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Tog‘lar bag‘ridagi ko‘l to‘lqinlari, kuzgi barglar, tebranuvchi qayiq va tutunli uy</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 16. Kosmik observatoriya -->
            <div class="bg-card" data-bg="space_observatory">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #09090b, #312e81); border: 2px solid #a855f7;">
                <span>🔭</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Kosmik Observatoriya <span style="font-size: 10px; color: #a855f7; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Yulduzli cheksiz osmon, tog‘ observatoriyasi, aylanuvchi antenna va meteorit</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 17. Kunduzgi o'zbek bozori -->
            <div class="bg-card" data-bg="uzbek_bazaar_day">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #0d9488, #f59e0b); border: 2px solid #2dd4bf;">
                <span>🍉</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Kunduzgi O‘zbek Bozori <span style="font-size: 10px; color: #2dd4bf; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Rang-barang rastalar, meva va nonlar, tebranayotgan soyabonlar va gumbazlar</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 18. Kechki o'zbek bozori -->
            <div class="bg-card" data-bg="uzbek_bazaar_evening">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #1e1b4b, #9a3412); border: 2px solid #fbbf24;">
                <span>🏮</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Kechki O‘zbek Bozori <span style="font-size: 10px; color: #fbbf24; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Oqshom osmoni ostidagi sehrli fonarlar, mayin shamol va issiq taom bug‘i</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 19. Bahorgi bog' -->
            <div class="bg-card" data-bg="spring_garden">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #ec4899, #10b981); border: 2px solid #f472b6;">
                <span>🌸</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Bahorgi Bog‘ & Ko‘prik <span style="font-size: 10px; color: #f472b6; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Gullagan daraxtlar orasidagi ko‘prik, oqayotgan daryo va uchuvchi gulbarglar</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 20. Tungi dengiz porti -->
            <div class="bg-card" data-bg="moon_harbor">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #0c4a6e, #075985); border: 2px solid #38bdf8;">
                <span>⛵</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Tungi Dengiz Porti <span style="font-size: 10px; color: #38bdf8; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Oy nuri tushgan dengiz, tebranuvchi yelkanli kema va aylanuvchi mayoq nuri</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 21. Qadimiy kutubxona -->
            <div class="bg-card" data-bg="old_library">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #451a03, #78350f); border: 2px solid #d97706;">
                <span>📚</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Qadimiy Kutubxona <span style="font-size: 10px; color: #d97706; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Kitob javonlari, yomg‘irli deraza, iliq kamin nuri va aylanuvchi devor soati</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 22. Billur g'or -->
            <div class="bg-card" data-bg="crystal_cave">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #3b0764, #0e7490); border: 2px solid #c084fc;">
                <span>💎</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Billur Kristalli G‘or <span style="font-size: 10px; color: #c084fc; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Porloq billur kristallar, yerosti sharsharasi va suzuvchi mayda nur zarralari</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- ── ✨ HAYOL BARCHA: 13 TA TAYYOR DETEKTIV SAHNASI ── -->
            <div style="grid-column: 1 / -1; margin: 6px 0; padding: 12px 16px; background: linear-gradient(135deg, rgba(245, 158, 11, 0.16), rgba(239, 68, 68, 0.12)); border-left: 4px solid #f59e0b; border-radius: 8px; display: flex; align-items: center; justify-content: space-between;">
              <span style="font-weight: 800; color: #fbbf24; font-size: 0.95rem;">🕵️ HAYOL BARCHA: 13 TA TAYYOR SAHNA</span>
              <span style="font-size: 0.75rem; background: linear-gradient(135deg, #d97706, #b45309); color: #fff; padding: 3px 10px; border-radius: 12px; font-weight: 700;">Yangi To‘plam</span>
            </div>
            ${HAYOL_BARCHA_SCENE_LIST.map((scene) => `
              <div class="bg-card" data-bg="${scene.id}">
                <div class="bg-card-preview" style="background: ${scene.gradient}; border: 2px solid ${scene.accent};">
                  <span>${scene.icon}</span>
                </div>
                <div class="bg-card-info">
                  <div class="bg-card-title">${scene.name} <span style="font-size: 10px; color: ${scene.accent}; font-weight: 700;">★ Jonli Sahna</span></div>
                  <div class="bg-card-desc">${scene.description}</div>
                </div>
                <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
              </div>
            `).join('')}
            <!-- ── 💎 Antwerp Olmos O‘g‘irligi: 13 ta Jonli Fon (Bob's Case Files) ── -->
            <div style="grid-column: 1 / -1; margin: 6px 0; padding: 10px 14px; background: rgba(56, 189, 248, 0.12); border-left: 4px solid #38bdf8; border-radius: 6px; display: flex; align-items: center; justify-content: space-between;">
              <span style="font-weight: 800; color: #38bdf8; font-size: 0.9rem;">💎 ANTWERP OLMOS O‘G‘IRLIGI (13 TA JONLI SAHNA)</span>
              <span style="font-size: 0.75rem; background: #0284c7; color: #fff; padding: 2px 8px; border-radius: 12px; font-weight: 700;">10 Min Maxsus</span>
            </div>

            <!-- 1. Bob Detektiv Ofisi -->
            <div class="bg-card" data-bg="detective_office">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #1e1b18, #3b2f2f); border: 2px solid #ca8a04;">
                <span>🕵️‍♂️</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Bob Detektiv Ofisi <span style="font-size: 10px; color: #facc15; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Venetsian jalyuzi, quyosh nurlari, mahogany stol, suzuvchi chang zarralari</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 2. Antverpen Ko'chasi (Diamond Centre) -->
            <div class="bg-card" data-bg="antwerp_street">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #0b1528, #1e293b); border: 2px solid #38bdf8;">
                <span>🏙️</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Antverpen Olmos Tumani <span style="font-size: 10px; color: #38bdf8; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Diamond Centre shisha minorasi, zargarlik do'konlari, shamolda miltillovchi chiroqlar</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 3. Leonardo Ofisi -->
            <div class="bg-card" data-bg="leonardo_office">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #2d1810, #451a03); border: 2px solid #f59e0b;">
                <span>🏢</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Leonardo Ofisi <span style="font-size: 10px; color: #fbbf24; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Olmos savdogari ofisi, hashamatli yog'och mebel, derazadan quyosh nurlari</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 4. Maxfiy Yerosti Yo'lagi -->
            <div class="bg-card" data-bg="vault_corridor">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #0f172a, #1e293b); border: 2px solid #94a3b8;">
                <span>🚶‍♂️</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Yerosti Maxfiy Yo‘lagi <span style="font-size: 10px; color: #94a3b8; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Yerosti 2-qavat yo'lagi, lyuminestsent chiroq miltillashi, harakat sensori LED</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 5. Ulkan Seyf Eshigi -->
            <div class="bg-card" data-bg="vault_door">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #181d28, #334155); border: 2px solid #cbd5e1;">
                <span>🚪</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Ulkan Po‘lat Seyf Eshigi <span style="font-size: 10px; color: #e2e8f0; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Ko'p tonnali aylana seyf eshigi, qulflash boltlari, tepadan tushuvchi projektor</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 6. Seyf Ichkarisi (Tungi o'g'irlik) -->
            <div class="bg-card" data-bg="vault_inside_night">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #030712, #0f172a); border: 2px solid #38bdf8;">
                <span>💎</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Seyf Ichkarisi (Tungi o‘g‘irlik) <span style="font-size: 10px; color: #38bdf8; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">189 ta seyf qutilari, harakatlanuvchi fonar nuri va olmoslar chaqnashi</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 7. Turin To'dasi Boshpanasi -->
            <div class="bg-card" data-bg="gang_hideout">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #1c1917, #292524); border: 2px solid #f97316;">
                <span>🔦</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Turin To‘dasi Boshpanasi <span style="font-size: 10px; color: #fb923c; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Ko'chma xonadon, osilgan tebranuvchi lampochka, kompyuter monitori ko'k nuri</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 8. E19 O'rmon Yo'li (Chiqindi) -->
            <div class="bg-card" data-bg="forest_road">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #14532d, #1c1917); border: 2px solid #4ade80;">
                <span>🌲</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">E19 O‘rmoni (Chiqindi joyi) <span style="font-size: 10px; color: #4ade80; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Kuzgi o'rmon, barglar tebranishi, ertalabki tuman va quyosh nurlari</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 9. Politsiya DNK Laboratoriyasi -->
            <div class="bg-card" data-bg="police_lab">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #022c22, #042f2e); border: 2px solid #14b8a6;">
                <span>🧬</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Politsiya DNK Laboratoriyasi <span style="font-size: 10px; color: #2dd4bf; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Kriminalistik laboratoriya, DNK ketma-ketligi monitori, pulsatsiyalanuvchi skaner</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 10. Dushanba Tongi Seyf (Jinoyat joyi) -->
            <div class="bg-card" data-bg="vault_monday_empty">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #1e293b, #0f172a); border: 2px solid #eab308;">
                <span>⚠️</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Bo‘shatilgan Seyf (Dushanba tongi) <span style="font-size: 10px; color: #fde047; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Buzilgan yashiklar, sochilgan qog'ozlar, tebranuvchi sariq politsiya lentasi</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 11. Belgiya Sud Zali -->
            <div class="bg-card" data-bg="courtroom">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #271406, #451a03); border: 2px solid #f59e0b;">
                <span>⚖️</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Belgiya Sud Zali (Apellyatsiya) <span style="font-size: 10px; color: #fbbf24; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Eman yog'ochidan sud minbari, baland arkali derazalar, ulug'vor quyosh nurlari</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 12. Tungi Trassa (Qochish) -->
            <div class="bg-card" data-bg="night_road">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #020617, #0f172a); border: 2px solid #f97316;">
                <span>🛣️</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Tungi Trassa E19 (Qochish yo‘li) <span style="font-size: 10px; color: #fb923c; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Tungi avtomagistral, sarg'ish chiroqlar shul'asi, uzoqdagi shahar yorug'ligi</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 13. To'q Qora Fon (Vignette) -->
            <div class="bg-card" data-bg="plain_dark">
              <div class="bg-card-preview" style="background: radial-gradient(circle, #1e293b, #0e1726); border: 2px solid #64748b;">
                <span>🔍</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">To‘q Qora Fon (Buyumlar uchun) <span style="font-size: 10px; color: #94a3b8; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Maxsus to'q moviy (#0e1726) fon, yumshoq vinyetka, suzuvchi zarrachalar</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- ── Idaho Hikoyasi: 6 ta Jonli Fon ── -->
            <!-- 1. Moskva Shaharchasi (1-sahna) -->
            <div class="bg-card" data-bg="town">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #0b1120, #1b2946); border: 2px solid #60a5fa;">
                <span>🌃</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Moskva Shaharchasi (1-sahna) <span style="font-size: 10px; color: #60a5fa; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Yulduzlar, harakatlanuvchi bulutlar, derazalar, chiroq, soat, qor va 4 ta sham</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 2. Ijara Uy (2-sahna) -->
            <div class="bg-card" data-bg="house">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #080d1a, #162035); border: 2px solid #38bdf8;">
                <span>🏡</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Ijara Uy (2-sahna) <span style="font-size: 10px; color: #38bdf8; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Oy va bulutlar, shamolda tebranuvchi daraxtlar, tungi tuman, chiroq, politsiya lentasi</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 3. Politsiya Bo'limi (3-sahna) -->
            <div class="bg-card" data-bg="station">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #181d28, #2a2d38); border: 2px solid #f59e0b;">
                <span>🚨</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Politsiya Bo‘limi (3-sahna) <span style="font-size: 10px; color: #f59e0b; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Tergov doskasi kartalari, xarita va mashina, soat, kuzatuv monitori, kofe bug‘i</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 4. DNK Laboratoriyasi (4-sahna) -->
            <div class="bg-card" data-bg="lab">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #061826, #0e3048); border: 2px solid #06b6d4;">
                <span>🧬</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">DNK Laboratoriyasi (4-sahna) <span style="font-size: 10px; color: #06b6d4; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Aylanuvchi 3D DNK spirali, shoxlanuvchi oila daraxti, sentrifuga, kolba pufakchalari</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 5. Ota-ona Uyi (5-sahna) -->
            <div class="bg-card" data-bg="home">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #1e2840, #364868); border: 2px solid #f97316;">
                <span>🏠</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Ota-ona Uyi (5-sahna) <span style="font-size: 10px; color: #f97316; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Qishki tong quyoshi, mo‘ri tutuni, mayin qor, tebranuvchi daraxtlar, politsiya chiroqlari</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 6. Sud Zali (6-sahna) -->
            <div class="bg-card" data-bg="court">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #141722, #262938); border: 2px solid #eab308;">
                <span>⚖️</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Sud Zali (6-sahna) <span style="font-size: 10px; color: #eab308; font-weight: 700;">★ Jonli Sahna</span></div>
                <div class="bg-card-desc">Hilpirovchi bayroqlar, devor shamdonlari nuri, adolat tarozisi, changli yorug‘lik nurlari</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 1. Maktab Sinfxonasi -->
            <div class="bg-card" data-bg="classroom">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #0d9488, #064e3b); border: 2px solid #2dd4bf;">
                <span>🏫</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Maktab Sinfxonasi <span style="font-size: 10px; color: #2dd4bf; font-weight: 700;">★ Harakatli</span></div>
                <div class="bg-card-desc">Quyosh nurlari, aylanuvchi soat, partalar (O‘quvchilar uchun)</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 2. Qahraton Shimoliy Muzlik -->
            <div class="bg-card" data-bg="arcticTundra">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #0c4a6e, #0284c7); border: 2px solid #38bdf8;">
                <span>❄️</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Qahraton Muzlik <span style="font-size: 10px; color: #38bdf8; font-weight: 700;">★ Harakatli</span></div>
                <div class="bg-card-desc">Shimoliy qutb yog‘dusi, yog‘ayotgan qor (Muz zombi uchun)</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 3. Zaharli Kimyoviy Zona -->
            <div class="bg-card" data-bg="toxicZone">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #14532d, #84cc16); border: 2px solid #bef264;">
                <span>☣️</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Zaharli Zona <span style="font-size: 10px; color: #bef264; font-weight: 700;">★ Harakatli</span></div>
                <div class="bg-card-desc">Kislota pufakchalari va neon bug‘lar (Toksik zombi uchun)</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 4. Tumanli London Ko'chasi -->
            <div class="bg-card" data-bg="londonStreet">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #090d16, #334155); border: 2px solid #f59e0b;">
                <span>🕵️</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Tumanli London <span style="font-size: 10px; color: #f59e0b; font-weight: 700;">★ Harakatli</span></div>
                <div class="bg-card-desc">Miltillovchi gaz chirog‘i va Big Ben (Detektiv uchun)</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 5. Qirollik Qasri Zali -->
            <div class="bg-card" data-bg="castleHall">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #881337, #1e293b); border: 2px solid #fbbf24;">
                <span>🏰</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Qasr Saroy Zali <span style="font-size: 10px; color: #fbbf24; font-weight: 700;">★ Harakatli</span></div>
                <div class="bg-card-desc">Olovli mash‘allar, baxmal gilam (Ritsar & Qirol uchun)</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 6. Tungi Politsiya Posti -->
            <div class="bg-card" data-bg="policeCity">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #1e3a8a, #090d16); border: 2px solid #60a5fa;">
                <span>🚓</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Tungi Politsiya Posti <span style="font-size: 10px; color: #60a5fa; font-weight: 700;">★ Harakatli</span></div>
                <div class="bg-card-desc">Miltillovchi sirena chiroqlari (Politsiya uchun)</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 7. Tungi Neon Magistral -->
            <div class="bg-card" data-bg="neonHighway">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #4c1d95, #090514); border: 2px solid #facc15;">
                <span>🚕</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Neon Magistral <span style="font-size: 10px; color: #facc15; font-weight: 700;">★ Harakatli</span></div>
                <div class="bg-card-desc">Tezkor mashina chiroqlari va neon peshlavha (Taksi uchun)</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 8. Restoran Oshxonasi -->
            <div class="bg-card" data-bg="chefKitchen">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #64748b, #cbd5e1); border: 2px solid #ea580c;">
                <span>👨‍🍳</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Restoran Oshxonasi <span style="font-size: 10px; color: #ea580c; font-weight: 700;">★ Harakatli</span></div>
                <div class="bg-card-desc">Qozondan ko‘tariluvchi oq bug‘ (Oshpaz uchun)</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 9. Taktik Harbiy Lager -->
            <div class="bg-card" data-bg="militaryCamp">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #14532d, #1c1917); border: 2px solid #84cc16;">
                <span>🪖</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Harbiy Lager <span style="font-size: 10px; color: #84cc16; font-weight: 700;">★ Harakatli</span></div>
                <div class="bg-card-desc">Aylanuvchi projektor nuri va kordon (Askar uchun)</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 10. Kvant Laboratoriyasi -->
            <div class="bg-card" data-bg="quantumLab">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #0c4a6e, #020617); border: 2px solid #38bdf8;">
                <span>🔬</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Kvant Laboratoriyasi <span style="font-size: 10px; color: #38bdf8; font-weight: 700;">★ Harakatli</span></div>
                <div class="bg-card-desc">Pulsatsiyalovchi plazma shari (Olim uchun)</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 11. Tungi Panaroq Ko'cha -->
            <div class="bg-card" data-bg="streetAlley">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #450a0a, #1c1917); border: 2px solid #f97316;">
                <span>🚶</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Panaroq Ko‘cha <span style="font-size: 10px; color: #f97316; font-weight: 700;">★ Harakatli</span></div>
                <div class="bg-card-desc">Bochkadagi gulxan olovi va uchqunlar (Daydi uchun)</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 12. Prezident Oval Kabineti -->
            <div class="bg-card" data-bg="ovalOffice">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #1e3a8a, #fef3c7); border: 2px solid #fbbf24;">
                <span>🏛️</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Oval Kabinet <span style="font-size: 10px; color: #fbbf24; font-weight: 700;">★ Harakatli</span></div>
                <div class="bg-card-desc">Hilpiragan bayroq, Vashington obeliski (Trump uchun)</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 13. Qaroqchilar Kemasi -->
            <div class="bg-card" data-bg="pirateCove">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #0369a1, #0f172a); border: 2px solid #38bdf8;">
                <span>🏴‍☠️</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Qaroqchilar Kemasi <span style="font-size: 10px; color: #38bdf8; font-weight: 700;">★ Harakatli</span></div>
                <div class="bg-card-desc">To‘lqinlanayotgan dengiz va to‘lin oy (Qaroqchi uchun)</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 14. Quyosh botishi va Tog'lar -->
            <div class="bg-card" data-bg="mountains">
              <div class="bg-card-preview bg-preview-mountains" style="background: linear-gradient(135deg, #0b1021, #4c1d95, #b45309); border: 2px solid #a855f7;">
                <span>🏔️</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Quyosh botishi va Tog‘lar <span style="font-size: 10px; color: #c084fc; font-weight: 700;">★ Harakatli</span></div>
                <div class="bg-card-desc">Uchuvchi meteorit, chaqnoq yulduzlar, hilol oy va ko‘l to‘lqinlari</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 15. Epik Jang Maydoni -->
            <div class="bg-card" data-bg="battlefield">
              <div class="bg-card-preview bg-preview-battlefield" style="background: linear-gradient(135deg, #180404, #991b1b, #f97316); border: 2px solid #ef4444;">
                <span>⚔️</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Epik Jang Maydoni <span style="font-size: 10px; color: #f87171; font-weight: 700;">★ Harakatli</span></div>
                <div class="bg-card-desc">Olovli mash‘allar, ko‘tarilayotgan uchqunlar va chaqmoq nuri</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 16. Yashil O'tloq -->
            <div class="bg-card" data-bg="grassField">
              <div class="bg-card-preview bg-preview-grass" style="background: linear-gradient(135deg, #0284c7, #22c55e); border: 2px solid #4ade80;">
                <span>🌿</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Yashil O‘tloq & Tepalik <span style="font-size: 10px; color: #4ade80; font-weight: 700;">★ Harakatli</span></div>
                <div class="bg-card-desc">Aylanuvchi tegirmon, mayin tebranuvchi gullar va kapalaklar</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 17. Shinam Kaminli Xona -->
            <div class="bg-card" data-bg="room">
              <div class="bg-card-preview bg-preview-room" style="background: linear-gradient(135deg, #451a03, #ea580c); border: 2px solid #f59e0b;">
                <span>🛋️</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Shinam Kaminli Xona <span style="font-size: 10px; color: #fbbf24; font-weight: 700;">★ Harakatli</span></div>
                <div class="bg-card-desc">Raqs tushuvchi kamin olovi, uchqunlar va mayatnikli soat</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 18. Toza Oq Studiya -->
            <div class="bg-card" data-bg="white">
              <div class="bg-card-preview bg-preview-white">
                <span>⚪</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Toza Oq Studiya</div>
                <div class="bg-card-desc">Faqat personaj va xarakterga fokus</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 19. Chuqur Koinot & Planetalar -->
            <div class="bg-card" data-bg="deepSpace">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #020617, #312e81); border: 2px solid #818cf8;">
                <span>🌌</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Chuqur Koinot <span style="font-size: 10px; color: #818cf8; font-weight: 700;">★ Harakatli</span></div>
                <div class="bg-card-desc">Chaqnoq yulduzlar, aylanuvchi planetalar (Kosmonavt & Kiborg uchun)</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 20. Yovvoyi G'arb Kanyoni -->
            <div class="bg-card" data-bg="wildWest">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #7c2d12, #ea580c); border: 2px solid #fdba74;">
                <span>🏜️</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Yovvoyi G‘arb Kanyoni <span style="font-size: 10px; color: #fb923c; font-weight: 700;">★ Harakatli</span></div>
                <div class="bg-card-desc">Qizil qoyalar, kaktuslar va aylanuvchi yantoq (Kovboy uchun)</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 21. Qadimiy Misr Ehromlari -->
            <div class="bg-card" data-bg="pyramidDesert">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #451a03, #d97706); border: 2px solid #fde047;">
                <span>🏺</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Misr Piramidalari <span style="font-size: 10px; color: #fbbf24; font-weight: 700;">★ Harakatli</span></div>
                <div class="bg-card-desc">Buyuk piramida, sfinks va oltin sarob nuri (Mumiya uchun)</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 22. Yapon Pagodasi & Sakura -->
            <div class="bg-card" data-bg="dojoTemple">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #831843, #1e1b4b); border: 2px solid #f472b6;">
                <span>⛩️</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Dojo & Sakura Ibodatxonasi <span style="font-size: 10px; color: #f472b6; font-weight: 700;">★ Harakatli</span></div>
                <div class="bg-card-desc">Torii darvozasi, pagoda va uchayotgan sakura yaproqlari (Ninja & Samuray)</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 23. Atlantida Suvosti Saroyi -->
            <div class="bg-card" data-bg="underwaterPalace">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #0e7490, #155e75); border: 2px solid #22d3ee;">
                <span>🌊</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Atlantida Suvosti Saroyi <span style="font-size: 10px; color: #22d3ee; font-weight: 700;">★ Harakatli</span></div>
                <div class="bg-card-desc">Ko‘tariluvchi pufakchalar va porloq marjonlar (Neptun uchun)</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>

            <!-- 24. Shimoliy Fjord & Viking Kemasi -->
            <div class="bg-card" data-bg="vikingFjord">
              <div class="bg-card-preview" style="background: linear-gradient(135deg, #064e3b, #0f172a); border: 2px solid #34d399;">
                <span>⛵</span>
              </div>
              <div class="bg-card-info">
                <div class="bg-card-title">Viking Fjordi <span style="font-size: 10px; color: #34d399; font-weight: 700;">★ Harakatli</span></div>
                <div class="bg-card-desc">Tumanli qoyalar, tebranuvchi drakkar va to‘lqinlar (Viking uchun)</div>
              </div>
              <button type="button" class="btn-apply-bg"><span>🖼️ Fonni tanlash</span></button>
            </div>
          </div>
        </div>
      </div>`;

    this.bindCategoryNavEvents();
    this.bindCharacterEvents();
    this.bindAnimalEvents();
    this.bindBackgroundEvents();
    this.renderPropsList();
    this.bindPropSearch();
  }

  /** 4 ta kategoriya tugmasi almashishi */
  private bindCategoryNavEvents() {
    const tabs = this.containerEl.querySelectorAll<HTMLButtonElement>('.lib-cat-tab');
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const cat = tab.dataset.cat as MainCategory;
        if (!cat) return;
        this.switchCategory(cat);
      });
    });
  }

  public switchCategory(category: MainCategory) {
    this.activeCategory = category;

    // Tugmalar holatini yangilash
    const tabs = this.containerEl.querySelectorAll<HTMLButtonElement>('.lib-cat-tab');
    tabs.forEach((t) => {
      const match = t.dataset.cat === category;
      t.classList.toggle('active', match);
      t.setAttribute('aria-selected', String(match));
    });

    // Panellarni ochish/yopish
    const panels: Record<MainCategory, string> = {
      characters: 'panel-characters',
      props: 'panel-props',
      animals: 'panel-animals',
      backgrounds: 'panel-backgrounds',
    };

    Object.entries(panels).forEach(([catKey, panelId]) => {
      const el = this.containerEl.querySelector<HTMLElement>(`#${panelId}`);
      if (el) {
        el.style.display = catKey === category ? 'flex' : 'none';
      }
    });
  }

  /** Personajlar hodisalari va kategoriyalar boshqaruvi */
  private bindCharacterEvents() {
    const searchInput = this.containerEl.querySelector<HTMLInputElement>('#character-search-input');
    const searchClear = this.containerEl.querySelector<HTMLButtonElement>('#character-search-clear');

    searchInput?.addEventListener('input', () => {
      this.charSearchQuery = (searchInput.value || '').toLowerCase().trim();
      if (searchClear) searchClear.style.display = this.charSearchQuery ? 'block' : 'none';
      this.renderCharactersList();
    });

    searchClear?.addEventListener('click', () => {
      if (searchInput) {
        searchInput.value = '';
        this.charSearchQuery = '';
        searchClear.style.display = 'none';
        this.renderCharactersList();
        searchInput.focus();
      }
    });

    this.renderCharCategoryPills();
    this.renderCharactersList();
  }

  private renderCharCategoryPills() {
    const mainPillsContainer = this.containerEl.querySelector<HTMLElement>('#char-main-categories-pills');
    if (!mainPillsContainer) return;

    mainPillsContainer.replaceChildren();

    CHAR_MAIN_CATEGORIES.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `char-cat-btn ${this.activeCharCategory === cat.id ? 'active' : ''}`;

      const count = cat.id === 'all'
        ? ALL_CHARACTERS.length
        : ALL_CHARACTERS.filter((c) => c.mainCategory === cat.id).length;

      btn.innerHTML = `<span>${cat.icon}</span><span>${cat.name}</span><span class="char-cat-badge">${count}</span>`;
      btn.addEventListener('click', () => {
        this.activeCharCategory = cat.id;
        this.activeCharSubCategory = 'all';
        this.renderCharCategoryPills();
        this.renderCharactersList();
      });
      mainPillsContainer.appendChild(btn);
    });

    this.renderCharSubCategoryPills();
  }

  private renderCharSubCategoryPills() {
    const subPillsContainer = this.containerEl.querySelector<HTMLElement>('#char-subcategories-pills');
    if (!subPillsContainer) return;

    subPillsContainer.replaceChildren();

    const activeCatConfig = CHAR_MAIN_CATEGORIES.find((c) => c.id === this.activeCharCategory);
    if (!activeCatConfig || activeCatConfig.subCategories.length === 0) {
      subPillsContainer.style.display = 'none';
      return;
    }

    subPillsContainer.style.display = 'flex';

    // "Hammasi" subcategory pill
    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = `char-subcat-btn ${this.activeCharSubCategory === 'all' ? 'active' : ''}`;
    const allCount = ALL_CHARACTERS.filter((c) => c.mainCategory === this.activeCharCategory).length;
    allBtn.innerHTML = `<span>⚡ Hammasi</span> <span style="font-size:9.5px; opacity:0.8;">(${allCount})</span>`;
    allBtn.addEventListener('click', () => {
      this.activeCharSubCategory = 'all';
      this.renderCharSubCategoryPills();
      this.renderCharactersList();
    });
    subPillsContainer.appendChild(allBtn);

    activeCatConfig.subCategories.forEach((sub) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `char-subcat-btn ${this.activeCharSubCategory === sub.id ? 'active' : ''}`;
      const count = ALL_CHARACTERS.filter((c) => c.mainCategory === this.activeCharCategory && c.subCategory === sub.id).length;
      btn.innerHTML = `<span>${sub.icon} ${sub.name}</span> <span style="font-size:9.5px; opacity:0.8;">(${count})</span>`;
      btn.addEventListener('click', () => {
        this.activeCharSubCategory = sub.id;
        this.renderCharSubCategoryPills();
        this.renderCharactersList();
      });
      subPillsContainer.appendChild(btn);
    });
  }

  public renderCharactersList() {
    const listContainer = this.containerEl.querySelector<HTMLElement>('#characters-catalog-list');
    const badge = this.containerEl.querySelector<HTMLElement>('#characters-count-badge');
    if (!listContainer) return;

    listContainer.replaceChildren();

    // Filter characters
    let filtered = ALL_CHARACTERS;

    if (this.activeCharCategory !== 'all') {
      filtered = filtered.filter((c) => c.mainCategory === this.activeCharCategory);
    }

    if (this.activeCharSubCategory !== 'all') {
      filtered = filtered.filter((c) => c.subCategory === this.activeCharSubCategory);
    }

    if (this.charSearchQuery) {
      const q = this.charSearchQuery;
      filtered = filtered.filter((c) =>
        c.name.toLowerCase().includes(q) ||
        c.role.toLowerCase().includes(q) ||
        c.details.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q) ||
        (c.badge && c.badge.toLowerCase().includes(q))
      );
    }

    if (badge) {
      badge.textContent = `${filtered.length} ta`;
    }

    if (filtered.length === 0) {
      const emptyDiv = document.createElement('div');
      emptyDiv.className = 'char-empty-search';
      emptyDiv.innerHTML = `
        <div style="font-size: 2.2rem;">🔍</div>
        <div style="font-weight: 700; color: #cbd5e1; margin-top: 6px;">Hech qanday personaj topilmadi</div>
        <p>Boshqa so‘z yoki bo‘lim tanlab ko‘ring.</p>
      `;
      listContainer.appendChild(emptyDiv);
      return;
    }

    // Group filtered items by mainCategory:subCategory
    const groups = new Map<string, CharacterCatalogItem[]>();
    filtered.forEach((char) => {
      const key = `${char.mainCategory}:${char.subCategory}`;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key)!.push(char);
    });

    const getSubCatMeta = (groupKey: string) => {
      const [mainId, subId] = groupKey.split(':');
      const main = CHAR_MAIN_CATEGORIES.find((m) => m.id === mainId);
      const sub = main?.subCategories.find((s) => s.id === subId);
      return {
        title: sub ? `${sub.icon} ${sub.name}` : (main ? `${main.icon} ${main.name}` : 'Personajlar'),
        count: groups.get(groupKey)?.length || 0,
      };
    };

    groups.forEach((items: CharacterCatalogItem[], groupKey: string) => {
      const groupDiv = document.createElement('div');
      groupDiv.className = 'char-section-group';

      const meta = getSubCatMeta(groupKey);
      const header = document.createElement('div');
      header.className = 'char-section-header';
      header.innerHTML = `
        <div class="char-section-title">${meta.title}</div>
        <span class="char-section-count">${meta.count} ta</span>
      `;
      groupDiv.appendChild(header);

      const cardsGrid = document.createElement('div');
      cardsGrid.className = 'char-cards-grid';

      items.forEach((item: CharacterCatalogItem) => {
        const card = document.createElement('div');
        card.className = 'character-select-card';
        card.id = `card-${item.id}`;
        card.dataset.char = item.id;
        if (item.avatarBorder) {
          card.style.borderColor = item.avatarBorder;
        }

        card.innerHTML = `
          <div class="char-card-header">
            <div class="char-avatar" style="background: ${item.avatarBg}; ${item.avatarBorder ? `border: 2px solid ${item.avatarBorder};` : ''}">
              <span class="avatar-icon">${item.icon}</span>
            </div>
            <div class="char-meta">
              <div class="char-name" style="${item.avatarBorder ? `color: ${item.avatarBorder};` : ''}">
                ${item.name} ${item.badge ? `<span style="font-size:9px; background:rgba(255,255,255,0.12); padding:2px 5px; border-radius:4px; font-weight:700; margin-left:4px;">${item.badge}</span>` : ''}
              </div>
              <div class="char-role" style="${item.roleColor ? `color: ${item.roleColor}; font-weight: 700;` : ''}">
                ${item.role}
              </div>
            </div>
          </div>
          <p class="char-details">${item.details}</p>
          <button type="button" class="btn-add-hero" id="btn-add-${item.id}" style="${item.avatarBorder ? `border-color:${item.avatarBorder};` : ''}">
            <span>➕ Sahnaga qo‘shish</span>
          </button>
        `;

        card.addEventListener('click', () => {
          this.addCharacterByKey(item.id);
        });

        card.querySelector('.btn-add-hero')?.addEventListener('click', (e) => {
          e.stopPropagation();
          this.addCharacterByKey(item.id);
        });

        cardsGrid.appendChild(card);
      });

      groupDiv.appendChild(cardsGrid);
      listContainer.appendChild(groupDiv);
    });
  }

  /** Hayvonlar hodisalari va qidiruv */
  private bindAnimalEvents() {
    const searchInput = this.containerEl.querySelector<HTMLInputElement>('#animal-search-input');
    const searchClear = this.containerEl.querySelector<HTMLButtonElement>('#animal-search-clear');

    searchInput?.addEventListener('input', () => {
      this.animalSearchQuery = (searchInput.value || '').toLowerCase().trim();
      if (searchClear) searchClear.style.display = this.animalSearchQuery ? 'block' : 'none';
      this.renderAnimalsList();
    });

    searchClear?.addEventListener('click', () => {
      if (searchInput) {
        searchInput.value = '';
        this.animalSearchQuery = '';
        searchClear.style.display = 'none';
        this.renderAnimalsList();
        searchInput.focus();
      }
    });

    this.renderAnimalCategoryPills();
    this.renderAnimalsList();
  }

  private renderAnimalCategoryPills() {
    const container = this.containerEl.querySelector<HTMLElement>('#animal-categories-pills');
    if (!container) return;

    container.replaceChildren();

    ANIMAL_CATEGORIES.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `char-cat-btn ${this.activeAnimalCategory === cat.id ? 'active' : ''}`;

      const count = cat.id === 'all'
        ? ALL_ANIMALS.length
        : ALL_ANIMALS.filter((a) => a.category === cat.id).length;

      btn.innerHTML = `<span>${cat.icon}</span><span>${cat.name}</span><span class="char-cat-badge">${count}</span>`;
      btn.addEventListener('click', () => {
        this.activeAnimalCategory = cat.id;
        this.renderAnimalCategoryPills();
        this.renderAnimalsList();
      });
      container.appendChild(btn);
    });
  }

  public renderAnimalsList() {
    const listContainer = this.containerEl.querySelector<HTMLElement>('#animals-catalog-list');
    const badge = this.containerEl.querySelector<HTMLElement>('#animals-count-badge');
    if (!listContainer) return;

    listContainer.replaceChildren();

    let filtered = ALL_ANIMALS;

    if (this.activeAnimalCategory !== 'all') {
      filtered = filtered.filter((a) => a.category === this.activeAnimalCategory);
    }

    if (this.animalSearchQuery) {
      const q = this.animalSearchQuery;
      filtered = filtered.filter((a) =>
        a.name.toLowerCase().includes(q) ||
        a.role.toLowerCase().includes(q) ||
        a.details.toLowerCase().includes(q) ||
        a.id.toLowerCase().includes(q) ||
        (a.badge && a.badge.toLowerCase().includes(q))
      );
    }

    if (badge) {
      badge.textContent = `${filtered.length} ta`;
    }

    if (filtered.length === 0) {
      const emptyDiv = document.createElement('div');
      emptyDiv.className = 'char-empty-search';
      emptyDiv.innerHTML = `
        <div style="font-size: 2.2rem;">🐾</div>
        <div style="font-weight: 700; color: #cbd5e1; margin-top: 6px;">Hech qanday hayvon topilmadi</div>
        <p>Boshqa so‘z yoki toifa tanlab ko‘ring.</p>
      `;
      listContainer.appendChild(emptyDiv);
      return;
    }

    const groups = new Map<string, AnimalCatalogItem[]>();
    filtered.forEach((animal) => {
      if (!groups.has(animal.category)) groups.set(animal.category, []);
      groups.get(animal.category)!.push(animal);
    });

    groups.forEach((items: AnimalCatalogItem[], catKey: string) => {
      const catMeta = ANIMAL_CATEGORIES.find((c) => c.id === catKey);
      const groupDiv = document.createElement('div');
      groupDiv.className = 'char-section-group';

      const header = document.createElement('div');
      header.className = 'char-section-header';
      header.innerHTML = `
        <div class="char-section-title">${catMeta ? `${catMeta.icon} ${catMeta.name}` : '🐾 Hayvonlar'}</div>
        <span class="char-section-count">${items.length} ta</span>
      `;
      groupDiv.appendChild(header);

      const cardsGrid = document.createElement('div');
      cardsGrid.className = 'char-cards-grid';

      items.forEach((item: AnimalCatalogItem) => {
        const card = document.createElement('div');
        card.className = 'character-select-card';
        card.id = `card-${item.id}`;
        card.dataset.animal = item.id;
        if (item.avatarBorder) {
          card.style.borderColor = item.avatarBorder;
        }

        card.innerHTML = `
          <div class="char-card-header">
            <div class="char-avatar" style="background: ${item.avatarBg}; ${item.avatarBorder ? `border: 2px solid ${item.avatarBorder};` : ''}">
              <span class="avatar-icon">${item.icon}</span>
            </div>
            <div class="char-meta">
              <div class="char-name" style="${item.avatarBorder ? `color: ${item.avatarBorder};` : ''}">
                ${item.name} ${item.badge ? `<span style="font-size:9px; background:rgba(255,255,255,0.12); padding:2px 5px; border-radius:4px; font-weight:700; margin-left:4px;">${item.badge}</span>` : ''}
              </div>
              <div class="char-role" style="${item.roleColor ? `color: ${item.roleColor}; font-weight: 700;` : ''}">
                ${item.role}
              </div>
            </div>
          </div>
          <p class="char-details">${item.details}</p>
          <button type="button" class="btn-add-hero" id="btn-add-${item.id}" style="${item.avatarBorder ? `border-color:${item.avatarBorder};` : ''}">
            <span>➕ Sahnaga qo‘shish</span>
          </button>
        `;

        card.addEventListener('click', () => {
          this.addAnimalToScene(item.id, item.name, item.defaultScale);
        });

        card.querySelector('.btn-add-hero')?.addEventListener('click', (e) => {
          e.stopPropagation();
          this.addAnimalToScene(item.id, item.name, item.defaultScale);
        });

        cardsGrid.appendChild(card);
      });

      groupDiv.appendChild(cardsGrid);
      listContainer.appendChild(groupDiv);
    });
  }

  /** Orqa fon hodisalari */
  private bindBackgroundEvents() {
    const bgCards = this.containerEl.querySelectorAll<HTMLElement>('.bg-card');
    const randomBtn = this.containerEl.querySelector<HTMLButtonElement>('#btn-random-bg');

    randomBtn?.addEventListener('click', () => {
      const randomBg = getRandomBackgroundId();
      bgCards.forEach((c) => {
        const isMatch = c.dataset.bg === randomBg;
        c.classList.toggle('active', isMatch);
        const span = c.querySelector('.btn-apply-bg span');
        if (span) span.textContent = isMatch ? '✅ Tanlandi' : '🖼️ Fonni tanlash';
        if (isMatch) {
          c.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });
      this.callbacks.onChangeBackground(randomBg);
    });

    bgCards.forEach((card) => {
      const bgId = card.dataset.bg;
      if (!bgId) return;

      const apply = () => {
        bgCards.forEach((c) => {
          c.classList.remove('active');
          const span = c.querySelector('.btn-apply-bg span');
          if (span) span.textContent = '🖼️ Fonni tanlash';
        });
        card.classList.add('active');
        const activeSpan = card.querySelector('.btn-apply-bg span');
        if (activeSpan) activeSpan.textContent = '✅ Tanlandi';
        this.callbacks.onChangeBackground(bgId);
      };

      card.addEventListener('click', apply);
      card.querySelector('.btn-apply-bg')?.addEventListener('click', (e) => {
        e.stopPropagation();
        apply();
      });
    });
  }

  /** Buyumlar qidiruv hodisasi */
  private bindPropSearch() {
    const input = this.containerEl.querySelector<HTMLInputElement>('#prop-search-input');
    input?.addEventListener('input', () => {
      this.searchQuery = input.value.toLowerCase().trim();
      this.renderPropsList();
    });
  }

  /** Buyumlar ro'yxatini chiqarish */
  private renderPropsList() {
    const grid = this.containerEl.querySelector<HTMLElement>('#prop-items-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const propsData = [
      { id: 'sword', name: 'Qilich (Sword)', icon: '⚔️', desc: 'Po‘lat o‘tkir qilich' },
      { id: 'shield', name: 'Qalqon (Shield)', icon: '🛡️', desc: 'Himoya qalqoni' },
      { id: 'spear', name: 'Nayza (Spear)', icon: '🔱', desc: 'Jangovar nayza' },
      { id: 'bow', name: 'Kamon (Bow)', icon: '🏹', desc: 'O‘q-yoy kamoni' },
      { id: 'crown', name: 'Oltin Toj (Crown)', icon: '👑', desc: 'Shohona oltin toj' },
      { id: 'book', name: 'Sehrli Kitob (Book)', icon: '📖', desc: 'Qadimgi bilim kitobi' },
      { id: 'flask', name: 'Kolba (Flask)', icon: '🧪', desc: 'Kimyoviy eritma' },
      { id: 'testTube', name: 'Probirka', icon: '🧪', desc: 'Tajriba probirkasi' },
      { id: 'table', name: 'Laboratoriya Stoli', icon: '🪵', desc: 'Katta ishchi stol' },
      { id: 'chair', name: 'Stul (Chair)', icon: '🪑', desc: 'Yog‘och o‘rindiq' },
      { id: 'flag', name: 'Bayroq (Flag)', icon: '🚩', desc: 'Qirollik bayrog‘i' },
      { id: 'crate', name: 'Yashik (Crate)', icon: '📦', desc: 'Yog‘och quti' },
      { id: 'largeRock', name: 'Katta Tosh (Rock)', icon: '🪨', desc: 'Tog‘ toshi' },
      { id: 'tree', name: 'Daraxt (Tree)', icon: '🌲', desc: 'Yashil o‘rmon daraxti' },
      { id: 'castle', name: 'Qasr (Castle)', icon: '🏰', desc: 'Qadimgi minora' },
      { id: 'cloud', name: 'Bulut (Cloud)', icon: '☁️', desc: 'Oppoq osmon buluti' },
      { id: 'grass', name: 'O‘t-maysa (Grass)', icon: '🌿', desc: 'Yam-yashil o‘t' },
      // ── Antwerp Olmos O‘g‘irligi Buyumlari ──
      { id: 'halfEatenSandwich', name: 'Yarim Sendvich (Salami)', icon: '🥪', desc: 'DNK qoldirilgan yarim yeyilgan sendvich' },
      { id: 'diamond', name: 'Olmos (Brilliant)', icon: '💎', desc: 'Antverpen qimmatbaho olmosi' },
      { id: 'briefcase', name: 'Diplomat Portfel', icon: '💼', desc: 'Leonardo diplomat sumkasi' },
      { id: 'hairSprayCan', name: 'Soch Spreyi (Hairspray)', icon: '🧴', desc: 'Sensorlarni aldovchi sprey' },
      { id: 'trashBag', name: 'Chiqindi Qopi', icon: '🗑️', desc: 'E19 o‘rmoniga tashlangan qop' },
      { id: 'duffelBag', name: 'Katta Sport Sumkasi', icon: '👜', desc: 'Seyfdan olmoslarni tashish sumkasi' },
      { id: 'emeraldPile', name: 'Zumradlar Uyumi', icon: '🟩', desc: 'Sochilgan qimmatbaho toshlar' },
      { id: 'envelope', name: 'Konvert (Diamond Centre)', icon: '✉️', desc: 'Olmos Markazi yozuvli konvert' },
      { id: 'receipt', name: 'Do‘kon Cheki (Carrefour)', icon: '🧾', desc: 'O‘g‘rilarni fosh qilgan chek' },
      { id: 'blueprint', name: 'Bino Chizmasi (Blueprint)', icon: '📐', desc: 'Seyf va signalizatsiya sxemasi' },
      { id: 'key', name: 'Seyf Kaliti (Master Key)', icon: '🔑', desc: 'Nusxalangan 3 futlik maxsus kalit' },
      { id: 'handcuffs', name: 'Qo‘l Kishanlari', icon: '⛓️', desc: 'Politsiya po‘lat kishani' },
      { id: 'gavel', name: 'Sud Bolg‘asi (Gavel)', icon: '🔨', desc: 'Sudyaning yog‘och bolg‘asi' },
    ];

    const filtered = propsData.filter((p) => {
      if (!this.searchQuery) return true;
      return p.name.toLowerCase().includes(this.searchQuery) ||
             p.desc.toLowerCase().includes(this.searchQuery) ||
             p.id.toLowerCase().includes(this.searchQuery);
    });

    const badge = this.containerEl.querySelector('#props-count-badge');
    if (badge) badge.textContent = `${filtered.length} ta`;

    filtered.forEach((prop) => {
      const card = document.createElement('div');
      card.className = 'prop-card';
      card.innerHTML = `
        <div class="prop-card-icon">${prop.icon}</div>
        <div class="prop-card-info">
          <div class="prop-card-name">${prop.name}</div>
          <div class="prop-card-desc">${prop.desc}</div>
        </div>
        <button type="button" class="btn-add-prop-sm" title="Sahnaga qo‘shish">➕</button>
      `;

      card.addEventListener('click', () => {
        this.addPropToScene(prop.id, prop.name);
      });
      card.querySelector('.btn-add-prop-sm')?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.addPropToScene(prop.id, prop.name);
      });

      grid.appendChild(card);
    });
  }

  public addCharacterByKey(key: string) {
    const item = ALL_CHARACTERS.find((c) => c.id === key) || CHARACTER_LIB_CONFIGS[key];
    const id = `${key}_${Date.now()}`;
    const obj: SceneObjectV2 = {
      id,
      asset: key,
      assetType: 'character',
      x: 640,
      y: item?.y ?? 480,
      scale: item?.scale ?? 1.0,
      rotation: 0,
      depth: 'foreground',
      visible: true,
      label: (item as any)?.name || (item as any)?.label || key,
      pose: item?.pose ?? 'stand',
      expression: item?.expression ?? 'neutral',
    };
    this.callbacks.onAddObject(obj);
    this.callbacks.onSelectObject(id);
  }

  public addSherlockToScene() { this.addCharacterByKey('sherlock'); }
  public addWarriorToScene() { this.addCharacterByKey('warrior'); }
  public addKingToScene() { this.addCharacterByKey('king'); }
  public addZombieToScene() { this.addCharacterByKey('zombie'); }
  public addPirateToScene() { this.addCharacterByKey('pirate'); }
  public addScientistToScene() { this.addCharacterByKey('scientist'); }
  public addChefToScene() { this.addCharacterByKey('chef'); }
  public addSoldierToScene() { this.addCharacterByKey('soldier'); }
  public addTaxiDriverToScene() { this.addCharacterByKey('taxi_driver'); }
  public addDaydiToScene() { this.addCharacterByKey('daydi'); }
  public addNoirDetectiveToScene() { this.addCharacterByKey('noir_detective'); }
  public addPoliceOfficerToScene() { this.addCharacterByKey('police_officer'); }
  public addTrumpToScene() { this.addCharacterByKey('trump'); }
  public addToxicZombieToScene() { this.addCharacterByKey('toxic_zombie'); }
  public addFrostZombieToScene() { this.addCharacterByKey('frost_zombie'); }
  public addSchoolboyToScene() { this.addCharacterByKey('schoolboy'); }
  public addSchoolgirlToScene() { this.addCharacterByKey('schoolgirl'); }
  public addCivilianToScene() { this.addCharacterByKey('civilian'); }
  public addStreetMusicianToScene() { this.addCharacterByKey('street_musician'); }
  public addSupermanToScene() { this.addCharacterByKey('superman'); }
  public addBatmanToScene() { this.addCharacterByKey('batman'); }
  public addThorToScene() { this.addCharacterByKey('thor'); }
  public addGoblinToScene() { this.addCharacterByKey('goblin'); }
  public addVampireToScene() { this.addCharacterByKey('vampire'); }
  public addSkeletonToScene() { this.addCharacterByKey('skeleton'); }
  public addCyclopsToScene() { this.addCharacterByKey('cyclops'); }
  public addCentaurToScene() { this.addCharacterByKey('centaur'); }
  public addGriffinToScene() { this.addCharacterByKey('griffin'); }
  public addWizardToScene() { this.addCharacterByKey('wizard'); }
  public addNinjaToScene() { this.addCharacterByKey('ninja'); }
  public addAstronautToScene() { this.addCharacterByKey('astronaut'); }
  public addSamuraiToScene() { this.addCharacterByKey('samurai'); }
  public addVikingToScene() { this.addCharacterByKey('viking'); }
  public addCyborgToScene() { this.addCharacterByKey('cyborg'); }
  public addMummyToScene() { this.addCharacterByKey('mummy'); }
  public addJokerToScene() { this.addCharacterByKey('joker'); }
  public addCowboyToScene() { this.addCharacterByKey('cowboy'); }
  public addSeaKingToScene() { this.addCharacterByKey('sea_king'); }
  public addMountaineerToScene() { this.addCharacterByKey('mountaineer'); }
  public addPennywiseToScene() { this.addCharacterByKey('pennywise'); }
  public addDeadElderToScene() { this.addCharacterByKey('dead_elder'); }
  public addGrandpaToScene() { this.addCharacterByKey('grandpa'); }
  public addGrandmaToScene() { this.addCharacterByKey('grandma'); }

  public addAnimalToScene(animalId: string, label?: string, customScale?: number) {
    const id = `${animalId}_${Date.now()}`;
    const isCharacter = animalId === 'dragon';
    const isFlying = ['eagle', 'owl', 'dove'].includes(animalId);
    const defaultY = animalId === 'dragon' ? 380 : (isFlying ? 260 : 480);
    const defaultX = 640 + Math.floor((Math.random() - 0.5) * 80);

    const obj: SceneObjectV2 = {
      id,
      asset: animalId,
      assetType: isCharacter ? 'character' : 'prop',
      x: defaultX,
      y: defaultY,
      scale: customScale || 1.0,
      rotation: 0,
      depth: 'midground',
      visible: true,
      label: label || animalId,
      ...(isCharacter ? { pose: 'stand', expression: 'angry' } : {}),
    };

    this.callbacks.onAddObject(obj);
    this.callbacks.onSelectObject(id);
  }

  public addDragonToScene() {
    this.addAnimalToScene('dragon', 'Ajdarho', 1.15);
  }

  public addHorseToScene() {
    this.addAnimalToScene('horse', 'Jangovar Ot', 1.0);
  }

  public addPropToScene(propId: string, label: string) {
    const id = `${propId}_${Date.now()}`;
    let depth: SceneObjectV2['depth'] = 'foreground';
    let defaultScale = 1.0;

    if (['tree', 'castle'].includes(propId)) {
      depth = 'midground';
    } else if (['cloud', 'mountain'].includes(propId)) {
      depth = 'background';
    }

    if (propId === 'castle') defaultScale = 0.8;
    if (propId === 'tree') defaultScale = 0.7;

    const obj: SceneObjectV2 = {
      id,
      asset: propId,
      assetType: 'prop',
      x: 640,
      y: 480,
      scale: defaultScale,
      rotation: 0,
      depth,
      visible: true,
      label,
    };
    this.callbacks.onAddObject(obj);
    this.callbacks.onSelectObject(id);
  }

  public refresh() {
    this.renderCharactersList();
    this.renderAnimalsList();
    this.renderPropsList();
  }
}
