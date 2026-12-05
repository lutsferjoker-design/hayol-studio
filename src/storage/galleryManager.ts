// ============================================================================
// GALLERY MANAGER (SAVED SCENE & IMAGE STORAGE)
// Handles saving scenes, loading saved gallery dialog, editing, and deleting.
// ============================================================================

import {
  SavedImage,
  listSavedImages,
  saveImageToGallery,
  deleteSavedImage,
} from './imageGallery';
import { sanitizeGeneratedSvg, sanitizeGeneratedSvgForViewBox } from '../ai/svgSanitizer';
import { getCanvasPresetForSize, CanvasPreset } from '../core/canvasPresets';
import { AISceneClient } from '../ai/openAISceneClient';
import { AISettingsUI } from '../ui/aiSettingsUI';

export interface GalleryManagerOptions {
  aiSettingsUI: AISettingsUI | null;
  getStatusText?: () => HTMLElement | null;
  onEditSavedImage: (savedData: {
    sourceSvg: string;
    cleanedSvg: string;
    prompt: string;
    preset?: CanvasPreset;
  }) => void;
  getCurrentSvg: () => string;
  getActivePrompt: () => string;
  getActiveMode: () => 'prompt' | 'manual';
  getGenerationMode: () => 'catalog' | 'ai-draw';
}

export class GalleryManager {
  private galleryDialog = document.getElementById('image-gallery-dialog') as HTMLDialogElement;
  private galleryGrid = document.getElementById('gallery-grid') as HTMLElement;
  private galleryStatus = document.getElementById('gallery-status') as HTMLElement;
  private galleryCountBadge = document.getElementById('gallery-count-badge');
  private galleryObjectUrls: string[] = [];

  private aiSettingsUI: AISettingsUI | null = null;
  private onEditSavedImage: GalleryManagerOptions['onEditSavedImage'];
  private getCurrentSvg: () => string;
  private getActivePrompt: () => string;
  private getActiveMode: () => 'prompt' | 'manual';
  private getGenerationMode: () => 'catalog' | 'ai-draw';

  constructor(options: GalleryManagerOptions) {
    this.aiSettingsUI = options.aiSettingsUI;
    this.onEditSavedImage = options.onEditSavedImage;
    this.getCurrentSvg = options.getCurrentSvg;
    this.getActivePrompt = options.getActivePrompt;
    this.getActiveMode = options.getActiveMode;
    this.getGenerationMode = options.getGenerationMode;

    this.bindEvents();
    void this.refreshGalleryCount();
  }

  public setAISettingsUI(ui: AISettingsUI | null): void {
    this.aiSettingsUI = ui;
  }

  private bindEvents(): void {
    document.getElementById('open-image-gallery-btn')?.addEventListener('click', () => {
      void this.renderImageGallery();
    });

    document.getElementById('save-current-image-btn')?.addEventListener('click', () => {
      void this.saveCurrentImageToGallery();
    });

    this.galleryDialog?.addEventListener('close', () => {
      this.galleryObjectUrls.splice(0).forEach((url) => URL.revokeObjectURL(url));
    });

    this.galleryGrid?.addEventListener('click', async (event) => {
      const target = (event.target as HTMLElement).closest<HTMLButtonElement>('[data-gallery-action]');
      if (!target) return;
      const imageId = target.dataset.imageId;
      if (!imageId) return;
      try {
        const image = (await listSavedImages()).find((item) => item.id === imageId);
        if (!image) throw new Error('Tanlangan rasm galereyada topilmadi.');

        if (target.dataset.galleryAction === 'delete') {
          if (!window.confirm(`“${image.title}” rasmini galereyadan o‘chirasizmi?`)) return;
          await deleteSavedImage(imageId);
          await this.renderImageGallery();
          return;
        }

        if (target.dataset.galleryAction === 'edit') {
          const sourceSvg = sanitizeGeneratedSvgForViewBox(image.svg);
          const savedSvgDocument = new DOMParser().parseFromString(image.svg, 'image/svg+xml');
          const savedWidth = Number(savedSvgDocument.documentElement.getAttribute('width')) || 1280;
          const savedHeight = Number(savedSvgDocument.documentElement.getAttribute('height')) || 720;
          const matchingPreset = getCanvasPresetForSize(savedWidth, savedHeight);
          const width = matchingPreset?.width || savedWidth;
          const height = matchingPreset?.height || savedHeight;
          const cleanedSvg = sanitizeGeneratedSvg(sourceSvg, width, height);

          this.galleryDialog.close();
          this.onEditSavedImage({
            sourceSvg,
            cleanedSvg,
            prompt: image.prompt,
            preset: matchingPreset,
          });
        }
      } catch (error) {
        if (this.galleryStatus) {
          this.galleryStatus.textContent = `Amal bajarilmadi: ${error instanceof Error ? error.message : String(error)}`;
        }
      }
    });
  }

