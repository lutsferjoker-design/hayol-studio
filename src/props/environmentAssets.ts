import { DrawContext } from '../core/types';

// ── CASTLE ──────────────────────────────────────────────────
export function drawCastle(ctx: DrawContext, x: number, y: number, scale: number = 1.0) {
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#000000';
  const strokeWidth = style.strokeWidth;
  const g = svg.group().attr('aria-label', 'env-castle');
  g.transform({ translate: [x, y], scale });

  const wallColor = '#64748b';
  const darkWall  = '#475569';
  const roofColor = '#1e293b';
  const windowCol = '#0f172a';

  // ── Ground base ──
  g.rect(240, 18).center(0, 80).fill(wallColor).stroke({ color: strokeColor, width: strokeWidth });

  // ── Main keep (central tower, tallest) ──
  g.rect(80, 180).center(0, -10).fill(wallColor).stroke({ color: strokeColor, width: strokeWidth });
  // Battlements on keep
  for (let bx = -40; bx <= 40; bx += 20) {
    g.rect(14, 22).center(bx, -100).fill(wallColor).stroke({ color: strokeColor, width: 1.5 });
  }
  // Keep window
  g.rect(18, 28).center(0, -30).fill(windowCol).stroke({ color: strokeColor, width: 1 });
  g.rect(18, 22).center(0, 20).fill(windowCol).stroke({ color: strokeColor, width: 1 });
  // Keep door arch
  const doorPath = `M -14 80 L -14 50 Q -14 38 0 38 Q 14 38 14 50 L 14 80 Z`;
  g.path(doorPath).fill(windowCol).stroke({ color: strokeColor, width: 1.5 });

  // ── Left wing wall ──
  g.rect(100, 100).center(-90, 30).fill(darkWall).stroke({ color: strokeColor, width: strokeWidth });
  for (let bx = -40; bx <= 40; bx += 22) {
    g.rect(14, 20).center(-90 + bx, -20).fill(darkWall).stroke({ color: strokeColor, width: 1.5 });
  }
  // Left window
  g.rect(16, 24).center(-90, 20).fill(windowCol).stroke({ color: strokeColor, width: 1 });

  // ── Right wing wall ──
  g.rect(100, 100).center(90, 30).fill(darkWall).stroke({ color: strokeColor, width: strokeWidth });
  for (let bx = -40; bx <= 40; bx += 22) {
    g.rect(14, 20).center(90 + bx, -20).fill(darkWall).stroke({ color: strokeColor, width: 1.5 });
  }
  g.rect(16, 24).center(90, 20).fill(windowCol).stroke({ color: strokeColor, width: 1 });

  // ── Left corner tower ──
  g.rect(44, 140).center(-140, 10).fill(wallColor).stroke({ color: strokeColor, width: strokeWidth });
  // Pointed roof on left tower
  g.polygon(`-162,-70 -140,-100 -118,-70`).fill(roofColor).stroke({ color: strokeColor, width: strokeWidth });
  for (let bx = -20; bx <= 20; bx += 14) {
    g.rect(10, 18).center(-140 + bx, -60).fill(wallColor).stroke({ color: strokeColor, width: 1.5 });
  }
  g.rect(12, 20).center(-140, -10).fill(windowCol).stroke({ color: strokeColor, width: 1 });

  // ── Right corner tower ──
  g.rect(44, 140).center(140, 10).fill(wallColor).stroke({ color: strokeColor, width: strokeWidth });
  g.polygon(`118,-70 140,-100 162,-70`).fill(roofColor).stroke({ color: strokeColor, width: strokeWidth });
  for (let bx = -20; bx <= 20; bx += 14) {
    g.rect(10, 18).center(140 + bx, -60).fill(wallColor).stroke({ color: strokeColor, width: 1.5 });
  }
  g.rect(12, 20).center(140, -10).fill(windowCol).stroke({ color: strokeColor, width: 1 });

  // ── Flag on keep ──
  g.line(0, -100, 0, -155).stroke({ color: strokeColor, width: 3 });
  g.polygon(`0,-155 32,-140 0,-127`).fill('#dc2626').stroke({ color: strokeColor, width: 1.5 });
}

