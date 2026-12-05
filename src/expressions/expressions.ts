import { DrawContext, ExpressionType, Point2D } from '../core/types';

export function drawExpression(
  ctx: DrawContext,
  headCenter: Point2D,
  headRadius: number,
  expression: ExpressionType
) {
  if (ctx.detailLevel < 2) return; // Level 1 is pure basic stickman without face details

  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#000000';
  const strokeWidth = Math.max(1.5, style.strokeWidth * 0.7);

  // Group for face
  const faceGroup = svg.group().attr('aria-label', `face-${expression}`);

  const cx = headCenter.x;
  const cy = headCenter.y;
  const eyeOffset = headRadius * 0.35;
  const eyeY = cy - headRadius * 0.1;
  const browY = eyeY - headRadius * 0.28;
  const mouthY = cy + headRadius * 0.35;

  const leftEyeX = cx - eyeOffset;
  const rightEyeX = cx + eyeOffset;

  // Render based on expression type
  switch (expression) {
    case 'happy': {
      // Curved smiling eyes ^ ^
      const pathLeft = `M ${leftEyeX - 4} ${eyeY + 2} Q ${leftEyeX} ${eyeY - 5} ${leftEyeX + 4} ${eyeY + 2}`;
      const pathRight = `M ${rightEyeX - 4} ${eyeY + 2} Q ${rightEyeX} ${eyeY - 5} ${rightEyeX + 4} ${eyeY + 2}`;
      faceGroup.path(pathLeft).fill('none').stroke({ color: strokeColor, width: strokeWidth, cap: 'round' });
      faceGroup.path(pathRight).fill('none').stroke({ color: strokeColor, width: strokeWidth, cap: 'round' });

      // Eyebrows
      faceGroup.path(`M ${leftEyeX - 5} ${browY} Q ${leftEyeX} ${browY - 3} ${leftEyeX + 5} ${browY}`).fill('none').stroke({ color: strokeColor, width: strokeWidth });
      faceGroup.path(`M ${rightEyeX - 5} ${browY} Q ${rightEyeX} ${browY - 3} ${rightEyeX + 5} ${browY}`).fill('none').stroke({ color: strokeColor, width: strokeWidth });

      // Big smile
      const mouth = `M ${cx - 8} ${mouthY - 2} Q ${cx} ${mouthY + 8} ${cx + 8} ${mouthY - 2}`;
      faceGroup.path(mouth).fill('none').stroke({ color: strokeColor, width: strokeWidth, cap: 'round' });
      break;
    }

    case 'laughing': {
      // Squinting eyes > <
      faceGroup.path(`M ${leftEyeX - 4} ${eyeY - 3} L ${leftEyeX + 3} ${eyeY} L ${leftEyeX - 4} ${eyeY + 3}`).fill('none').stroke({ color: strokeColor, width: strokeWidth });
      faceGroup.path(`M ${rightEyeX + 4} ${eyeY - 3} L ${rightEyeX - 3} ${eyeY} L ${rightEyeX + 4} ${eyeY + 3}`).fill('none').stroke({ color: strokeColor, width: strokeWidth });

      // Open happy mouth D
      const openMouth = `M ${cx - 8} ${mouthY - 2} Q ${cx} ${mouthY + 12} ${cx + 8} ${mouthY - 2} Z`;
      faceGroup.path(openMouth).fill(strokeColor).stroke({ color: strokeColor, width: strokeWidth });
      break;
    }

    case 'sad': {
      // Sad dot eyes
      faceGroup.circle(4).center(leftEyeX, eyeY).fill(strokeColor);
      faceGroup.circle(4).center(rightEyeX, eyeY).fill(strokeColor);

      // Downward eyebrows / \
      faceGroup.line(leftEyeX - 6, browY - 3, leftEyeX + 4, browY + 2).stroke({ color: strokeColor, width: strokeWidth, cap: 'round' });
      faceGroup.line(rightEyeX - 4, browY + 2, rightEyeX + 6, browY - 3).stroke({ color: strokeColor, width: strokeWidth, cap: 'round' });

      // Downward mouth
      const sadMouth = `M ${cx - 8} ${mouthY + 4} Q ${cx} ${mouthY - 4} ${cx + 8} ${mouthY + 4}`;
      faceGroup.path(sadMouth).fill('none').stroke({ color: strokeColor, width: strokeWidth, cap: 'round' });

      // Teardrop
      if (ctx.detailLevel >= 3) {
        faceGroup.path(`M ${leftEyeX - 6} ${eyeY + 4} Q ${leftEyeX - 8} ${eyeY + 10} ${leftEyeX - 6} ${eyeY + 12} Q ${leftEyeX - 4} ${eyeY + 10} ${leftEyeX - 6} ${eyeY + 4}`).fill('#38bdf8').stroke({ color: '#0284c7', width: 1 });
      }
      break;
    }

    case 'angry': {
      // Slanted dot eyes
      faceGroup.circle(4).center(leftEyeX, eyeY).fill(strokeColor);
      faceGroup.circle(4).center(rightEyeX, eyeY).fill(strokeColor);

      // Sharp inner slanted eyebrows \ /
      faceGroup.line(leftEyeX - 6, browY + 3, leftEyeX + 5, browY - 4).stroke({ color: strokeColor, width: strokeWidth + 0.5, cap: 'round' });
      faceGroup.line(rightEyeX - 5, browY - 4, rightEyeX + 6, browY + 3).stroke({ color: strokeColor, width: strokeWidth + 0.5, cap: 'round' });

      // Grimacing mouth
      faceGroup.line(cx - 8, mouthY + 2, cx + 8, mouthY - 2).stroke({ color: strokeColor, width: strokeWidth + 0.5, cap: 'round' });
      break;
    }

    case 'scared': {
      // Wide open pupils
      faceGroup.circle(7).center(leftEyeX, eyeY).fill('#ffffff').stroke({ color: strokeColor, width: 1.5 });
      faceGroup.circle(3).center(leftEyeX, eyeY).fill(strokeColor);
      faceGroup.circle(7).center(rightEyeX, eyeY).fill('#ffffff').stroke({ color: strokeColor, width: 1.5 });
      faceGroup.circle(3).center(rightEyeX, eyeY).fill(strokeColor);

      // Raised worry eyebrows
      faceGroup.path(`M ${leftEyeX - 5} ${browY - 3} Q ${leftEyeX} ${browY - 6} ${leftEyeX + 5} ${browY - 2}`).fill('none').stroke({ color: strokeColor, width: strokeWidth });
      faceGroup.path(`M ${rightEyeX - 5} ${browY - 2} Q ${rightEyeX} ${browY - 6} ${rightEyeX + 5} ${browY - 3}`).fill('none').stroke({ color: strokeColor, width: strokeWidth });

      // Squiggly mouth
      const squiggly = `M ${cx - 7} ${mouthY} Q ${cx - 3} ${mouthY - 3} ${cx} ${mouthY + 2} Q ${cx + 4} ${mouthY - 2} ${cx + 7} ${mouthY + 1}`;
      faceGroup.path(squiggly).fill('none').stroke({ color: strokeColor, width: strokeWidth });
      break;
    }

    case 'surprised': {
      // Big circle eyes
      faceGroup.circle(8).center(leftEyeX, eyeY).fill('#ffffff').stroke({ color: strokeColor, width: 1.5 });
      faceGroup.circle(3).center(leftEyeX, eyeY).fill(strokeColor);
      faceGroup.circle(8).center(rightEyeX, eyeY).fill('#ffffff').stroke({ color: strokeColor, width: 1.5 });
      faceGroup.circle(3).center(rightEyeX, eyeY).fill(strokeColor);

      // High eyebrows
      faceGroup.line(leftEyeX - 5, browY - 5, leftEyeX + 5, browY - 5).stroke({ color: strokeColor, width: strokeWidth });
      faceGroup.line(rightEyeX - 5, browY - 5, rightEyeX + 5, browY - 5).stroke({ color: strokeColor, width: strokeWidth });

      // Open O mouth
      faceGroup.ellipse(7, 10).center(cx, mouthY + 2).fill('#ffffff').stroke({ color: strokeColor, width: strokeWidth });
      break;
    }

    case 'confident': {
      // Cool eyes (one wink or raised brow)
      faceGroup.circle(4).center(leftEyeX, eyeY).fill(strokeColor);
      // Right eye wink path
      faceGroup.path(`M ${rightEyeX - 4} ${eyeY} Q ${rightEyeX} ${eyeY - 4} ${rightEyeX + 4} ${eyeY}`).fill('none').stroke({ color: strokeColor, width: strokeWidth });

      // One eyebrow raised high
      faceGroup.line(leftEyeX - 5, browY, leftEyeX + 5, browY).stroke({ color: strokeColor, width: strokeWidth });
      faceGroup.line(rightEyeX - 5, browY - 5, rightEyeX + 5, browY - 8).stroke({ color: strokeColor, width: strokeWidth });

      // Smirk
      const smirk = `M ${cx - 6} ${mouthY + 2} Q ${cx + 2} ${mouthY + 4} ${cx + 8} ${mouthY - 3}`;
      faceGroup.path(smirk).fill('none').stroke({ color: strokeColor, width: strokeWidth, cap: 'round' });
      break;
    }

    case 'neutral':
    default: {
      // Standard dot eyes
      faceGroup.circle(4).center(leftEyeX, eyeY).fill(strokeColor);
      faceGroup.circle(4).center(rightEyeX, eyeY).fill(strokeColor);

      // Flat eyebrows
      faceGroup.line(leftEyeX - 5, browY, leftEyeX + 5, browY).stroke({ color: strokeColor, width: strokeWidth });
      faceGroup.line(rightEyeX - 5, browY, rightEyeX + 5, browY).stroke({ color: strokeColor, width: strokeWidth });

      // Straight mouth
      faceGroup.line(cx - 6, mouthY, cx + 6, mouthY).stroke({ color: strokeColor, width: strokeWidth, cap: 'round' });
      break;
    }
  }
}
