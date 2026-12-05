// ============================================================================
// PROJECTS GALLERY UI — YARATILGAN LOYIHALAR VA SAHNALASHTIRISH BOSHQARUVI
// Handles:
// - Displaying all created storyboard projects with their custom user-given names
// - Switching / entering a project to stage its scenes ("ichiga kirib sahnalashtirish")
// - Creating a new video project (name & kadr count)
// - Renaming and deleting projects
// ============================================================================

import { VideoStoryboardManager, VideoProject } from '../video/videoStoryboard';

export interface ProjectsGalleryCallbacks {
  onOpenProject: (project: VideoProject) => void;
  onRequestCreateProject: () => void;
  onStatusChange?: (msg: string) => void;
}

export class ProjectsGalleryUI {
  private containerEl: HTMLElement;
  private manager: VideoStoryboardManager;
  private callbacks: ProjectsGalleryCallbacks;
  private dialogEl: HTMLDialogElement | null = null;

  constructor(
    containerEl: HTMLElement,
    manager: VideoStoryboardManager,
    callbacks: ProjectsGalleryCallbacks
  ) {
    this.containerEl = containerEl;
    this.manager = manager;
    this.callbacks = callbacks;
    this.dialogEl = document.getElementById('projects-gallery-dialog') as HTMLDialogElement | null;
    this.init();
  }

  public init(): void {
    this.updateBadge();
    this.render();
  }

  public open(): void {
    this.render();
    if (this.dialogEl && typeof this.dialogEl.showModal === 'function') {
      this.dialogEl.showModal();
    }
  }

  public close(): void {
    if (this.dialogEl && typeof this.dialogEl.close === 'function') {
      this.dialogEl.close();
    }
  }

  public updateBadge(): void {
    const badge = document.getElementById('created-projects-count-badge');
    if (badge) {
      const projects = this.manager.getAllProjects();
      badge.textContent = `${projects.length} ta`;
    }
  }

