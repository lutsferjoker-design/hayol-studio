// ============================================================================
// VIDEO STORYBOARD & MULTI-KADR PROJECT MANAGER
// Handles:
// - Creating video projects with N frames/scenes (kadrs)
// - Adding, duplicating, removing, and reordering kadrs
// - Assigning CapCut camera effects per kadr
// - Syncing active kadr with the studio canvas editor
// - Local storage persistence
// ============================================================================

import { SceneV2, createEmptySceneV2 } from '../scene/sceneSchema';
import { CameraEffectType } from './cameraEffects';

export interface VideoKadr {
  id: string;
  number: number;
  title: string;
  prompt: string;
  duration: number; // seconds, default 5.0
  fps: number; // 60
  cameraEffect: CameraEffectType;
  sceneV2: SceneV2;
  previewSvg?: string;
  isRendering?: boolean;
}

export interface VideoProject {
  id: string;
  name: string;
  kadrCount: number;
  fps: number; // 60
  aspectRatio: '16:9' | '9:16' | '1:1';
  createdAt: number;
  updatedAt: number;
  kadrs: VideoKadr[];
  activeKadrId: string | null;
}

const STORAGE_KEY = 'hayol_active_video_project';
const PROJECTS_LIST_KEY = 'hayol_video_projects_list';

const DEFAULT_SCENE_TEMPLATES = [
  {
    title: 'Kirish: Manzara va Boshlanish',
    bg: 'mountains',
    effect: 'zoomIn' as CameraEffectType,
    objects: [
      { id: 'hero_1', asset: 'warrior', assetType: 'character' as const, x: 500, y: 520, scale: 1.0, rotation: 0, depth: 'midground' as const, label: 'Botir Ritsar', pose: 'stand', expression: 'confident' },
      { id: 'env_1', asset: 'castle', assetType: 'environment' as const, x: 950, y: 460, scale: 0.8, rotation: 0, depth: 'background' as const, label: "Qal'a" },
    ],
  },
  {
    title: 'Harakat: Yirtqich Paydo Bo‘lishi',
    bg: 'lavaCave',
    effect: 'panRight' as CameraEffectType,
    objects: [
      { id: 'dragon_1', asset: 'dragon', assetType: 'character' as const, x: 750, y: 380, scale: 1.15, rotation: 0, depth: 'midground' as const, label: 'Ajdarho', pose: 'fly', expression: 'angry' },
      { id: 'hero_2', asset: 'warrior', assetType: 'character' as const, x: 380, y: 540, scale: 0.95, rotation: 0, depth: 'midground' as const, label: 'Jangchi', pose: 'walk', expression: 'confident' },
    ],
  },
  {
    title: 'Kulminatsiya: Shiddatli To‘qnashuv',
    bg: 'volcanoPlains',
    effect: 'shake' as CameraEffectType,
    objects: [
      { id: 'hero_3', asset: 'warrior', assetType: 'character' as const, x: 560, y: 510, scale: 1.1, rotation: 0, depth: 'midground' as const, label: 'Botir Ritsar', pose: 'attack', expression: 'angry' },
      { id: 'dragon_2', asset: 'dragon', assetType: 'character' as const, x: 920, y: 400, scale: 1.2, rotation: 0, depth: 'midground' as const, label: 'Olovli Ajdarho', pose: 'stand', expression: 'angry' },
      { id: 'horse_1', asset: 'horse', assetType: 'prop' as const, x: 360, y: 520, scale: 0.9, rotation: 0, depth: 'midground' as const, label: 'Jangovar Tulpor' },
    ],
  },
  {
    title: 'Dramatik Burilish: Qurollar va Zarba',
    bg: 'cyberpunkCity',
    effect: 'pulse' as CameraEffectType,
    objects: [
      { id: 'detective_1', asset: 'sherlock', assetType: 'character' as const, x: 480, y: 500, scale: 1.0, rotation: 0, depth: 'midground' as const, label: 'Detektiv', pose: 'inspecting', expression: 'focus' },
      { id: 'police_1', asset: 'police_officer', assetType: 'character' as const, x: 780, y: 500, scale: 1.0, rotation: 0, depth: 'midground' as const, label: 'Politsiyachi', pose: 'stand', expression: 'confident' },
    ],
  },
  {
    title: 'G‘alaba: Shaharda Adolat Qaror Topishi',
    bg: 'bankExteriorNight',
    effect: 'panLeft' as CameraEffectType,
    objects: [
      { id: 'king_1', asset: 'king', assetType: 'character' as const, x: 640, y: 480, scale: 1.1, rotation: 0, depth: 'midground' as const, label: 'Qirol', pose: 'celebrate', expression: 'happy' },
      { id: 'warrior_4', asset: 'warrior', assetType: 'character' as const, x: 420, y: 500, scale: 0.95, rotation: 0, depth: 'midground' as const, label: 'Ritsar', pose: 'stand', expression: 'confident' },
      { id: 'soldier_1', asset: 'soldier', assetType: 'character' as const, x: 860, y: 500, scale: 0.95, rotation: 0, depth: 'midground' as const, label: 'Askar', pose: 'stand', expression: 'confident' },
    ],
  },
  {
    title: 'Xulosa: Keng Olam Sari Parvoz',
    bg: 'deepSpace',
    effect: 'zoomOut' as CameraEffectType,
    objects: [
      { id: 'astro_1', asset: 'astronaut', assetType: 'character' as const, x: 640, y: 420, scale: 1.05, rotation: 0, depth: 'midground' as const, label: 'Astronavt', pose: 'zero_g', expression: 'neutral' },
    ],
  },
];

