// ============================================================================
// MANUAL EDITOR (STICKMAN MANUAL STUDIO)
// Controls manual scene tweaking, demo scene presets (demo1-demo5),
// character appearance sliders, and JSON input/output.
// ============================================================================

import { StickmanRenderer } from '../core/renderer';
import { CharacterConfig, DetailLevel, ExpressionType, SceneJSON, StyleType } from '../core/types';
import { getDemoScene } from '../scenes';
import { getAllPoseNames } from '../poses/poseRegistry';

export class ManualEditor {
  private manualRenderer: StickmanRenderer;
  private currentManualScene: SceneJSON;
  private activeDemoId = 'demo1';

  // DOM elements
  private demoButtons: Record<string, HTMLElement | null> = {};
  private manualLevelBtns: NodeListOf<HTMLButtonElement>;
  private manualStyleBtns: NodeListOf<HTMLButtonElement>;

  private charTypeSelect: HTMLSelectElement | null = null;
  private poseSelect: HTMLSelectElement | null = null;
  private expressionSelect: HTMLSelectElement | null = null;
  private clothesSelect: HTMLSelectElement | null = null;
  private propSelect: HTMLSelectElement | null = null;
  private bgSelect: HTMLSelectElement | null = null;

  private posXInput: HTMLInputElement | null = null;
  private posYInput: HTMLInputElement | null = null;
  private scaleInput: HTMLInputElement | null = null;
  private rotationInput: HTMLInputElement | null = null;
  private flipXCheckbox: HTMLInputElement | null = null;
  private lineWidthInput: HTMLInputElement | null = null;
  private strokeColorInput: HTMLInputElement | null = null;
  private fillColorInput: HTMLInputElement | null = null;

  private posXVal: HTMLElement | null = null;
  private posYVal: HTMLElement | null = null;
  private scaleVal: HTMLElement | null = null;
  private rotationVal: HTMLElement | null = null;
  private lineWidthVal: HTMLElement | null = null;

  private jsonViewer: HTMLTextAreaElement | null = null;
  private applyJsonBtn: HTMLButtonElement | null = null;
  private randomizeBtn: HTMLButtonElement | null = null;
  private resetBtn: HTMLButtonElement | null = null;

  constructor(manualCanvasEl: HTMLElement) {
    this.manualRenderer = new StickmanRenderer(manualCanvasEl);
    this.currentManualScene = JSON.parse(JSON.stringify(getDemoScene('demo1')));

    this.demoButtons = {
      demo1: document.getElementById('demo1-btn'),
      demo2: document.getElementById('demo2-btn'),
      demo3: document.getElementById('demo3-btn'),
      demo4: document.getElementById('demo4-btn'),
      demo5: document.getElementById('demo5-btn'),
    };

    this.manualLevelBtns = document.querySelectorAll<HTMLButtonElement>('#manual-studio .level-btn');
    this.manualStyleBtns = document.querySelectorAll<HTMLButtonElement>('#manual-studio .style-btn');

    this.bindDomElements();
    this.loadDemo('demo1');
  }

  private getActiveChar(): CharacterConfig | null {
    if (!this.currentManualScene.characters || this.currentManualScene.characters.length === 0) return null;
    return this.currentManualScene.characters[0];
  }

