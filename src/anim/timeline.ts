// ============================================================================
// TIMELINE ENGINE (MULTI-ACTOR SYNCHRONIZATION)
// Reads Timeline JSON (t, actor, action, dur), calculates continuous poses,
// and synchronizes all characters on a unified global timeline.
// ============================================================================

import { CharacterController, Pose } from '../rig/makeCharacter';
import { ActionDef, ActionType, evaluateAction, EvaluateContext, idle } from './actions';
import { normalizeSlot } from '../ai/sceneIntentValidator';

export interface TimelineEvent {
  t: number;          // Start time in seconds
  actor: string;      // Actor identifier (e.g. 'A', 'B', 'p1', 'p2')
  action: ActionType | ActionDef | string;
  dur: number;        // Duration in seconds
  slot?: number | string;      // Target position X or slot name
  target?: number | string;    // Alias for slot
  facing?: number;
  [key: string]: any;
}

export interface ActorInitialState {
  x: number;
  y: number;
  facing?: number;
}

interface ProcessedActorEvent {
  event: TimelineEvent;
  actionDef: ActionDef;
  t_start: number;
  t_end: number;
  startX: number;
  endX: number;
  facing: number;
}

export class Timeline {
  private rawEvents: TimelineEvent[] = [];
  private actors: Map<string, CharacterController> = new Map();
  private initialStates: Map<string, ActorInitialState> = new Map();
  private processedEvents: Map<string, ProcessedActorEvent[]> = new Map();

  private currentTime: number = 0;
  private duration: number = 0;
  private isPlaying: boolean = false;
  private animFrameId: number | null = null;
  private lastTimestamp: number = 0;
  private tickCallbacks: Array<(time: number) => void> = [];

  constructor(events: TimelineEvent[] = []) {
    if (events.length > 0) {
      this.load(events);
    }
  }

  /**
   * Loads and indexes timeline events for each actor
   */
  public load(events: TimelineEvent[]): void {
    this.rawEvents = [...events].sort((a, b) => a.t - b.t);

    // Calculate maximum duration
    this.duration = this.rawEvents.reduce((max, ev) => Math.max(max, ev.t + ev.dur), 0);
    this.recalculateActorTracks();
  }

  /**
   * Registers a character controller with its starting state
   */
  public registerActor(id: string, controller: CharacterController, initial?: ActorInitialState): void {
    this.actors.set(id, controller);
    this.initialStates.set(id, initial || { x: 0, y: 538, facing: 1 });
    this.recalculateActorTracks();
  }

  /**
   * Unregisters an actor from timeline
   */
  public unregisterActor(id: string): void {
    this.actors.delete(id);
    this.initialStates.delete(id);
    this.processedEvents.delete(id);
  }

  /**
   * Pre-processes position tracks for deterministic, continuous motion
   */
  private recalculateActorTracks(): void {
    this.processedEvents.clear();

    for (const [actorId, initial] of this.initialStates.entries()) {
      const actorEvents = this.rawEvents.filter((e) => e.actor === actorId);
      let curX = initial.x;
      let curFacing = initial.facing ?? 1;

      const track: ProcessedActorEvent[] = [];

      for (const ev of actorEvents) {
        const actionType = (typeof ev.action === 'string' ? ev.action : ev.action.type) as ActionType;
        const rawSlot = ev.slot ?? ev.target;
        const targetSlot = rawSlot !== undefined ? normalizeSlot(rawSlot, curX) : undefined;
        const actionDef: ActionDef = {
          type: actionType,
          dur: ev.dur,
          slot: targetSlot,
          target: targetSlot,
          ...((typeof ev.action === 'object' ? ev.action : {}) as Record<string, any>),
        };

        const startX = curX;
        let endX = curX;

        if (actionType === 'walk_to') {
          endX = actionDef.slot ?? actionDef.target ?? curX;
          if (endX !== startX) {
            curFacing = endX >= startX ? 1 : -1;
          }
        }

        track.push({
          event: ev,
          actionDef,
          t_start: ev.t,
          t_end: ev.t + ev.dur,
          startX,
          endX,
          facing: curFacing,
        });

        curX = endX;
      }

      this.processedEvents.set(actorId, track);
    }
  }

