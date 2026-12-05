import { DrawContext, SkeletonJoints } from '../core/types';

export function drawBoots(
  ctx: DrawContext,
  joints: SkeletonJoints,
  color: string = '#78350f'
) {
  if (ctx.detailLevel < 3) return;
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#000000';
  const strokeWidth = style.strokeWidth;

  const g = svg.group().attr('aria-label', 'clothing-boots');

  const lf = joints.leftFoot;
  const rf = joints.rightFoot;
  const lk = joints.leftKnee;
  const rk = joints.rightKnee;

  // Left Boot
  const lbDir = lf.x < lk.x ? -10 : 10;
  const leftBootPath = `M ${lf.x - 7} ${lf.y - 15} L ${lf.x + 7} ${lf.y - 15} L ${lf.x + 7} ${lf.y + 4} L ${lf.x + lbDir} ${lf.y + 4} Q ${lf.x} ${lf.y + 7} ${lf.x - 7} ${lf.y + 4} Z`;
  g.path(leftBootPath).fill(color).stroke({ color: strokeColor, width: strokeWidth });

  // Right Boot
  const rbDir = rf.x > rk.x ? 10 : -10;
  const rightBootPath = `M ${rf.x - 7} ${rf.y - 15} L ${rf.x + 7} ${rf.y - 15} L ${rf.x + 7} ${rf.y + 4} L ${rf.x + rbDir} ${rf.y + 4} Q ${rf.x} ${rf.y + 7} ${rf.x - 7} ${rf.y + 4} Z`;
  g.path(rightBootPath).fill(color).stroke({ color: strokeColor, width: strokeWidth });
}

export function drawCape(
  ctx: DrawContext,
  joints: SkeletonJoints,
  color: string = '#dc2626'
) {
  if (ctx.detailLevel < 3) return;
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#000000';
  const strokeWidth = style.strokeWidth;

  const g = svg.group().attr('aria-label', 'clothing-cape');

  const ls = joints.leftShoulder;
  const rs = joints.rightShoulder;
  const neck = joints.neck;
  const lf = joints.leftFoot;
  const rf = joints.rightFoot;

  const bottomY = Math.max(lf.y, rf.y) + 10;

  // Flowing cape behind back
  const capePath = `M ${neck.x - 12} ${neck.y + 2} 
    Q ${neck.x} ${neck.y - 2} ${neck.x + 12} ${neck.y + 2} 
    L ${rs.x + 15} ${rs.y + 10} 
    Q ${rs.x + 35} ${bottomY - 20} ${rs.x + 40} ${bottomY} 
    Q ${neck.x} ${bottomY + 15} ${ls.x - 40} ${bottomY} 
    Q ${ls.x - 35} ${bottomY - 20} ${ls.x - 15} ${ls.y + 10} Z`;

  g.path(capePath).fill(color).stroke({ color: strokeColor, width: strokeWidth }).back();
}
