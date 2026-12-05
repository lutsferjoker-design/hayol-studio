// ============================================================
// CANVAS INTERACTION HANDLER (PHASE 3 — STEP 7 to 13)
// Handles canvas object selection, dragging, scaling via handles,
// rotation, selection overlay rendering, and keyboard shortcuts.
// ============================================================

import { SceneV2, SceneObjectV2 } from '../scene/sceneSchema';
import { ASSET_METADATA } from '../assets/metadata';

export interface CanvasInteractionCallbacks {
  onSelectObject: (objectId: string | null) => void;
  onUpdateObject: (obj: SceneObjectV2) => void;
  onDuplicateObject: (objectId: string) => void;
  onDeleteObject: (objectId: string) => void;
  onHistoryPush: () => void;
  onUndo: () => void;
  onRedo: () => void;
}

export class CanvasInteractionHandler {
  private containerEl: HTMLElement;
  private currentScene: SceneV2 | null = null;
  private selectedObjectId: string | null = null;
  private callbacks: CanvasInteractionCallbacks;

  // Interaction State
  private isDragging = false;
  private isScaling = false;
  private isRotating = false;

  private dragStartPos = { x: 0, y: 0 };
  private objStartPos = { x: 0, y: 0 };
  private objStartScale = 1.0;
  private objStartRotation = 0;
  private startDist = 1;
  private rafId: number | null = null;

  constructor(container: HTMLElement, callbacks: CanvasInteractionCallbacks) {
    this.containerEl = container;
    this.callbacks = callbacks;

    this.attachEventListeners();
    this.attachKeyboardShortcuts();
  }

  public setScene(scene: SceneV2) {
    this.currentScene = scene;
    this.renderSelectionOverlay();
  }

  public selectObject(objectId: string | null) {
    this.selectedObjectId = objectId;
    this.renderSelectionOverlay();
  }

  public getSelectedObjectId(): string | null {
    return this.selectedObjectId;
  }

  private getSelectedObject(): SceneObjectV2 | null {
    if (!this.currentScene || !this.selectedObjectId) return null;
    return this.currentScene.objects.find((o) => o.id === this.selectedObjectId) || null;
  }

  private attachEventListeners() {
    this.containerEl.addEventListener('pointerdown', (e) => this.handlePointerDown(e));
    window.addEventListener('pointermove', (e) => this.handlePointerMove(e));
    window.addEventListener('pointerup', () => this.handlePointerUp());
  }