  /**
   * Evaluates the exact Pose for a given actor at time `time`
   */
  public getPose(actorId: string, time: number): Pose | null {
    const initial = this.initialStates.get(actorId);
    if (!initial) return null;

    const track = this.processedEvents.get(actorId) || [];
    const startY = initial.y;

    // 1. Time before any event
    if (track.length === 0 || time < track[0].t_start) {
      return evaluateAction(idle(1), 0, {
        startX: initial.x,
        startY,
        currentFacing: initial.facing ?? 1,
        globalTime: time,
      });
    }

    // 2. Check if currently inside an active event
    for (const item of track) {
      if (time >= item.t_start && time <= item.t_end) {
        const localT = time - item.t_start;
        const ctx: EvaluateContext = {
          startX: item.startX,
          startY,
          currentFacing: item.facing,
          globalTime: time,
        };
        return evaluateAction(item.actionDef, localT, ctx);
      }
    }

    // 3. Time between events or after all events: stay at latest completed position
    let latestItem = track[0];
    for (const item of track) {
      if (item.t_end <= time) {
        latestItem = item;
      }
    }

    return evaluateAction(idle(1), 0, {
      startX: latestItem.endX,
      startY,
      currentFacing: latestItem.facing,
      globalTime: time,
    });
  }

  /**
   * Sets the timeline to a specific time (scrubbing/seek)
   */
  public setTime(time: number): void {
    this.currentTime = Math.max(0, Math.min(this.duration > 0 ? this.duration : Infinity, time));

    // Update all registered actors
    for (const [id, controller] of this.actors.entries()) {
      const pose = this.getPose(id, this.currentTime);
      if (pose) {
        controller.set(pose);
      }
    }

    // Notify listeners
    for (const cb of this.tickCallbacks) {
      cb(this.currentTime);
    }
  }

  /**
   * Starts playback loop
   */
  public play(): void {
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.lastTimestamp = performance.now();

    const loop = (now: number) => {
      if (!this.isPlaying) return;
      const dt = Math.min(0.1, (now - this.lastTimestamp) / 1000);
      this.lastTimestamp = now;

      let nextT = this.currentTime + dt;
      if (this.duration > 0 && nextT > this.duration) {
        nextT = nextT % this.duration; // Loop playback
      }

      this.setTime(nextT);
      this.animFrameId = requestAnimationFrame(loop);
    };

    this.animFrameId = requestAnimationFrame(loop);
  }

  /**
   * Pauses playback
   */
  public pause(): void {
    this.isPlaying = false;
    if (this.animFrameId !== null) {
      cancelAnimationFrame(this.animFrameId);
      this.animFrameId = null;
    }
  }

  public toggle(): void {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  public getDuration(): number {
    return this.duration;
  }

  public getCurrentTime(): number {
    return this.currentTime;
  }

  public isPlayingNow(): boolean {
    return this.isPlaying;
  }

  public onTick(callback: (time: number) => void): void {
    this.tickCallbacks.push(callback);
  }

  public destroy(): void {
    this.pause();
    this.actors.clear();
    this.initialStates.clear();
    this.processedEvents.clear();
    this.tickCallbacks = [];
  }
}

/**
 * Hand-written test timeline JSON matching user requirements:
 * 2 characters walking in and waving at each other smoothly.
 */
export const SAMPLE_TIMELINE_JSON: TimelineEvent[] = [
  // Actor 1 (Walks in from left and waves)
  { t: 0.5, actor: 'p1', action: 'walk_to', slot: 430, dur: 3.8 },
  { t: 4.6, actor: 'p1', action: 'wave', dur: 2.5 },
  { t: 7.3, actor: 'p1', action: 'point_up', dur: 2.0 },

  // Actor 2 (Walks in from right, waves back, and looks up)
  { t: 0.8, actor: 'p2', action: 'walk_to', slot: 590, dur: 3.6 },
  { t: 4.8, actor: 'p2', action: 'wave', dur: 2.5 },
  { t: 7.5, actor: 'p2', action: 'look_up', dur: 2.0 },
];
