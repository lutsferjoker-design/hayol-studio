// ============================================================
// HISTORY MANAGER (UNDO / REDO)
// Manages local undo and redo snapshots for SceneV2 editing.
// ============================================================

import { SceneV2 } from '../scene/sceneSchema';

export class HistoryManager {
  private past: SceneV2[] = [];
  private future: SceneV2[] = [];
  private maxCapacity = 50;

  /** Push a new snapshot of SceneV2 to history stack */
  public pushState(scene: SceneV2) {
    // Deep clone to prevent mutating historical states
    const snapshot: SceneV2 = JSON.parse(JSON.stringify(scene));

    // Avoid recording duplicate identical states
    if (this.past.length > 0) {
      const currentLast = JSON.stringify(this.past[this.past.length - 1]);
      if (currentLast === JSON.stringify(snapshot)) {
        return;
      }
    }

    this.past.push(snapshot);
    if (this.past.length > this.maxCapacity) {
      this.past.shift();
    }
    this.future = []; // clear redo stack on new action
  }

  /** Undo to previous state */
  public undo(currentScene: SceneV2): SceneV2 | null {
    const serialized = JSON.stringify(currentScene);
    while (this.past.length && JSON.stringify(this.past[this.past.length - 1]) === serialized) {
      this.past.pop();
    }
    const previousState = this.past[this.past.length - 1];
    if (!previousState) {
      this.past.push(JSON.parse(serialized));
      return null;
    }
    this.future.unshift(JSON.parse(serialized));
    return JSON.parse(JSON.stringify(previousState));
  }

  /** Redo to next state */
  public redo(currentScene: SceneV2): SceneV2 | null {
    if (!this.canRedo()) return null;

    const currentSnapshot: SceneV2 = JSON.parse(JSON.stringify(currentScene));
    this.past.push(currentSnapshot);

    const nextState = this.future.shift()!;
    return JSON.parse(JSON.stringify(nextState));
  }

  public canUndo(): boolean {
    return this.past.length > 0;
  }

  public canRedo(): boolean {
    return this.future.length > 0;
  }

  public clear() {
    this.past = [];
    this.future = [];
  }
}
