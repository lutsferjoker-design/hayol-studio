import { SceneV2, SceneObjectV2, DepthLayer } from '../scene/sceneSchema';
import { ASSET_METADATA } from '../assets/metadata';
import { getAllPoseNames } from '../poses/poseRegistry';
import { ASSET_LABELS, CATEGORY_LABELS, DEPTH_LABELS, POSE_LABELS, EXPRESSION_LABELS } from './labels';

export interface InspectorCallbacks {
  onUpdateObject: (obj: SceneObjectV2) => void;
  onSelectObject: (objectId: string | null) => void;
  onDuplicateObject: (objectId: string) => void;
  onDeleteObject: (objectId: string) => void;
  onReorderObject: (objectId: string, action: 'up' | 'down' | 'front' | 'back') => void;
  onHistoryPush: () => void;
}

export class InspectorUI {
  private currentScene: SceneV2 | null = null;
  private selectedObjectId: string | null = null;
  private updatingFromInspector = false;

  constructor(private inspectorContainer: HTMLElement, private layersContainer: HTMLElement, private callbacks: InspectorCallbacks) {}

  public setSceneAndSelection(scene: SceneV2, selectedObjectId: string | null) {
    this.currentScene = scene;
    this.selectedObjectId = selectedObjectId;
    // Keep the active input and its pointer/focus while main.ts redraws the scene.
    if (!this.updatingFromInspector) this.renderInspector();
    this.renderLayers();
  }

  private nameFor(obj: SceneObjectV2): string {
    const originalName = ASSET_METADATA[obj.asset]?.name;
    return obj.missingLabel || (obj.label && obj.label !== originalName ? obj.label : ASSET_LABELS[obj.asset] || obj.label || obj.asset);
  }

  private updateObject(obj: SceneObjectV2) {
    this.updatingFromInspector = true;
    try { this.callbacks.onUpdateObject(obj); }
    finally { this.updatingFromInspector = false; }
  }

