import { DrawContext, SkeletonJoints } from '../core/types';

export function drawHelmet(
  ctx: DrawContext,
  joints: SkeletonJoints,
  headRadius: number,
  color: string = '#64748b'
) {
  if (ctx.detailLevel < 3) return;
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#000000';
  const strokeWidth = style.strokeWidth;

  const g = svg.group().attr('aria-label', 'clothing-helmet');

  const head = joints.head;
  const cx = head.x;
  const cy = head.y;

  // Knight Helmet Dome
  const helmetDome = `M ${cx - headRadius - 4} ${cy + 2}
    Q ${cx - headRadius - 4} ${cy - headRadius - 10} ${cx} ${cy - headRadius - 14}
    Q ${cx + headRadius + 4} ${cy - headRadius - 10} ${cx + headRadius + 4} ${cy + 2} Z`;

  g.path(helmetDome).fill(color).stroke({ color: strokeColor, width: strokeWidth });

  // Visor slot
  g.rect(headRadius * 1.8, 6).center(cx, cy - 2).fill('#0f172a').stroke({ color: strokeColor, width: 1.5 });

  // Plume crest on top
  g.path(`M ${cx - 4} ${cy - headRadius - 14} Q ${cx - 15} ${cy - headRadius - 32} ${cx} ${cy - headRadius - 35} Q ${cx + 15} ${cy - headRadius - 32} ${cx + 4} ${cy - headRadius - 14}`).fill('#dc2626').stroke({ color: strokeColor, width: 1.5 });
}

export function drawLabCoat(
  ctx: DrawContext,
  joints: SkeletonJoints,
  color: string = '#f8fafc'
) {
  if (ctx.detailLevel < 3) return;
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#000000';
  const strokeWidth = style.strokeWidth;

  const g = svg.group().attr('aria-label', 'clothing-labcoat');

  const ls = joints.leftShoulder;
  const rs = joints.rightShoulder;
  const neck = joints.neck;
  const hip = joints.hip;
  const lk = joints.leftKnee;
  const rk = joints.rightKnee;
  const le = joints.leftElbow;
  const re = joints.rightElbow;

  // Lab coat body extending down past knees
  const coatBody = `M ${neck.x - 8} ${neck.y + 2}
    L ${rs.x + 8} ${rs.y}
    L ${rk.x + 18} ${rk.y + 10}
    L ${hip.x + 4} ${hip.y + 25}
    L ${hip.x - 4} ${hip.y + 25}
    L ${lk.x - 18} ${lk.y + 10}
    L ${ls.x - 8} ${ls.y} Z`;

  g.path(coatBody).fill(color).stroke({ color: strokeColor, width: strokeWidth });

  // Collar V lapel
  g.path(`M ${neck.x - 12} ${neck.y} L ${hip.x} ${hip.y - 15} L ${neck.x + 12} ${neck.y}`).fill('none').stroke({ color: strokeColor, width: strokeWidth });

  // Sleeves
  g.path(`M ${ls.x - 6} ${ls.y} L ${le.x - 6} ${le.y} L ${le.x + 6} ${le.y} L ${ls.x + 6} ${ls.y} Z`).fill(color).stroke({ color: strokeColor, width: strokeWidth });
  g.path(`M ${rs.x - 6} ${rs.y} L ${re.x - 6} ${re.y} L ${re.x + 6} ${re.y} L ${rs.x + 6} ${rs.y} Z`).fill(color).stroke({ color: strokeColor, width: strokeWidth });

  // Pocket & buttons
  g.circle(3).center(hip.x, hip.y - 5).fill(strokeColor);
  g.circle(3).center(hip.x, hip.y + 8).fill(strokeColor);
  g.rect(12, 10).center(hip.x - 12, hip.y + 12).fill(color).stroke({ color: strokeColor, width: 1 });
}