  private bindDomElements(): void {
    this.charTypeSelect = document.getElementById('char-type-select') as HTMLSelectElement | null;
    this.poseSelect = document.getElementById('pose-select') as HTMLSelectElement | null;
    this.expressionSelect = document.getElementById('expression-select') as HTMLSelectElement | null;
    this.clothesSelect = document.getElementById('clothes-select') as HTMLSelectElement | null;
    this.propSelect = document.getElementById('prop-select') as HTMLSelectElement | null;
    this.bgSelect = document.getElementById('bg-select') as HTMLSelectElement | null;

    this.posXInput = document.getElementById('pos-x') as HTMLInputElement | null;
    this.posYInput = document.getElementById('pos-y') as HTMLInputElement | null;
    this.scaleInput = document.getElementById('scale') as HTMLInputElement | null;
    this.rotationInput = document.getElementById('rotation') as HTMLInputElement | null;
    this.flipXCheckbox = document.getElementById('flip-x') as HTMLInputElement | null;
    this.lineWidthInput = document.getElementById('line-width') as HTMLInputElement | null;
    this.strokeColorInput = document.getElementById('stroke-color') as HTMLInputElement | null;
    this.fillColorInput = document.getElementById('fill-color') as HTMLInputElement | null;

    this.posXVal = document.getElementById('pos-x-val');
    this.posYVal = document.getElementById('pos-y-val');
    this.scaleVal = document.getElementById('scale-val');
    this.rotationVal = document.getElementById('rotation-val');
    this.lineWidthVal = document.getElementById('line-width-val');

    this.jsonViewer = document.getElementById('json-viewer') as HTMLTextAreaElement | null;
    this.applyJsonBtn = document.getElementById('apply-json-btn') as HTMLButtonElement | null;
    this.randomizeBtn = document.getElementById('randomize-btn') as HTMLButtonElement | null;
    this.resetBtn = document.getElementById('reset-btn') as HTMLButtonElement | null;

    this.manualRenderer.setOnSelectCallback((char) => {
      if (char) {
        this.syncUIFromManualScene();
      }
    });

    Object.keys(this.demoButtons).forEach((demoId) => {
      if (this.demoButtons[demoId]) {
        this.demoButtons[demoId]!.addEventListener('click', () => this.loadDemo(demoId));
      }
    });

    this.manualLevelBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const lvl = Number(btn.dataset.level) as DetailLevel;
        const char = this.getActiveChar();
        if (char) {
          char.detailLevel = lvl;
          this.syncUIFromManualScene();
          this.updateManualRender();
        }
      });
    });

    this.manualStyleBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const st = btn.dataset.style as StyleType;
        this.currentManualScene.style = st;
        this.syncUIFromManualScene();
        this.updateManualRender();
      });
    });

    this.charTypeSelect?.addEventListener('change', () => {
      const char = this.getActiveChar();
      if (char && this.charTypeSelect) {
        char.type = this.charTypeSelect.value as any;
        this.updateManualRender();
      }
    });

    this.poseSelect?.addEventListener('change', () => {
      const char = this.getActiveChar();
      if (char && this.poseSelect) {
        char.pose = this.poseSelect.value;
        this.updateManualRender();
      }
    });

    this.expressionSelect?.addEventListener('change', () => {
      const char = this.getActiveChar();
      if (char && this.expressionSelect) {
        char.expression = this.expressionSelect.value as ExpressionType;
        this.updateManualRender();
      }
    });

    this.clothesSelect?.addEventListener('change', () => {
      const char = this.getActiveChar();
      if (char && this.clothesSelect) {
        char.clothes = this.clothesSelect.value === 'none' ? undefined : this.clothesSelect.value;
        this.updateManualRender();
      }
    });

    this.propSelect?.addEventListener('change', () => {
      const char = this.getActiveChar();
      if (char && this.propSelect) {
        char.prop = this.propSelect.value === 'none' ? undefined : this.propSelect.value;
        this.updateManualRender();
      }
    });

    this.bgSelect?.addEventListener('change', () => {
      if (this.bgSelect) {
        this.currentManualScene.background = this.bgSelect.value;
        this.updateManualRender();
      }
    });

    this.posXInput?.addEventListener('input', () => {
      const char = this.getActiveChar();
      if (char && this.posXInput) {
        char.x = Number(this.posXInput.value);
        if (this.posXVal) this.posXVal.textContent = this.posXInput.value;
        this.updateManualRender();
      }
    });

    this.posYInput?.addEventListener('input', () => {
      const char = this.getActiveChar();
      if (char && this.posYInput) {
        char.y = Number(this.posYInput.value);
        if (this.posYVal) this.posYVal.textContent = this.posYInput.value;
        this.updateManualRender();
      }
    });

    this.scaleInput?.addEventListener('input', () => {
      const char = this.getActiveChar();
      if (char && this.scaleInput) {
        char.scale = Number(this.scaleInput.value);
        if (this.scaleVal) this.scaleVal.textContent = this.scaleInput.value;
        this.updateManualRender();
      }
    });

    this.rotationInput?.addEventListener('input', () => {
      const char = this.getActiveChar();
      if (char && this.rotationInput) {
        char.rotation = Number(this.rotationInput.value);
        if (this.rotationVal) this.rotationVal.textContent = `${this.rotationInput.value}°`;
        this.updateManualRender();
      }
    });

    this.flipXCheckbox?.addEventListener('change', () => {
      const char = this.getActiveChar();
      if (char && this.flipXCheckbox) {
        char.flipX = this.flipXCheckbox.checked;
        this.updateManualRender();
      }
    });

    this.lineWidthInput?.addEventListener('input', () => {
      const char = this.getActiveChar();
      if (char && this.lineWidthInput) {
        char.lineWidth = Number(this.lineWidthInput.value);
        if (this.lineWidthVal) this.lineWidthVal.textContent = this.lineWidthInput.value;
        this.updateManualRender();
      }
    });

    this.strokeColorInput?.addEventListener('change', () => {
      const char = this.getActiveChar();
      if (char && this.strokeColorInput) {
        char.strokeColor = this.strokeColorInput.value;
        this.updateManualRender();
      }
    });

    this.fillColorInput?.addEventListener('change', () => {
      const char = this.getActiveChar();
      if (char && this.fillColorInput) {
        char.fillColor = this.fillColorInput.value;
        this.updateManualRender();
      }
    });

    this.applyJsonBtn?.addEventListener('click', () => {
      try {
        if (!this.jsonViewer) return;
        const parsed = JSON.parse(this.jsonViewer.value);
        this.currentManualScene = parsed;
        this.syncUIFromManualScene();
        this.updateManualRender();
      } catch (err) {
        alert('JSON kodi noto‘g‘ri.');
      }
    });

    this.randomizeBtn?.addEventListener('click', () => {
      const charTypes: ('basic' | 'king' | 'warrior' | 'scientist')[] = ['basic', 'king', 'warrior', 'scientist'];
      const poses = getAllPoseNames();
      const expressions: ExpressionType[] = [
        'neutral', 'happy', 'laughing', 'sad', 'angry', 'scared', 'surprised', 'confident',
      ];
      const styles: StyleType[] = ['clean', 'ink', 'cartoon', 'pencil'];
      const bgs = ['grassField', 'mountains', 'battlefield', 'laboratory', 'room'];
      const clothesList = ['none', 'shirt', 'boots', 'cape', 'kingRobe', 'armor', 'labCoat'];
      const propList = ['none', 'sword', 'spear', 'shield', 'flask', 'testTube', 'book'];

      this.currentManualScene.style = styles[Math.floor(Math.random() * styles.length)];
      this.currentManualScene.background = bgs[Math.floor(Math.random() * bgs.length)];

      const char = this.getActiveChar();
      if (char) {
        char.type = charTypes[Math.floor(Math.random() * charTypes.length)];
        char.pose = poses[Math.floor(Math.random() * poses.length)];
        char.expression = expressions[Math.floor(Math.random() * expressions.length)];
        char.clothes = clothesList[Math.floor(Math.random() * clothesList.length)];
        if (char.clothes === 'none') char.clothes = undefined;
        char.prop = propList[Math.floor(Math.random() * propList.length)];
        if (char.prop === 'none') char.prop = undefined;
        char.detailLevel = (Math.floor(Math.random() * 5) + 1) as DetailLevel;
      }

      this.syncUIFromManualScene();
      this.updateManualRender();
    });

    this.resetBtn?.addEventListener('click', () => {
      this.loadDemo(this.activeDemoId);
    });
  }

  public loadDemo(demoId: string): void {
    this.activeDemoId = demoId;
    this.currentManualScene = JSON.parse(JSON.stringify(getDemoScene(demoId)));

    Object.keys(this.demoButtons).forEach((key) => {
      if (this.demoButtons[key]) {
        this.demoButtons[key]!.classList.toggle('active', key === demoId);
      }
    });

    this.syncUIFromManualScene();
    this.updateManualRender();
  }

  public syncUIFromManualScene(): void {
    if (this.bgSelect) this.bgSelect.value = this.currentManualScene.background || 'grassField';
    this.manualStyleBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.style === this.currentManualScene.style);
    });

    const char = this.getActiveChar();
    if (char) {
      if (this.charTypeSelect) this.charTypeSelect.value = char.type;
      if (this.poseSelect) this.poseSelect.value = char.pose;
      if (this.expressionSelect) this.expressionSelect.value = char.expression;
      if (this.clothesSelect) this.clothesSelect.value = char.clothes || 'none';
      if (this.propSelect) this.propSelect.value = char.prop || 'none';

      this.manualLevelBtns.forEach((btn) => {
        btn.classList.toggle('active', Number(btn.dataset.level) === char.detailLevel);
      });

      if (this.posXInput) this.posXInput.value = String(char.x);
      if (this.posXVal) this.posXVal.textContent = String(char.x);

      if (this.posYInput) this.posYInput.value = String(char.y);
      if (this.posYVal) this.posYVal.textContent = String(char.y);

      if (this.scaleInput) this.scaleInput.value = String(char.scale);
      if (this.scaleVal) this.scaleVal.textContent = String(char.scale);

      if (this.rotationInput) this.rotationInput.value = String(char.rotation);
      if (this.rotationVal) this.rotationVal.textContent = `${char.rotation}°`;

      if (this.flipXCheckbox) this.flipXCheckbox.checked = !!char.flipX;

      if (this.lineWidthInput) this.lineWidthInput.value = String(char.lineWidth || 3);
      if (this.lineWidthVal) this.lineWidthVal.textContent = String(char.lineWidth || 3);

      if (this.strokeColorInput) this.strokeColorInput.value = char.strokeColor || '#000000';
      if (this.fillColorInput) this.fillColorInput.value = char.fillColor || '#ffffff';
    }

    if (this.jsonViewer) this.jsonViewer.value = JSON.stringify(this.currentManualScene, null, 2);
  }

  public updateManualRender(): void {
    this.manualRenderer.render(this.currentManualScene);
    if (this.jsonViewer) this.jsonViewer.value = JSON.stringify(this.currentManualScene, null, 2);
  }

  public getCurrentScene(): SceneJSON {
    return this.currentManualScene;
  }
}
