import { DrawContext, Point2D } from '../core/types';

export function drawSword(
  ctx: DrawContext,
  handPos: Point2D,
  angleDeg: number = -45,
  scale: number = 1
) {
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#000000';
  const strokeWidth = style.strokeWidth;

  const g = svg.group().attr('aria-label', 'prop-sword');
  g.transform({ translate: [handPos.x, handPos.y], rotate: angleDeg, scale });

  // Blade
  const bladePath = `M -3 0 L -3 -65 L 0 -78 L 3 -65 L 3 0 Z`;
  g.path(bladePath).fill('#cbd5e1').stroke({ color: strokeColor, width: strokeWidth });

  // Blade centerline
  g.line(0, -5, 0, -68).stroke({ color: strokeColor, width: 1 });

  // Crossguard
  g.rect(26, 6).center(0, 0).fill('#eab308').stroke({ color: strokeColor, width: strokeWidth });

  // Hilt handle
  g.rect(6, 16).center(0, 10).fill('#78350f').stroke({ color: strokeColor, width: 1 });

  // Pommel
  g.circle(10).center(0, 18).fill('#eab308').stroke({ color: strokeColor, width: 1 });
}

export function drawSpear(
  ctx: DrawContext,
  handPos: Point2D,
  angleDeg: number = 0,
  scale: number = 1
) {
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#000000';
  const strokeWidth = style.strokeWidth;

  const g = svg.group().attr('aria-label', 'prop-spear');
  g.transform({ translate: [handPos.x, handPos.y], rotate: angleDeg, scale });

  // Long Wooden Shaft
  g.rect(6, 160).center(0, 0).fill('#78350f').stroke({ color: strokeColor, width: strokeWidth });

  // Metallic Spearhead
  const spearHead = `M -8 -80 L 0 -115 L 8 -80 L 4 -75 L -4 -75 Z`;
  g.path(spearHead).fill('#94a3b8').stroke({ color: strokeColor, width: strokeWidth });

  // Red tassel ribbon
  g.path(`M -3 -75 Q -15 -65 -8 -50`).fill('none').stroke({ color: '#dc2626', width: 3 });
  g.path(`M 3 -75 Q 15 -65 8 -50`).fill('none').stroke({ color: '#dc2626', width: 3 });
}

export function drawShield(
  ctx: DrawContext,
  handPos: Point2D,
  angleDeg: number = 0,
  scale: number = 1
) {
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#000000';
  const strokeWidth = style.strokeWidth;

  const g = svg.group().attr('aria-label', 'prop-shield');
  g.transform({ translate: [handPos.x, handPos.y], rotate: angleDeg, scale });

  // Knight Heater Shield
  const shieldPath = `M -22 -25 L 22 -25 L 22 5 Q 22 35 0 50 Q -22 35 -22 5 Z`;
  g.path(shieldPath).fill('#2563eb').stroke({ color: strokeColor, width: strokeWidth + 0.5 });

  // Shield Emblem Cross
  g.rect(8, 65).center(0, 10).fill('#fef08a').stroke({ color: strokeColor, width: 1 });
  g.rect(40, 8).center(0, -5).fill('#fef08a').stroke({ color: strokeColor, width: 1 });
}
