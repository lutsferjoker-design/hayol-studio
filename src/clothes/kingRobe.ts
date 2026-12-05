import { DrawContext, SkeletonJoints } from '../core/types';

export function drawKingRobe(
  ctx: DrawContext,
  joints: SkeletonJoints,
  robeColor: string = '#9333ea',
  trimColor: string = '#fef08a'
) {
  if (ctx.detailLevel < 3) return;
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#000000';
  const strokeWidth = style.strokeWidth;

  const g = svg.group().attr('aria-label', 'clothing-king-robe');

  const ls = joints.leftShoulder;
  const rs = joints.rightShoulder;
  const neck = joints.neck;
  const hip = joints.hip;
  const lf = joints.leftFoot;
  const rf = joints.rightFoot;

  const bottomY = Math.max(lf.y, rf.y) + 5;

  // Outer royal gown / mantle extending down to floor
  const robePath = `M ${neck.x - 18} ${neck.y - 2}
    L ${neck.x + 18} ${neck.y - 2}
    L ${rs.x + 22} ${rs.y + 12}
    L ${rf.x + 30} ${bottomY}
    L ${lf.x - 30} ${bottomY}
    L ${ls.x - 22} ${ls.y + 12} Z`;

  g.path(robePath).fill(robeColor).stroke({ color: strokeColor, width: strokeWidth });

  // White/Gold ermine fur collar trim across neck and shoulders
  const furTrim = `M ${neck.x - 24} ${neck.y - 5}
    Q ${neck.x} ${neck.y + 8} ${neck.x + 24} ${neck.y - 5}
    L ${rs.x + 20} ${rs.y + 16}
    Q ${neck.x} ${neck.y + 24} ${ls.x - 20} ${ls.y + 16} Z`;

  g.path(furTrim).fill(trimColor).stroke({ color: strokeColor, width: strokeWidth * 0.9 });

  // Gold sash / belt around waist
  g.rect(36, 8).center(hip.x, hip.y + 2).fill('#eab308').stroke({ color: strokeColor, width: 1.5 });
}

export function drawArmor(
  ctx: DrawContext,
  joints: SkeletonJoints,
  armorColor: string = '#94a3b8'
) {
  if (ctx.detailLevel < 3) return;
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#000000';
  const strokeWidth = style.strokeWidth;

  const g = svg.group().attr('aria-label', 'clothing-armor');

  const ls = joints.leftShoulder;
  const rs = joints.rightShoulder;
  const neck = joints.neck;
  const hip = joints.hip;

  // Metallic Chestplate Cuirass
  const chestPlate = `M ${neck.x - 12} ${neck.y + 2}
    L ${neck.x + 12} ${neck.y + 2}
    L ${rs.x + 10} ${rs.y + 4}
    L ${hip.x + 16} ${hip.y - 2}
    L ${hip.x} ${hip.y + 10}
    L ${hip.x - 16} ${hip.y - 2}
    L ${ls.x - 10} ${ls.y + 4} Z`;

  g.path(chestPlate).fill(armorColor).stroke({ color: strokeColor, width: strokeWidth });

  // Pauldrons (Shoulder guards)
  g.circle(20).center(ls.x - 2, ls.y).fill('#64748b').stroke({ color: strokeColor, width: strokeWidth });
  g.circle(20).center(rs.x + 2, rs.y).fill('#64748b').stroke({ color: strokeColor, width: strokeWidth });

  // Gold emblem on breastplate
  g.polygon(`${hip.x},${neck.y + 18} ${hip.x - 6},${neck.y + 28} ${hip.x + 6},${neck.y + 28}`).fill('#eab308').stroke({ color: strokeColor, width: 1 });
}
