import { DrawContext, Point2D } from '../core/types';

export function drawFlask(
  ctx: DrawContext,
  pos: Point2D,
  color: string = '#10b981',
  scale: number = 1
) {
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#000000';
  const strokeWidth = style.strokeWidth;

  const g = svg.group().attr('aria-label', 'prop-flask');
  g.transform({ translate: [pos.x, pos.y], scale });

  // Erlenmeyer Flask Glass Body
  const glassPath = `M -6 -18 L 6 -18 L 6 -8 L 16 14 Q 18 20 10 20 L -10 20 Q -18 20 -16 14 L -6 -8 Z`;
  g.path(glassPath).fill('rgba(255,255,255,0.7)').stroke({ color: strokeColor, width: strokeWidth });

  // Rim top
  g.rect(14, 4).center(0, -18).fill('#ffffff').stroke({ color: strokeColor, width: 1 });

  // Chemical Liquid fill
  const liquidPath = `M -10 6 L 10 6 L 14 14 Q 18 20 10 20 L -10 20 Q -18 20 -14 14 Z`;
  g.path(liquidPath).fill(color).opacity(0.85);

  // Bubbles
  g.circle(3).center(-3, 0).fill('#ffffff').opacity(0.8);
  g.circle(2).center(4, -4).fill('#ffffff').opacity(0.8);
  g.circle(2.5).center(1, -12).fill('#ffffff').opacity(0.8);
}

export function drawTestTube(
  ctx: DrawContext,
  pos: Point2D,
  color: string = '#ec4899',
  scale: number = 1
) {
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#000000';
  const strokeWidth = style.strokeWidth;

  const g = svg.group().attr('aria-label', 'prop-testtube');
  g.transform({ translate: [pos.x, pos.y], scale });

  // Test tube body
  const tubePath = `M -4 -16 L 4 -16 L 4 10 Q 4 16 0 16 Q -4 16 -4 10 Z`;
  g.path(tubePath).fill('rgba(255,255,255,0.8)').stroke({ color: strokeColor, width: strokeWidth });

  // Liquid
  const liquidPath = `M -3.5 -2 L 3.5 -2 L 3.5 10 Q 3.5 15 0 15 Q -3.5 15 -3.5 10 Z`;
  g.path(liquidPath).fill(color).opacity(0.9);

  // Rim
  g.rect(10, 3).center(0, -16).fill('#ffffff').stroke({ color: strokeColor, width: 1 });
}

export function drawTable(
  ctx: DrawContext,
  x: number,
  y: number,
  width: number = 320,
  height: number = 90
) {
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#000000';
  const strokeWidth = style.strokeWidth;

  const g = svg.group().attr('aria-label', 'prop-table');

  // Table top surface
  g.rect(width, 18).center(x, y).fill('#b45309').stroke({ color: strokeColor, width: strokeWidth });

  // Table Legs
  const legW = 16;
  const legH = height - 18;
  const legY = y + 9 + legH / 2;

  g.rect(legW, legH).center(x - width / 2 + 25, legY).fill('#78350f').stroke({ color: strokeColor, width: strokeWidth });
  g.rect(legW, legH).center(x + width / 2 - 25, legY).fill('#78350f').stroke({ color: strokeColor, width: strokeWidth });

  // Leg stretch beam
  g.rect(width - 50, 10).center(x, legY - 10).fill('#78350f').stroke({ color: strokeColor, width: 1 });
}