  private renderInspector() {
    const obj = this.currentScene?.objects.find((item) => item.id === this.selectedObjectId);
    if (!obj) {
      this.inspectorContainer.innerHTML = '<div class="inspector-empty"><div class="inspector-empty-icon"><svg class="icon"><use href="#i-sliders" /></svg></div><strong>Tahrirlash uchun tanlang</strong><p>Rasmdagi personaj yoki buyumni<br />bosib, xususiyatlarini o‘zgartiring.</p></div>';
      return;
    }
    // Scene labels and IDs are assigned as text, never interpreted as markup.
    this.inspectorContainer.innerHTML = `
      <div class="inspector-panel">
        <div class="inspector-header"><div class="inspector-title"><span class="inspector-name"></span><span class="inspector-id"></span></div><div class="inspector-actions-top"><button class="btn-icon" id="insp-dup-btn" title="Nusxalash (Ctrl+D)" aria-label="Elementni nusxalash"><svg class="icon"><use href="#i-copy" /></svg></button><button class="btn-icon danger" id="insp-del-btn" title="O‘chirish (Delete)" aria-label="Elementni o‘chirish"><svg class="icon"><use href="#i-trash" /></svg></button></div></div>
        <div id="insp-character-controls" class="panel-section" hidden>
          <div class="control-group"><label for="insp-pose">Personaj holati (Poza)</label><select id="insp-pose"></select></div>
          <div class="control-group"><label for="insp-expression">Yuz ifodasi</label><select id="insp-expression"></select></div>
          <button type="button" id="btn-jump-to-rig" style="width: 100%; margin-top: 4px; padding: 8px 10px; background: #6366f1; color: white; border: 1px solid #818cf8; border-radius: 7px; font-size: 11px; font-weight: 600; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 6px;">
            🛠️ Bo‘g‘inlarni sozlash (Rig) ➔
          </button>
        </div>
        <div class="control-group"><label for="insp-pos-x">Gorizontal joylashuv</label><div class="range-container"><input type="range" id="insp-pos-x" min="0"/><span class="val-badge" id="insp-pos-x-val"></span></div></div>
        <div class="control-group"><label for="insp-pos-y">Vertikal joylashuv</label><div class="range-container"><input type="range" id="insp-pos-y" min="0"/><span class="val-badge" id="insp-pos-y-val"></span></div></div>
        <div class="control-group"><label for="insp-scale">O‘lcham</label><div class="range-container"><input type="range" id="insp-scale" min="0.2" max="4" step="0.1"/><span class="val-badge" id="insp-scale-val"></span></div></div>
        <div class="control-group"><label for="insp-rotation">Burilish</label><div class="range-container"><input type="range" id="insp-rotation" min="-180" max="180" step="5"/><span class="val-badge" id="insp-rotation-val"></span></div></div>
        <div class="control-row"><label class="checkbox-label"><input type="checkbox" id="insp-flip-x"/> Akslantirish</label><label class="checkbox-label"><input type="checkbox" id="insp-visible"/> Ko‘rinish</label></div>
        <div class="control-group"><label for="insp-depth">Joylashuv qatlami</label><select id="insp-depth"><option value="sky">Osmon</option><option value="background">Orqa plan</option><option value="midground">O‘rta plan</option><option value="foreground">Old plan</option></select></div>
      </div>`;
    this.inspectorContainer.querySelector('.inspector-name')!.textContent = this.nameFor(obj);
    this.inspectorContainer.querySelector('.inspector-id')!.textContent = CATEGORY_LABELS[obj.assetType] || obj.assetType;

    const ranges = [
      { id: 'pos-x', key: 'x', max: this.currentScene!.canvas.width, suffix: '' },
      { id: 'pos-y', key: 'y', max: this.currentScene!.canvas.height, suffix: '' },
      { id: 'scale', key: 'scale', max: 4, suffix: '×' },
      { id: 'rotation', key: 'rotation', max: 180, suffix: '°' },
    ] as const;
    ranges.forEach(({ id, key, max, suffix }) => {
      const input = this.inspectorContainer.querySelector(`#insp-${id}`) as HTMLInputElement;
      const value = this.inspectorContainer.querySelector(`#insp-${id}-val`)!;
      input.max = String(max);
      input.value = String(obj[key] || 0);
      value.textContent = `${input.value}${suffix}`;
      input.addEventListener('input', () => { obj[key] = Number(input.value); value.textContent = `${input.value}${suffix}`; this.updateObject(obj); });
      input.addEventListener('change', () => this.callbacks.onHistoryPush());
    });
    const flip = this.inspectorContainer.querySelector('#insp-flip-x') as HTMLInputElement;
    flip.checked = !!obj.flipX;
    flip.addEventListener('change', () => { obj.flipX = flip.checked; this.updateObject(obj); this.callbacks.onHistoryPush(); });
    const visible = this.inspectorContainer.querySelector('#insp-visible') as HTMLInputElement;
    visible.checked = obj.visible !== false;
    visible.addEventListener('change', () => { obj.visible = visible.checked; this.updateObject(obj); this.callbacks.onHistoryPush(); });
    const depth = this.inspectorContainer.querySelector('#insp-depth') as HTMLSelectElement;
    depth.value = obj.depth;
    depth.addEventListener('change', () => { obj.depth = depth.value as DepthLayer; this.updateObject(obj); this.callbacks.onHistoryPush(); });
    if (obj.assetType === 'character') {
      (this.inspectorContainer.querySelector('#insp-character-controls') as HTMLElement).hidden = false;

      let charPoses = [
        { key: 'stand', label: '🛡️ Turish' },
        { key: 'attack', label: '⚔️ Hujum' },
        { key: 'walk', label: '🚶 Qadam tashlash' },
      ];

      if (obj.asset === 'sherlock') {
        charPoses = [
          { key: 'stand', label: '🧍 Klassik turish' },
          { key: 'inspect', label: '🔍 Lupa bilan tekshirish' },
          { key: 'think', label: '💭 Fikrlash va trubka' },
          { key: 'notebook', label: '📓 Qayd daftarchasi' },
          { key: 'explain', label: '💡 Deduksiya & Xulosa' },
          { key: 'walk', label: '🚶 London qadami' },
          { key: 'search', label: '🕵️ Dalil qidirish' },
          { key: 'chase', label: '🏃 Quvish' },
          { key: 'bow', label: '🙇 Janobcha ta’zim' },
        ];
      } else if (obj.asset === 'toxic_zombie' || obj.asset === 'toksik_zombi' || obj.asset === 'mutant_zombie' || obj.asset === 'biohazard_zombie' || obj.asset === 'radioactive_zombie') {
        charPoses = [
          { key: 'stand', label: '☣️ Zaharli turish' },
          { key: 'attack', label: '🩸 Changal hujumi' },
          { key: 'crawl', label: '🧟 Zaharli o‘rmalash' },
          { key: 'roar', label: '🗣️ Radiaktiv nola' },
          { key: 'walk', label: '🚶 Sudralish' },
        ];
      } else if (obj.asset === 'frost_zombie' || obj.asset === 'muz_zombi' || obj.asset === 'muzlagan_zombi' || obj.asset === 'ice_zombie' || obj.asset === 'arctic_zombie') {
        charPoses = [
          { key: 'stand', label: '❄️ Muzlagan turish' },
          { key: 'strike', label: '🗡️ Muz nayza zarbasi' },
          { key: 'claw_swipe', label: '🧊 Muz changali' },
          { key: 'howl', label: '🗣️ Qor bo‘roni nolasi' },
          { key: 'walk', label: '🚶 Qirovli qadam' },
        ];
      } else if (obj.asset === 'schoolboy' || obj.asset === 'maktab_uquvchisi' || obj.asset === 'maktab_oquvchisi' || obj.asset === 'oquvchi_bola' || obj.asset === 'uquvchi_bola' || obj.asset === 'ugol_bola' || obj.asset === 'ogil_bola' || obj.asset === 'student_boy') {
        charPoses = [
          { key: 'stand', label: '👦 Odobli turish' },
          { key: 'raise_hand', label: '🙋 Qo‘l ko‘tarish' },
          { key: 'read', label: '📖 Daftar o‘qish' },
          { key: 'write', label: '✍️ Yozish' },
          { key: 'walk', label: '🎒 Maktabga borish' },
          { key: 'cheer', label: '⭐ A’lo baho!' },
        ];
      } else if (obj.asset === 'schoolgirl' || obj.asset === 'maktab_qizi' || obj.asset === 'oquvchi_qiz' || obj.asset === 'uquvchi_qiz' || obj.asset === 'qizbola_oquvchi' || obj.asset === 'qizbola_uquvchi' || obj.asset === 'qizbola' || obj.asset === 'student_girl') {
        charPoses = [
          { key: 'stand', label: '👧 Nafis turish' },
          { key: 'raise_hand', label: '🙋 Qo‘l ko‘tarish' },
          { key: 'read', label: '📗 Kitob o‘qish' },
          { key: 'wave', label: '👋 Salom berish' },
          { key: 'walk', label: '🎒 Maktabga borish' },
          { key: 'thinking', label: '🤔 Fikr qilish' },
        ];
      } else if (obj.asset === 'zombie' || obj.asset === 'undead') {
        charPoses = [
          { key: 'stand', label: '🧟 Egri turish (Stand)' },
          { key: 'walk', label: '🚶 Sudralib yurish (Walk)' },
          { key: 'attack', label: '🩸 Hujum va changallash (Attack)' },
          { key: 'reach', label: '🤲 Qo‘l cho‘zish (Reach)' },
          { key: 'scared', label: '💥 Orqaga chayqalish (Reeling)' },
          { key: 'roar', label: '🗣️ Dahshatli bo‘kirish (Roar)' },
          { key: 'crawl', label: '🧎 Yerda sudralish (Crawl)' },
          { key: 'fall', label: '💀 Yiqilish / Halokat (Fall)' },
          { key: 'rise', label: '🔄 Qabrdan uyg‘onish (Rise)' },
        ];
      } else if (obj.asset === 'dead_elder' || obj.asset === 'murda_boboy' || obj.asset === 'qari_murda' || obj.asset === 'corpse_grandpa' || obj.asset === 'murda' || obj.asset === 'mayyit') {
        charPoses = [
          { key: 'stand', label: '🧟 Egri qotib turish (Stand)' },
          { key: 'dead', label: '💀 Yerda yotgan murda (Dead)' },
          { key: 'coffin_rest', label: '⚰️ Tobutda yotish (Repose)' },
          { key: 'rise', label: '🔄 Qabrdan uyg‘onish (Rise)' },
          { key: 'walk', label: '🚶 Sudralib yurish (Walk)' },
          { key: 'reach', label: '🤲 Qo‘l cho‘zish (Reach)' },
          { key: 'curse', label: '🗣️ Arvohona nola (Curse)' },
          { key: 'collapse', label: '💥 Jonsiz qulash (Collapse)' },
          { key: 'lean_cane', label: '🪵 Hassaga suyanish (Cane)' },
        ];
      } else if (obj.asset === 'grandpa' || obj.asset === 'qari_boboy' || obj.asset === 'boboy' || obj.asset === 'bobo' || obj.asset === 'oqsoqol' || obj.asset === 'otaxon' || obj.asset === 'chol' || obj.asset === 'qariya') {
        charPoses = [
          { key: 'stand', label: '🤝 Ehtiromli salom (Stand)' },
          { key: 'duo', label: '🤲 Fotiha & Duo qilish' },
          { key: 'walk', label: '🚶 Viqorli qadam' },
          { key: 'tea', label: '☕ Ko‘k choy ichish' },
          { key: 'story', label: '📖 Ertak & Nasihat' },
          { key: 'think', label: '💭 Mulohaza & Soqol silash' },
          { key: 'sit', label: '🪑 Chorpoyada o‘tirish' },
          { key: 'laugh', label: '😄 Xushchaqchaq kulgi' },
          { key: 'wave', label: '👋 Mehrli qo‘l silkitish' },
        ];
      } else if (obj.asset === 'grandma' || obj.asset === 'qari_kampir' || obj.asset === 'kampir' || obj.asset === 'kamper' || obj.asset === 'qari_kamper' || obj.asset === 'buvijon' || obj.asset === 'buvi' || obj.asset === 'momojon' || obj.asset === 'momo' || obj.asset === 'onaxon') {
        charPoses = [
          { key: 'stand', label: '👵 Kutib olish (Stand)' },
          { key: 'duo', label: '🤲 Duo & Fotiha' },
          { key: 'walk', label: '🚶 Mayin qadam' },
          { key: 'cane', label: '🪵 Hassaga suyanish' },
          { key: 'story', label: '📖 Ertak & Nasihat' },
          { key: 'sit', label: '🪑 Ko‘rpachada o‘tirish' },
          { key: 'laugh', label: '😄 Mehrli tabassum' },
          { key: 'hug', label: '🫂 Mehrli quchoqlash' },
          { key: 'tea', label: '☕ Ko‘k choy ichish' },
        ];
      } else if (
        [
          'bob',
          'detective_bob',
          'leonardo',
          'leonardoCourt',
          'leonardo_court',
          'electronicsExpert',
          'electronicsexpert',
          'locksmith',
          'lookout',
          'monster',
          'forestOwner',
          'forestowner',
          'investigation_detective',
          'police_chief',
          'fbi_agent',
          'dna_expert',
          'investigation_police',
          'suspect',
          'suspect_court',
          'judge',
          'roommate_one',
          'roommate_two',
        ].includes(obj.asset)
      ) {
        charPoses = [
          { key: 'stand', label: '🧍 Tik turish / Kuzatuv' },
          { key: 'investigate', label: '🔍 Lupa / Tekshirish' },
          { key: 'point', label: '👉 Ayblash / Ko‘rsatish' },
          { key: 'talk', label: '🗣️ Tergov so‘rovi (Nutq)' },
          { key: 'walk', label: '🚶 Qidiruv qadami' },
          { key: 'sit', label: '🪑 Stulda o‘tirish' },
          { key: 'scared', label: '😨 Xavotir / Qo‘rquv' },
        ];
      } else if (
        [
          'student_guy',
          'talaba_yigit',
          'student_girl',
          'student_girl_2',
          'student_girl_3',
          'roommates',
        ].includes(obj.asset)
      ) {
        charPoses = [
          { key: 'stand', label: '🧍 Tik turish' },
          { key: 'walk', label: '🚶 Talaba qadami' },
          { key: 'study', label: '📖 Daftar / O‘qish' },
          { key: 'think', label: '🤔 O‘ylanish' },
          { key: 'wave', label: '👋 Salom berish' },
          { key: 'sit', label: '🪑 Partada o‘tirish' },
        ];
      } else if (obj.asset === 'civilian' || obj.asset === 'oddiy_inson' || obj.asset === 'fuqaro') {
        charPoses = [
          { key: 'stand', label: '📱 Xotirjam turish' },
          { key: 'phone_chat', label: '📞 Telefonda gaplashish' },
          { key: 'phone_text', label: '💬 Xabar yozish' },
          { key: 'coffee_sip', label: '☕ Qahva ichish' },
          { key: 'walk', label: '🚶 Sayr qilish' },
          { key: 'wave', label: '👋 Salom berish' },
        ];
      } else if (obj.asset === 'warrior') {
        charPoses = [
          { key: 'stand', label: '🛡️ Turish' },
          { key: 'attack', label: '⚔️ Qilich zarbasi' },
          { key: 'defense', label: '🛡️ Qalqon himoyasi' },
          { key: 'walk', label: '🚶 Qadam tashlash' },
          { key: 'run', label: '🏃 Yugurish' },
          { key: 'jump', label: '🦘 Sakrash' },
          { key: 'wave', label: '👋 Salom berish' },
          { key: 'victory', label: '🏆 G‘alaba' },
          { key: 'bow', label: '🙇 Ta’zim' },
        ];
      }

      const poseLabels: Record<string, string> = {};
      const poseValues: string[] = [];
      charPoses.forEach((p) => {
        poseValues.push(p.key);
        poseLabels[p.key] = p.label;
      });

      this.fillSelect('insp-pose', poseValues, poseLabels, obj.pose || 'stand', (value) => {
        obj.pose = value;
        delete (obj as any).rigPose; // reset custom pose to preset
        this.updateObject(obj);
        this.callbacks.onHistoryPush();
      });

      this.fillSelect('insp-expression', Object.keys(EXPRESSION_LABELS), EXPRESSION_LABELS, obj.expression || 'neutral', (value) => {
        obj.expression = value;
        this.updateObject(obj);
        this.callbacks.onHistoryPush();
      });

      this.inspectorContainer.querySelector('#btn-jump-to-rig')?.addEventListener('click', () => {
        document.getElementById('rig-tab')?.click();
      });
    }
    this.inspectorContainer.querySelector('#insp-dup-btn')!.addEventListener('click', () => this.callbacks.onDuplicateObject(obj.id));
    this.inspectorContainer.querySelector('#insp-del-btn')!.addEventListener('click', () => this.callbacks.onDeleteObject(obj.id));
  }