export class VideoStoryboardManager {
  private activeProject: VideoProject | null = null;

  constructor() {
    this.activeProject = this.loadFromStorage();
    if (!this.activeProject) {
      const all = this.loadProjectsList();
      if (all.length > 0) {
        this.activeProject = all[0];
      } else {
        this.activeProject = this.createProject('Mening Yangi Animatsiyam', 6);
      }
    }
  }

  public getProject(): VideoProject | null {
    return this.activeProject;
  }

  public getAllProjects(): VideoProject[] {
    const list = this.loadProjectsList();
    if (this.activeProject) {
      const idx = list.findIndex((p) => p.id === this.activeProject!.id);
      if (idx !== -1) {
        list[idx] = this.activeProject;
      } else {
        list.unshift(this.activeProject);
      }
    }
    return list;
  }

  public selectProject(projectId: string): VideoProject | null {
    const list = this.getAllProjects();
    const found = list.find((p) => p.id === projectId);
    if (found) {
      this.activeProject = found;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(found));
      } catch (e) {
        console.warn(e);
      }
      return found;
    }
    return null;
  }

  public deleteProject(projectId: string): boolean {
    const list = this.loadProjectsList().filter((p) => p.id !== projectId);
    try {
      localStorage.setItem(PROJECTS_LIST_KEY, JSON.stringify(list));
    } catch (e) {
      console.warn(e);
    }
    if (this.activeProject && this.activeProject.id === projectId) {
      this.activeProject = list.length > 0 ? list[0] : null;
      if (this.activeProject) {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(this.activeProject));
        } catch (e) {
          console.warn(e);
        }
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    return true;
  }

  private loadProjectsList(): VideoProject[] {
    try {
      const data = localStorage.getItem(PROJECTS_LIST_KEY);
      if (!data) return [];
      return JSON.parse(data) as VideoProject[];
    } catch {
      return [];
    }
  }

  public createProject(name: string, kadrCount: number, basePrompt = '', customDuration = 5.0): VideoProject {
    const validCount = Math.max(1, Math.min(24, Math.round(kadrCount || 6)));
    const projectName = (name || '').trim() || 'Mening Yangi Videom';

    const kadrs: VideoKadr[] = [];

    for (let i = 1; i <= validCount; i++) {
      const template = DEFAULT_SCENE_TEMPLATES[(i - 1) % DEFAULT_SCENE_TEMPLATES.length];
      const sceneV2 = createEmptySceneV2();
      sceneV2.background = { asset: template.bg };
      sceneV2.objects = template.objects.map((o) => ({
        ...o,
        id: `${o.id}_${i}_${Date.now()}`,
      }));

      const kadrTitle = basePrompt
        ? `${i}-Kadr: ${projectName} (${i}/${validCount})`
        : `${i}-Kadr: ${template.title}`;

      kadrs.push({
        id: `kadr_${i}_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        number: i,
        title: kadrTitle,
        prompt: basePrompt || template.title,
        duration: customDuration,
        fps: 60,
        cameraEffect: template.effect,
        sceneV2,
      });
    }

    const project: VideoProject = {
      id: `proj_${Date.now()}`,
      name: projectName,
      kadrCount: validCount,
      fps: 60,
      aspectRatio: '16:9',
      createdAt: Date.now(),
      updatedAt: Date.now(),
      kadrs,
      activeKadrId: kadrs[0]?.id || null,
    };

    this.activeProject = project;
    this.saveToStorage(project);
    return project;
  }

  public addKadr(copyFromScene?: SceneV2): VideoKadr {
    if (!this.activeProject) {
      this.createProject('Yangi Video', 4);
    }
    const project = this.activeProject!;
    const nextNumber = project.kadrs.length + 1;
    const template = DEFAULT_SCENE_TEMPLATES[(nextNumber - 1) % DEFAULT_SCENE_TEMPLATES.length];

    let sceneV2: SceneV2;
    if (copyFromScene) {
      sceneV2 = JSON.parse(JSON.stringify(copyFromScene));
      // Refresh IDs to prevent collisions
      sceneV2.objects = sceneV2.objects.map((o) => ({
        ...o,
        id: `${o.asset}_${Date.now()}_${Math.random().toString(36).substring(2, 5)}`,
      }));
    } else {
      sceneV2 = createEmptySceneV2();
      sceneV2.background = { asset: template.bg };
      sceneV2.objects = template.objects.map((o) => ({
        ...o,
        id: `${o.id}_${nextNumber}_${Date.now()}`,
      }));
    }

    const newKadr: VideoKadr = {
      id: `kadr_${nextNumber}_${Date.now()}`,
      number: nextNumber,
      title: `${nextNumber}-Kadr: Yangi Sahna`,
      prompt: '',
      duration: 5.0,
      fps: 60,
      cameraEffect: 'zoomIn',
      sceneV2,
    };

    project.kadrs.push(newKadr);
    project.kadrCount = project.kadrs.length;
    project.updatedAt = Date.now();
    project.activeKadrId = newKadr.id;

    this.saveToStorage(project);
    return newKadr;
  }

  public duplicateKadr(kadrId: string): VideoKadr | null {
    if (!this.activeProject) return null;
    const idx = this.activeProject.kadrs.findIndex((k) => k.id === kadrId);
    if (idx === -1) return null;

    const source = this.activeProject.kadrs[idx];
    const clonedScene: SceneV2 = JSON.parse(JSON.stringify(source.sceneV2));
    clonedScene.objects = clonedScene.objects.map((o) => ({
      ...o,
      id: `${o.asset}_${Date.now()}_${Math.random().toString(36).substring(2, 5)}`,
    }));

    const nextKadr: VideoKadr = {
      ...source,
      id: `kadr_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      number: source.number + 1,
      title: `${source.title} (Nusxa)`,
      sceneV2: clonedScene,
    };

    this.activeProject.kadrs.splice(idx + 1, 0, nextKadr);
    this.renumberKadrs();
    this.saveToStorage(this.activeProject);
    return nextKadr;
  }

  public removeKadr(kadrId: string): boolean {
    if (!this.activeProject || this.activeProject.kadrs.length <= 1) return false;
    const prevCount = this.activeProject.kadrs.length;
    this.activeProject.kadrs = this.activeProject.kadrs.filter((k) => k.id !== kadrId);
    if (this.activeProject.kadrs.length < prevCount) {
      this.renumberKadrs();
      if (this.activeProject.activeKadrId === kadrId) {
        this.activeProject.activeKadrId = this.activeProject.kadrs[0]?.id || null;
      }
      this.saveToStorage(this.activeProject);
      return true;
    }
    return false;
  }

  public updateKadrScene(kadrId: string, scene: SceneV2): void {
    if (!this.activeProject) return;
    const kadr = this.activeProject.kadrs.find((k) => k.id === kadrId);
    if (kadr) {
      kadr.sceneV2 = JSON.parse(JSON.stringify(scene));
      this.activeProject.updatedAt = Date.now();
      this.saveToStorage(this.activeProject);
    }
  }

  public updateKadrPreview(kadrId: string, svg: string): void {
    if (!this.activeProject) return;
    const kadr = this.activeProject.kadrs.find((k) => k.id === kadrId);
    if (kadr) {
      kadr.previewSvg = svg;
      this.activeProject.updatedAt = Date.now();
      this.saveToStorage(this.activeProject);
    }
  }

  public setKadrCameraEffect(kadrId: string, effect: CameraEffectType): void {
    if (!this.activeProject) return;
    const kadr = this.activeProject.kadrs.find((k) => k.id === kadrId);
    if (kadr) {
      kadr.cameraEffect = effect;
      this.activeProject.updatedAt = Date.now();
      this.saveToStorage(this.activeProject);
    }
  }

  public setActiveKadr(kadrId: string): VideoKadr | null {
    if (!this.activeProject) return null;
    const kadr = this.activeProject.kadrs.find((k) => k.id === kadrId);
    if (kadr) {
      this.activeProject.activeKadrId = kadrId;
      this.saveToStorage(this.activeProject);
      return kadr;
    }
    return null;
  }

  public getActiveKadr(): VideoKadr | null {
    if (!this.activeProject || !this.activeProject.activeKadrId) return null;
    return this.activeProject.kadrs.find((k) => k.id === this.activeProject!.activeKadrId) || this.activeProject.kadrs[0] || null;
  }

  public setProjectName(name: string): void {
    if (!this.activeProject) return;
    this.activeProject.name = name.trim() || 'Mening Videom';
    this.activeProject.updatedAt = Date.now();
    this.saveToStorage(this.activeProject);
  }

  private renumberKadrs(): void {
    if (!this.activeProject) return;
    this.activeProject.kadrs.forEach((k, idx) => {
      k.number = idx + 1;
    });
    this.activeProject.kadrCount = this.activeProject.kadrs.length;
    this.activeProject.updatedAt = Date.now();
  }

  private saveToStorage(project: VideoProject): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(project));
      const projects = this.loadProjectsList();
      const idx = projects.findIndex((p) => p.id === project.id);
      if (idx !== -1) {
        projects[idx] = project;
      } else {
        projects.unshift(project);
      }
      localStorage.setItem(PROJECTS_LIST_KEY, JSON.stringify(projects));
    } catch (e) {
      console.warn('[VideoStoryboardManager] LocalStorage save error:', e);
    }
  }

  private loadFromStorage(): VideoProject | null {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) return null;
      return JSON.parse(data) as VideoProject;
    } catch {
      return null;
    }
  }
}