// ── MOUNTAIN (single large) ──────────────────────────────────
export function drawMountain(ctx: DrawContext, x: number, y: number, scale: number = 1.0) {
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#000000';
  const strokeWidth = style.strokeWidth * 0.8;
  const g = svg.group().attr('aria-label', 'env-mountain');
  g.transform({ translate: [x, y], scale });

  // Background peak (lighter)
  g.path(`M -180 60 L -60 -110 L 60 60 Z`).fill('#475569').stroke({ color: strokeColor, width: strokeWidth });
  // Snow cap back
  g.path(`M -60 -110 L -85 -65 L -35 -65 Z`).fill('#f8fafc').stroke({ color: strokeColor, width: 1 });

  // Main peak (darker, in front)
  g.path(`M -80 60 L 30 -140 L 160 60 Z`).fill('#334155').stroke({ color: strokeColor, width: strokeWidth });
  // Snow cap main
  g.path(`M 30 -140 L 0 -85 L 60 -85 Z`).fill('#f8fafc').stroke({ color: strokeColor, width: 1 });

  // Third smaller peak right
  g.path(`M 100 60 L 195 -80 L 290 60 Z`).fill('#3f5570').stroke({ color: strokeColor, width: strokeWidth });
  g.path(`M 195 -80 L 175 -45 L 215 -45 Z`).fill('#f8fafc').stroke({ color: strokeColor, width: 1 });
}

// ── CLOUD ────────────────────────────────────────────────────
export function drawCloud(ctx: DrawContext, x: number, y: number, scale: number = 1.0) {
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#000000';
  const strokeWidth = Math.max(1, style.strokeWidth * 0.7);
  const g = svg.group().attr('aria-label', 'env-cloud');
  g.transform({ translate: [x, y], scale });

  g.ellipse(110, 55).center(0, 0).fill('#f1f5f9').stroke({ color: strokeColor, width: strokeWidth });
  g.ellipse(80, 60).center(-48, -8).fill('#ffffff').stroke({ color: strokeColor, width: strokeWidth });
  g.ellipse(80, 60).center(48, -8).fill('#ffffff').stroke({ color: strokeColor, width: strokeWidth });
  g.ellipse(70, 50).center(0, -22).fill('#ffffff').stroke({ color: strokeColor, width: strokeWidth });
}

// ── BUSH ─────────────────────────────────────────────────────
export function drawBush(ctx: DrawContext, x: number, y: number, scale: number = 1.0) {
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#000000';
  const strokeWidth = Math.max(1.5, style.strokeWidth * 0.8);
  const g = svg.group().attr('aria-label', 'env-bush');
  g.transform({ translate: [x, y], scale });

  g.ellipse(80, 45).center(0, 0).fill('#15803d').stroke({ color: strokeColor, width: strokeWidth });
  g.ellipse(60, 40).center(-30, -5).fill('#16a34a').stroke({ color: strokeColor, width: strokeWidth });
  g.ellipse(60, 40).center(30, -5).fill('#16a34a').stroke({ color: strokeColor, width: strokeWidth });
  g.ellipse(50, 35).center(0, -15).fill('#22c55e').stroke({ color: strokeColor, width: strokeWidth });
}

// ── GRASS TUFT ──────────────────────────────────────────────
export function drawGrass(ctx: DrawContext, x: number, y: number, scale: number = 1.0) {
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#166534';
  const g = svg.group().attr('aria-label', 'env-grass');
  g.transform({ translate: [x, y], scale });

  const blades = [[-15, 0, -10, -28], [-8, 0, -2, -32], [0, 0, 4, -35], [8, 0, 12, -30], [15, 0, 18, -24]];
  for (const [bx1, by1, bx2, by2] of blades) {
    g.line(bx1, by1, bx2, by2).stroke({ color: strokeColor, width: 2.5, cap: 'round' });
  }
}
