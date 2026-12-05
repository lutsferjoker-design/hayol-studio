import { DrawContext, SkeletonJoints } from '../core/types';

export function drawShirt(
  ctx: DrawContext,
  joints: SkeletonJoints,
  color: string = '#3b82f6'
) {
  if (ctx.detailLevel < 3) return;
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#000000';
  const strokeWidth = style.strokeWidth;

  const g = svg.group().attr('aria-label', 'clothing-shirt');

  const ls = joints.leftShoulder;
  const rs = joints.rightShoulder;
  const neck = joints.neck;
  const hip = joints.hip;
  const le = joints.leftElbow;
  const re = joints.rightElbow;

  // Torso shirt polygon path
  const bodyPath = `M ${neck.x} ${neck.y + 4} L ${rs.x + 6} ${rs.y} L ${hip.x + 16} ${hip.y + 5} L ${hip.x - 16} ${hip.y + 5} L ${ls.x - 6} ${ls.y} Z`;

  g.path(bodyPath).fill(color).stroke({ color: strokeColor, width: strokeWidth });

  // Left sleeve
  const sleeveLeft = `M ${ls.x - 6} ${ls.y} L ${le.x - 5} ${le.y} L ${le.x + 5} ${le.y} L ${neck.x - 8} ${neck.y + 10} Z`;
  g.path(sleeveLeft).fill(color).stroke({ color: strokeColor, width: strokeWidth * 0.8 });

  // Right sleeve
  const sleeveRight = `M ${rs.x + 6} ${rs.y} L ${re.x + 5} ${re.y} L ${re.x - 5} ${re.y} L ${neck.x + 8} ${neck.y + 10} Z`;
  g.path(sleeveRight).fill(color).stroke({ color: strokeColor, width: strokeWidth * 0.8 });
}

export function drawPants(
  ctx: DrawContext,
  joints: SkeletonJoints,
  color: string = '#1e293b'
) {
  if (ctx.detailLevel < 3) return;
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#000000';
  const strokeWidth = style.strokeWidth;

  const g = svg.group().attr('aria-label', 'clothing-pants');

  const hip = joints.hip;
  const lk = joints.leftKnee;
  const rk = joints.rightKnee;
  const lf = joints.leftFoot;
  const rf = joints.rightFoot;

  // Left leg pant sleeve
  const leftLeg = `M ${hip.x - 14} ${hip.y} L ${lk.x - 8} ${lk.y} L ${lf.x - 7} ${lf.y - 5} L ${lf.x + 5} ${lf.y - 5} L ${lk.x + 4} ${lk.y} L ${hip.x} ${hip.y + 10} Z`;
  g.path(leftLeg).fill(color).stroke({ color: strokeColor, width: strokeWidth });

  // Right leg pant sleeve
  const rightLeg = `M ${hip.x + 14} ${hip.y} L ${rk.x + 8} ${rk.y} L ${rf.x + 7} ${rf.y - 5} L ${rf.x - 5} ${rf.y - 5} L ${rk.x - 4} ${rk.y} L ${hip.x} ${hip.y + 10} Z`;
  g.path(rightLeg).fill(color).stroke({ color: strokeColor, width: strokeWidth });
}