  private fillSelect(id: string, values: string[], labels: Record<string, string>, selected: string, onChange: (value: string) => void) {
    const select = this.inspectorContainer.querySelector(`#${id}`) as HTMLSelectElement;
    [...new Set([...values, selected])].forEach((value) => { const option = new Option(labels[value] || value, value); select.add(option); });
    select.value = selected;
    select.addEventListener('change', () => onChange(select.value));
  }

  private renderLayers() {
    this.layersContainer.replaceChildren();
    const objects = this.currentScene?.objects || [];
    if (!objects.length) { this.layersContainer.innerHTML = '<div class="layer-empty">Sahna elementlari shu yerda ko‘rinadi.</div>'; return; }
    (['foreground', 'midground', 'background', 'sky'] as const).forEach((layer) => {
      const items = objects.filter((obj) => obj.depth === layer).sort((a, b) => (b.order || 0) - (a.order || 0));
      if (!items.length) return;
      const group = document.createElement('div');
      group.className = 'layer-group';
      const header = document.createElement('div');
      header.className = 'layer-header';
      header.innerHTML = '<span class="layer-name"></span><span class="layer-count"></span>';
      header.querySelector('.layer-name')!.textContent = DEPTH_LABELS[layer];
      header.querySelector('.layer-count')!.textContent = String(items.length);
      group.append(header);
      const list = document.createElement('div');
      list.className = 'layer-items';
      items.forEach((obj) => {
        const row = document.createElement('div');
        const visible = obj.visible !== false;
        row.className = `layer-item-row${obj.id === this.selectedObjectId ? ' selected' : ''}${visible ? '' : ' hidden-item'}`;
        row.tabIndex = 0;
        row.setAttribute('role', 'button');
        row.setAttribute('aria-label', `${this.nameFor(obj)}ni tanlash`);
        row.innerHTML = '<button class="layer-vis-btn" title="Ko‘rinishni o‘zgartirish" aria-label="Ko‘rinishni o‘zgartirish"><svg class="icon"><use href="#i-eye" /></svg></button><span class="layer-item-title"></span><div class="layer-reorder-btns"><button class="layer-order-btn" data-act="up" title="Oldinga o‘tkazish" aria-label="Oldinga o‘tkazish">▲</button><button class="layer-order-btn" data-act="down" title="Orqaga o‘tkazish" aria-label="Orqaga o‘tkazish">▼</button></div>';
        row.querySelector('.layer-item-title')!.textContent = `${obj.isMissing ? '? ' : ''}${this.nameFor(obj)}`;
        const eye = row.querySelector('.layer-vis-btn') as HTMLButtonElement;
        eye.setAttribute('aria-pressed', String(visible));
        eye.addEventListener('click', (event) => { event.stopPropagation(); obj.visible = !visible; this.callbacks.onUpdateObject(obj); this.callbacks.onHistoryPush(); });
        row.querySelectorAll<HTMLButtonElement>('.layer-order-btn').forEach((button) => button.addEventListener('click', (event) => { event.stopPropagation(); this.callbacks.onReorderObject(obj.id, button.dataset.act as 'up' | 'down'); }));
        row.addEventListener('click', () => this.callbacks.onSelectObject(obj.id));
        row.addEventListener('keydown', (event) => { if (event.target === row && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); this.callbacks.onSelectObject(obj.id); } });
        list.append(row);
      });
      group.append(list);
      this.layersContainer.append(group);
    });
  }
}