  public render(): void {
    this.updateBadge();
    const projects = this.manager.getAllProjects();
    const activeProject = this.manager.getProject();

    this.containerEl.innerHTML = `
      <div class="projects-modal-content">
        <!-- HEADER -->
        <div class="projects-modal-header">
          <div style="display:flex; align-items:center; gap:12px;">
            <div class="projects-header-icon">📁</div>
            <div>
              <h2 style="margin:0; font-size:1.3rem; font-weight:800; color:#f8fafc; display:flex; align-items:center; gap:8px;">
                <span>Yaratilgan Loyihalar</span>
                <span class="projects-count-pill">${projects.length} ta loyiha</span>
              </h2>
              <p style="margin:4px 0 0; font-size:0.83rem; color:#94a3b8;">
                O‘zingiz nomlagan video loyihalar ro‘yxati. Loyihani tanlang, ichiga kiring va kadrlarni erkin sahnalashtiring.
              </p>
            </div>
          </div>
          <div style="display:flex; align-items:center; gap:10px;">
            <button type="button" class="btn-create-new-project" id="btn-modal-create-project" title="Yangi video loyiha yaratish">
              <span>➕ Yangi Loyiha Yaratish</span>
            </button>
            <button type="button" class="btn-close-projects-dialog" id="btn-close-projects-dialog" title="Yopish">✕</button>
          </div>
        </div>

        <!-- ACTIVE PROJECT QUICK ACCESS BAR -->
        ${
          activeProject
            ? `
          <div class="active-project-banner">
            <div class="active-project-info">
              <span class="active-badge">⚡ HOZIRGI FAOL LOYIHA</span>
              <h3 class="active-title">${activeProject.name}</h3>
              <div class="active-meta">
                <span>🎞️ ${activeProject.kadrs.length} ta kadr</span>
                <span>⏱️ ~${(activeProject.kadrs.length * 5)}s davomiylik</span>
                <span>⚡ 60 FPS Ultra HD</span>
              </div>
            </div>
            <button type="button" class="btn-enter-active-project" id="btn-continue-active-project">
              <span>🎬 Sahnalashtirishga Kirish →</span>
            </button>
          </div>
        `
            : ''
        }

        <!-- PROJECTS LIST / GRID -->
        <div class="projects-list-scroll">
          ${
            projects.length === 0
              ? `
            <div class="projects-empty-state">
              <div style="font-size:3rem; margin-bottom:12px;">🎬</div>
              <h3 style="color:#e2e8f0; font-size:1.1rem; margin-bottom:6px;">Hozircha yaratilgan loyiha yo‘q</h3>
              <p style="color:#94a3b8; font-size:0.85rem; max-width:400px; margin-bottom:16px;">
                Yangi video loyiha yarating. Unga nom bering va nechta kadr (sahna) kerakligini belgilang.
              </p>
              <button type="button" class="btn-create-new-project" id="btn-empty-create-project">
                <span>➕ Birinchi Loyihani Yaratish</span>
              </button>
            </div>
          `
              : `
            <div class="projects-grid">
              ${projects
                .map((proj) => {
                  const isActive = activeProject && activeProject.id === proj.id;
                  const dateStr = new Date(proj.updatedAt || proj.createdAt || Date.now()).toLocaleDateString('uz-UZ', {
                    day: 'numeric',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit',
                  });

                  return `
                  <div class="project-card ${isActive ? 'active-card' : ''}" data-project-id="${proj.id}">
                    <div class="project-card-header">
                      <div class="project-card-title-row">
                        <span class="project-card-icon">🎞️</span>
                        <div style="flex:1; min-width:0;">
                          <h4 class="project-card-name" title="${proj.name}">${proj.name}</h4>
                          <span class="project-card-date">Tahrirlangan: ${dateStr}</span>
                        </div>
                        ${isActive ? `<span class="pill-active-tag">Faol</span>` : ''}
                      </div>
                    </div>

                    <!-- KADR SUMMARY -->
                    <div class="project-card-body">
                      <div class="project-stat-row">
                        <span class="p-stat">🎞️ <strong>${proj.kadrs.length}</strong> ta kadr</span>
                        <span class="p-stat">⏱️ <strong>${(proj.kadrs.length * 5)}s</strong></span>
                        <span class="p-stat">⚡ <strong>60 FPS</strong></span>
                      </div>
                      <div class="project-kadrs-preview">
                        ${proj.kadrs
                          .slice(0, 4)
                          .map(
                            (k) => `
                          <div class="mini-kadr-preview-pill" title="${k.title}">
                            <span>${k.number}-kadr</span>
                          </div>
                        `
                          )
                          .join('')}
                        ${proj.kadrs.length > 4 ? `<div class="mini-kadr-preview-pill more">+${proj.kadrs.length - 4}</div>` : ''}
                      </div>
                    </div>

                    <!-- CARD FOOTER ACTIONS -->
                    <div class="project-card-footer">
                      <button type="button" class="btn-project-enter" data-enter-id="${proj.id}" title="Ushbu loyihani ochish va sahnalashtirish">
                        <span>🎬 Kirish va Sahnalashtirish</span>
                      </button>
                      <button type="button" class="btn-project-delete" data-delete-id="${proj.id}" title="Loyihani o‘chirish">
                        <span>🗑️</span>
                      </button>
                    </div>
                  </div>
                `;
                })
                .join('')}
            </div>
          `
          }
        </div>
      </div>
    `;

    this.bindEvents();
  }

  private bindEvents(): void {
    // Close dialog
    this.containerEl.querySelector('#btn-close-projects-dialog')?.addEventListener('click', () => {
      this.close();
    });

    // Create new project
    const openCreate = () => {
      this.close();
      this.callbacks.onRequestCreateProject();
    };

    this.containerEl.querySelector('#btn-modal-create-project')?.addEventListener('click', openCreate);
    this.containerEl.querySelector('#btn-empty-create-project')?.addEventListener('click', openCreate);

    // Enter active project
    this.containerEl.querySelector('#btn-continue-active-project')?.addEventListener('click', () => {
      const active = this.manager.getProject();
      if (active) {
        this.close();
        this.callbacks.onOpenProject(active);
      }
    });

    // Enter specific project from card
    this.containerEl.querySelectorAll<HTMLButtonElement>('[data-enter-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-enter-id');
        if (!id) return;
        const proj = this.manager.selectProject(id);
        if (proj) {
          this.close();
          this.callbacks.onOpenProject(proj);
        }
      });
    });

    // Delete project
    this.containerEl.querySelectorAll<HTMLButtonElement>('[data-delete-id]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-delete-id');
        if (!id) return;
        const all = this.manager.getAllProjects();
        const target = all.find((p) => p.id === id);
        const name = target ? target.name : 'Loyihani';
        if (window.confirm(`Haqiqatan ham "${name}" loyihasini o‘chirib tashlamoqchimisiz?`)) {
          this.manager.deleteProject(id);
          this.render();
          this.callbacks.onStatusChange?.(`🗑️ "${name}" loyihasi o‘chirildi.`);
        }
      });
    });
  }
}

