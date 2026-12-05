// ============================================================================
// ANTWERP ANIMATOR — CLOCK & PLAYBACK DISPATCHER
// Frame rate clock, seek, speed control, RAF tick loop for SVG animation
// ============================================================================

export type RenderCallback = (timeMs: number) => void;

/** Dependency-free animation clock for SVG animation with seek, speed and lifecycle hooks. */
export class AntwerpAnimator {
  private render: RenderCallback;
  private raf: number = 0;
  private previous: number | null = null;
  private time: number = 0;
  private running: boolean = false;
  private speed: number = 1;

  constructor(render: RenderCallback) {
    this.render = render;
  }

  private tick = (now: number): void => {
    if (!this.running) return;
    if (this.previous !== null) {
      this.time += Math.min(100, Math.max(0, now - this.previous)) * this.speed;
    }
    this.previous = now;
    this.render(this.time);
    this.raf = requestAnimationFrame(this.tick);
  };

  play(): void {
    if (this.running) return;
    this.running = true;
    this.previous = null;
    this.raf = requestAnimationFrame(this.tick);
  }

  pause(): void {
    this.running = false;
    if (this.raf) cancelAnimationFrame(this.raf);
    this.previous = null;
  }

  seek(timeMs: number): void {
    this.time = Number.isFinite(timeMs) ? Math.max(0, timeMs) : 0;
    this.render(this.time);
  }

  setSpeed(speed: number): void {
    this.speed = Number.isFinite(speed) ? Math.max(0.1, Math.min(3, speed)) : 1;
  }

  get currentTime(): number {
    return this.time;
  }

  get isPlaying(): boolean {
    return this.running;
  }

  destroy(): void {
    this.pause();
  }
}

