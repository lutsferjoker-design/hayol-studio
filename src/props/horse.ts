import { DrawContext } from '../core/types';

export function drawHorse(
  ctx: DrawContext,
  x: number,
  y: number,
  scale: number = 1,
  color: string = '#854d0e',
  maneColor: string = '#451a03'
) {
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#000000';
  const strokeWidth = style.strokeWidth;

  const g = svg.group().attr('aria-label', 'prop-horse');
  g.transform({ translate: [x, y], scale });

  // 1. Tail (Behind body)
  const tailPath = `M -65 10 Q -95 20 -85 55 Q -75 65 -60 40 Z`;
  g.path(tailPath).fill(maneColor).stroke({ color: strokeColor, width: strokeWidth });

  // 2. Back Legs
  g.rect(14, 65).center(-45, 55).fill(color).stroke({ color: strokeColor, width: strokeWidth });
  g.rect(14, 65).center(35, 55).fill(color).stroke({ color: strokeColor, width: strokeWidth });
  // Hooves
  g.rect(16, 12).center(-45, 83).fill('#1e293b').stroke({ color: strokeColor, width: 1 });
  g.rect(16, 12).center(35, 83).fill('#1e293b').stroke({ color: strokeColor, width: 1 });

  // 3. Horse Main Body
  const bodyPath = `M -65 0 Q -65 -20 -30 -20 L 30 -20 Q 60 -20 65 10 L 65 30 Q 60 45 30 45 L -30 45 Q -65 45 -65 20 Z`;
  g.path(bodyPath).fill(color).stroke({ color: strokeColor, width: strokeWidth });

  // 4. Front Legs (Foreground)
  g.rect(14, 65).center(-25, 60).fill(color).stroke({ color: strokeColor, width: strokeWidth });
  g.rect(14, 65).center(50, 60).fill(color).stroke({ color: strokeColor, width: strokeWidth });
  g.rect(16, 12).center(-25, 88).fill('#1e293b').stroke({ color: strokeColor, width: 1 });
  g.rect(16, 12).center(50, 88).fill('#1e293b').stroke({ color: strokeColor, width: 1 });

  // 5. Neck & Head
  const neckPath = `M 25 -15 L 60 -75 L 85 -75 Q 98 -75 105 -60 Q 110 -45 95 -40 L 55 10 Z`;
  g.path(neckPath).fill(color).stroke({ color: strokeColor, width: strokeWidth });

  // Snout & Muzzle
  g.ellipse(14, 10).center(95, -50).fill('#a16207').stroke({ color: strokeColor, width: 1 });
  // Nostril
  g.circle(2.5).center(100, -50).fill(strokeColor);
  // Eye
  g.circle(4).center(78, -65).fill('#ffffff').stroke({ color: strokeColor, width: 1 });
  g.circle(2).center(79, -65).fill(strokeColor);

  // Ears
  g.polygon(`60,-75 66,-92 74,-77`).fill(color).stroke({ color: strokeColor, width: strokeWidth });

  // Mane
  const manePath = `M 58 -75 Q 48 -50 45 -25 Q 38 -10 25 -15 Q 40 -40 50 -70 Z`;
  g.path(manePath).fill(maneColor).stroke({ color: strokeColor, width: 1 });

  // 6. Saddle & Stirrups
  // Red/Gold Saddle blanket
  g.rect(48, 30).center(0, -5).fill('#dc2626').stroke({ color: strokeColor, width: strokeWidth });
  g.rect(36, 20).center(0, -5).fill('#7f1d1d').stroke({ color: strokeColor, width: 1 });
  // Leather girth strap
  g.line(0, 5, 0, 45).stroke({ color: '#451a03', width: 3 });

  // 7. Reins & Bridle
  g.path(`M 92 -55 L 75 -65 L 50 -10 Q 20 -20 0 -5`).fill('none').stroke({ color: '#451a03', width: 2 });
}
