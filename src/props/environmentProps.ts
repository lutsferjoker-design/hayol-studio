import { DrawContext, Point2D } from '../core/types';

export function drawRock(
  ctx: DrawContext,
  x: number,
  y: number,
  width: number = 140,
  height: number = 70
) {
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#000000';
  const strokeWidth = style.strokeWidth;

  const g = svg.group().attr('aria-label', 'prop-rock');

  // Multi-faceted cartoon rock / boulder
  const rockPath = `M ${x - width / 2} ${y + height / 2}
    L ${x - width / 2 + 15} ${y - height / 4}
    L ${x - width / 4} ${y - height / 2}
    L ${x + width / 4} ${y - height / 2 - 5}
    L ${x + width / 2 - 10} ${y - height / 4}
    L ${x + width / 2} ${y + height / 2} Z`;

  g.path(rockPath).fill('#64748b').stroke({ color: strokeColor, width: strokeWidth });

  // Facet shadow highlights
  const facet1 = `M ${x - width / 4} ${y - height / 2} L ${x - 5} ${y + height / 2} L ${x - width / 2 + 15} ${y - height / 4} Z`;
  g.path(facet1).fill('#475569').opacity(0.6);

  const facet2 = `M ${x + width / 4} ${y - height / 2 - 5} L ${x + 20} ${y + height / 2} L ${x + width / 2 - 10} ${y - height / 4} Z`;
  g.path(facet2).fill('#334155').opacity(0.5);
}

export function drawTree(
  ctx: DrawContext,
  x: number,
  y: number,
  scale: number = 1
) {
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#000000';
  const strokeWidth = style.strokeWidth;

  const g = svg.group().attr('aria-label', 'prop-tree');
  g.transform({ translate: [x, y], scale });

  // Trunk
  const trunk = `M -16 0 L -10 -110 L 10 -110 L 16 0 Z`;
  g.path(trunk).fill('#78350f').stroke({ color: strokeColor, width: strokeWidth });

  // Foliage puffs
  g.circle(90).center(0, -160).fill('#15803d').stroke({ color: strokeColor, width: strokeWidth });
  g.circle(75).center(-45, -140).fill('#16a34a').stroke({ color: strokeColor, width: strokeWidth });
  g.circle(75).center(45, -140).fill('#16a34a').stroke({ color: strokeColor, width: strokeWidth });
  g.circle(60).center(0, -195).fill('#22c55e').stroke({ color: strokeColor, width: strokeWidth });
}

export function drawBook(
  ctx: DrawContext,
  pos: Point2D,
  scale: number = 1
) {
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#000000';
  const strokeWidth = style.strokeWidth;

  const g = svg.group().attr('aria-label', 'prop-book');
  g.transform({ translate: [pos.x, pos.y], scale });

  // Open book pages
  const leftPage = `M 0 0 Q -15 -8 -30 -3 L -30 25 Q -15 20 0 28 Z`;
  const rightPage = `M 0 0 Q 15 -8 30 -3 L 30 25 Q 15 20 0 28 Z`;

  g.path(leftPage).fill('#fef08a').stroke({ color: strokeColor, width: strokeWidth });
  g.path(rightPage).fill('#fef08a').stroke({ color: strokeColor, width: strokeWidth });

  // Spine
  g.line(0, 0, 0, 28).stroke({ color: strokeColor, width: 2 });
}

export function drawChair(
  ctx: DrawContext,
  x: number,
  y: number,
  scale: number = 1
) {
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#000000';
  const strokeWidth = style.strokeWidth;

  const g = svg.group().attr('aria-label', 'prop-chair');
  g.transform({ translate: [x, y], scale });

  // Chair Back
  g.rect(40, 50).center(0, -45).fill('#9a3412').stroke({ color: strokeColor, width: strokeWidth });
  // Chair Seat
  g.rect(46, 10).center(0, -15).fill('#7c2d12').stroke({ color: strokeColor, width: strokeWidth });
  // Chair Legs
  g.rect(8, 40).center(-18, 10).fill('#7c2d12').stroke({ color: strokeColor, width: strokeWidth });
  g.rect(8, 40).center(18, 10).fill('#7c2d12').stroke({ color: strokeColor, width: strokeWidth });
}