  private attachKeyboardShortcuts() {
    window.addEventListener('keydown', (e) => {
      // Don't trigger shortcuts when typing in inputs/textareas
      const activeTag = document.activeElement?.tagName.toLowerCase();
      if (activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select') return;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        if (e.shiftKey) {
          e.preventDefault();
          this.callbacks.onRedo();
        } else {
          e.preventDefault();
          this.callbacks.onUndo();
        }
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        this.callbacks.onRedo();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        if (this.selectedObjectId) {
          this.callbacks.onDuplicateObject(this.selectedObjectId);
        }
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault();
        if (this.selectedObjectId) {
          this.callbacks.onDeleteObject(this.selectedObjectId);
        }
      }
    });
  }

  private getCanvasCoords(e: PointerEvent): { x: number; y: number } {
    const svgNode = this.containerEl.querySelector('svg');
    if (!svgNode) return { x: 0, y: 0 };

    const rect = svgNode.getBoundingClientRect();
    const viewBoxW = this.currentScene?.canvas.width || 1280;
    const viewBoxH = this.currentScene?.canvas.height || 720;

    const scaleX = viewBoxW / rect.width;
    const scaleY = viewBoxH / rect.height;

    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  }

  private handlePointerDown(e: PointerEvent) {
    if (!this.currentScene) return;

    const target = e.target as HTMLElement;
    const handleType = target.getAttribute('data-handle');

    // 1. Click on Selection Overlay Handle
    if (handleType) {
      const obj = this.getSelectedObject();
      if (!obj) return;

      const coords = this.getCanvasCoords(e);
      this.dragStartPos = coords;

      if (handleType.startsWith('scale')) {
        this.isScaling = true;
        this.objStartScale = obj.scale;
        this.startDist = Math.hypot(coords.x - obj.x, coords.y - obj.y) || 1;
      } else if (handleType === 'rotate') {
        this.isRotating = true;
        this.objStartRotation = obj.rotation || 0;
      }
      e.stopPropagation();
      return;
    }

    // 2. Click on Scene Object
    const objGroup = target.closest('.scene-object-group');
    if (objGroup) {
      const objectId = objGroup.getAttribute('data-object-id');
      if (objectId) {
        this.selectedObjectId = objectId;
        this.callbacks.onSelectObject(objectId);

        const obj = this.getSelectedObject();
        if (obj) {
          this.isDragging = true;
          const coords = this.getCanvasCoords(e);
          this.dragStartPos = coords;
          this.objStartPos = { x: obj.x, y: obj.y };
        }
        this.renderSelectionOverlay();
        e.stopPropagation();
        return;
      }
    }

    // 3. Click on Background / Canvas Blank Area
    this.selectedObjectId = null;
    this.callbacks.onSelectObject(null);
    this.renderSelectionOverlay();
  }

  private handlePointerMove(e: PointerEvent) {
    if (!this.isDragging && !this.isScaling && !this.isRotating) return;
    const obj = this.getSelectedObject();
    if (!obj) return;

    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
    }

    this.rafId = requestAnimationFrame(() => {
      this.rafId = null;
      const coords = this.getCanvasCoords(e);

      if (this.isDragging) {
        const dx = coords.x - this.dragStartPos.x;
        const dy = coords.y - this.dragStartPos.y;

        obj.x = Math.round(this.objStartPos.x + dx);
        obj.y = Math.round(this.objStartPos.y + dy);

        this.callbacks.onUpdateObject(obj);
        this.renderSelectionOverlay();
      } else if (this.isScaling) {
        const currentDist = Math.hypot(coords.x - obj.x, coords.y - obj.y) || 1;
        const scaleFactor = currentDist / this.startDist;
        const newScale = parseFloat(Math.max(0.2, Math.min(4.0, this.objStartScale * scaleFactor)).toFixed(2));

        obj.scale = newScale;
        this.callbacks.onUpdateObject(obj);
        this.renderSelectionOverlay();
      } else if (this.isRotating) {
        const angleRad = Math.atan2(coords.y - obj.y, coords.x - obj.x);
        let angleDeg = Math.round((angleRad * 180) / Math.PI) - 90;
        if (angleDeg < -180) angleDeg += 360;
        if (angleDeg > 180) angleDeg -= 360;

        obj.rotation = angleDeg;
        this.callbacks.onUpdateObject(obj);
        this.renderSelectionOverlay();
      }
    });
  }

  private handlePointerUp() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }

    if (this.isDragging || this.isScaling || this.isRotating) {
      this.isDragging = false;
      this.isScaling = false;
      this.isRotating = false;

      // Push state to Undo stack on drag finish
      this.callbacks.onHistoryPush();
    }
  }

  /** Render Editor Selection Outline and Handles overlay */
  public renderSelectionOverlay() {
    const svgNode = this.containerEl.querySelector('svg');
    if (!svgNode) return;

    let overlayGroup = svgNode.querySelector('#editor-selection-overlay') as SVGGElement | null;

    if (!this.selectedObjectId) {
      if (overlayGroup) overlayGroup.remove();
      return;
    }

    const obj = this.getSelectedObject();
    if (!obj || obj.visible === false) {
      if (overlayGroup) overlayGroup.remove();
      return;
    }

    if (!overlayGroup) {
      overlayGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      overlayGroup.setAttribute('id', 'editor-selection-overlay');
      svgNode.appendChild(overlayGroup);
    }

    overlayGroup.innerHTML = '';

    const meta = ASSET_METADATA[obj.asset];
    const baseW = meta?.width ?? 100;
    const baseH = meta?.height ?? 120;

    const w = baseW * obj.scale + 16;
    const h = baseH * obj.scale + 16;
    const x = obj.x - w / 2;
    const y = obj.y - h / 2;

    const rot = obj.rotation || 0;

    const transform = `rotate(${rot} ${obj.x} ${obj.y})`;

    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('transform', transform);

    // Bounding Box Rect
    const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    rect.setAttribute('x', String(x));
    rect.setAttribute('y', String(y));
    rect.setAttribute('width', String(w));
    rect.setAttribute('height', String(h));
    rect.setAttribute('fill', 'rgba(56, 189, 248, 0.05)');
    rect.setAttribute('stroke', '#38bdf8');
    rect.setAttribute('stroke-width', '2');
    rect.setAttribute('stroke-dasharray', '4,4');
    rect.style.pointerEvents = 'none';
    g.appendChild(rect);

    // Corner Handles (nw, ne, sw, se)
    const corners = [
      { id: 'scale-nw', cx: x, cy: y },
      { id: 'scale-ne', cx: x + w, cy: y },
      { id: 'scale-sw', cx: x, cy: y + h },
      { id: 'scale-se', cx: x + w, cy: y + h },
    ];

    corners.forEach((c) => {
      const handle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      handle.setAttribute('cx', String(c.cx));
      handle.setAttribute('cy', String(c.cy));
      handle.setAttribute('r', '6');
      handle.setAttribute('fill', '#ffffff');
      handle.setAttribute('stroke', '#0284c7');
      handle.setAttribute('stroke-width', '2');
      handle.setAttribute('data-handle', c.id);
      handle.style.cursor = 'nwse-resize';
      g.appendChild(handle);
    });

    // Rotation Handle (top Stem + Circle)
    const stem = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    stem.setAttribute('x1', String(obj.x));
    stem.setAttribute('y1', String(y));
    stem.setAttribute('x2', String(obj.x));
    stem.setAttribute('y2', String(y - 24));
    stem.setAttribute('stroke', '#38bdf8');
    stem.setAttribute('stroke-width', '2');
    g.appendChild(stem);

    const rotCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    rotCircle.setAttribute('cx', String(obj.x));
    rotCircle.setAttribute('cy', String(y - 24));
    rotCircle.setAttribute('r', '7');
    rotCircle.setAttribute('fill', '#a855f7');
    rotCircle.setAttribute('stroke', '#ffffff');
    rotCircle.setAttribute('stroke-width', '2');
    rotCircle.setAttribute('data-handle', 'rotate');
    rotCircle.style.cursor = 'grab';
    g.appendChild(rotCircle);

    overlayGroup.appendChild(g);
  }
}
