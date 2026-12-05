import { DrawContext, Point2D } from '../core/types';

export function drawCrown(
  ctx: DrawContext,
  headPos: Point2D,
  headRadius: number,
  scale: number = 1
) {
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#000000';
  const strokeWidth = style.strokeWidth;

  const g = svg.group().attr('aria-label', 'prop-crown');
  const crownY = headPos.y - headRadius * 0.85;

  g.transform({ translate: [headPos.x, crownY], scale });

  // Golden Crown standard 5 peaks
  const crownPath = `M -20 0 
    L -24 -24 L -12 -12 L 0 -28 L 12 -12 L 24 -24 L 20 0 Z`;

  g.path(crownPath).fill('#eab308').stroke({ color: strokeColor, width: strokeWidth });

  // Crown base band
  g.rect(42, 6).center(0, 0).fill('#ca8a04').stroke({ color: strokeColor, width: 1 });

  // Jewels / gems on peaks
  g.circle(5).center(-24, -24).fill('#dc2626').stroke({ color: strokeColor, width: 1 });
  g.circle(6).center(0, -28).fill('#2563eb').stroke({ color: strokeColor, width: 1 });
  g.circle(5).center(24, -24).fill('#dc2626').stroke({ color: strokeColor, width: 1 });
}