  public async refreshGalleryCount(): Promise<void> {
    try {
      const images = await listSavedImages();
      if (this.galleryCountBadge) {
        this.galleryCountBadge.textContent = String(images.length);
        this.galleryCountBadge.style.display = images.length > 0 ? 'inline-flex' : 'none';
      }
    } catch {
      if (this.galleryCountBadge) this.galleryCountBadge.style.display = 'none';
    }
  }

  public async renderImageGallery(): Promise<void> {
    if (!this.galleryDialog || !this.galleryGrid || !this.galleryStatus) return;
    this.galleryDialog.showModal();
    this.galleryObjectUrls.splice(0).forEach((url) => URL.revokeObjectURL(url));
    this.galleryGrid.innerHTML = '';
    this.galleryStatus.textContent = 'Yuklanmoqda...';

    try {
      const images = await listSavedImages();
      await this.refreshGalleryCount();
      if (images.length === 0) {
        this.galleryStatus.textContent = 'Hozircha saqlangan rasmlar yo‘q. Yangi rasm yarating va “Galereyaga saqlash” tugmasini bosing.';
        return;
      }
      this.galleryStatus.textContent = `${images.length} ta saqlangan rasm topildi.`;

      for (const image of images) {
        const card = document.createElement('article');
        card.className = 'gallery-card';
        const preview = document.createElement('img');
        preview.className = 'gallery-card-preview';
        preview.alt = image.title;
        const blob = new Blob([image.svg], { type: 'image/svg+xml;charset=utf-8' });
        const objectUrl = URL.createObjectURL(blob);
        this.galleryObjectUrls.push(objectUrl);
        preview.src = objectUrl;

        const body = document.createElement('div');
        body.className = 'gallery-card-body';
        const title = document.createElement('h3');
        title.className = 'gallery-card-title';
        title.textContent = image.title;
        const meta = document.createElement('p');
        meta.className = 'gallery-card-meta';
        const date = new Date(image.createdAt);
        meta.textContent = `${date.toLocaleString('uz-UZ')} · ${image.model || 'Qo‘lda yaratilgan'}`;
        const actions = document.createElement('div');
        actions.className = 'gallery-card-actions';

        const edit = document.createElement('button');
        edit.type = 'button';
        edit.className = 'btn-secondary-sm';
        edit.dataset.galleryAction = 'edit';
        edit.dataset.imageId = image.id;
        edit.textContent = 'Tahrirlash';

        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'btn-secondary-sm danger';
        remove.dataset.galleryAction = 'delete';
        remove.dataset.imageId = image.id;
        remove.textContent = 'O‘chirish';

        actions.append(edit, remove);
        body.append(title, meta, actions);
        card.append(preview, body);
        this.galleryGrid.append(card);
      }
    } catch (error) {
      console.error('Saqlangan rasmlarni yuklab bo‘lmadi.', error);
      this.galleryStatus.textContent = `Galereyani yuklab bo‘lmadi: ${error instanceof Error ? error.message : String(error)}`;
    }
  }

  public async saveImage(prompt: string, svg: string, source: SavedImage['source'], model: string): Promise<void> {
    const title = prompt.trim().replace(/\s+/g, ' ').slice(0, 90) || 'Nomsiz rasm';
    await saveImageToGallery({ title, prompt, svg, source, model });
    await this.refreshGalleryCount();
    if (this.galleryDialog?.open) await this.renderImageGallery();
  }

  public async saveGeneratedImage(prompt: string, svg: string, source: SavedImage['source'], model: string): Promise<boolean> {
    try {
      await this.saveImage(prompt, svg, source, model);
      return true;
    } catch (error) {
      console.error('Yaratilgan rasmni galereyaga saqlab bo‘lmadi.', error);
      this.aiSettingsUI?.setStatus(`Rasm yaratildi, lekin galereyaga saqlanmadi: ${error instanceof Error ? error.message : String(error)}`, 'error');
      return false;
    }
  }

  public async saveCurrentImageToGallery(): Promise<void> {
    const svg = this.getCurrentSvg();
    if (!/<svg\b/i.test(svg) || !/<(?:path|rect|circle|ellipse|polygon|polyline|line|text)\b/i.test(svg)) {
      this.aiSettingsUI?.setStatus('Avval rasm yarating, keyin galereyaga saqlang.', 'warning');
      return;
    }
    const prompt = this.getActiveMode() === 'manual' ? 'Qo‘lda tahrirlangan sahna' : this.getActivePrompt();
    const source: SavedImage['source'] = this.getActiveMode() === 'manual' ? 'manual' : this.getGenerationMode();
    const model = source === 'ai-draw' ? AISceneClient.getSettings().selectedModel : source === 'catalog' ? 'Katalog' : 'Qo‘lda';
    try {
      await this.saveImage(prompt, svg, source, model);
      this.aiSettingsUI?.setStatus('Joriy rasm galereyada saqlandi.', 'success');
    } catch (error) {
      console.error('Joriy rasm galereyaga saqlanmadi.', error);
      this.aiSettingsUI?.setStatus(`Rasmni saqlab bo‘lmadi: ${error instanceof Error ? error.message : String(error)}`, 'error');
    }
  }
}
