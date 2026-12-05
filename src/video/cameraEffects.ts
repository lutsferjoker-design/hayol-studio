// ============================================================================
// CAPCUT-STYLE CAMERA EFFECTS & CINEMATIC TRANSFORMS
// Provides real-time and export-time camera motion:
// - Slow Zoom In (dramatik yaqinlashish)
// - Slow Zoom Out (keng qamrovli uzoqlashish)
// - Pan Right (gorizontal o'ngga panorama)
// - Pan Left (gorizontal chapga panorama)
// - Beat Zoom / Pulse (musiqa zarbiga mos urish)
// - Cinematic Shake (kino kamerasi silkinishi)
// - Static / Normal (turg'un kamera)
// ============================================================================

export type CameraEffectType =
  | 'zoomIn'
  | 'zoomOut'
  | 'panRight'
  | 'panLeft'
  | 'pulse'
  | 'shake'
  | 'static';

export interface CameraEffectConfig {
  id: CameraEffectType;
  name: string;
  icon: string;
  badge: string;
  description: string;
}

export const CAMERA_EFFECTS: CameraEffectConfig[] = [
  {
    id: 'zoomIn',
    name: 'Sekin Yaqinlashish (Zoom In)',
    icon: '🔍',
    badge: 'CapCut Zoom In',
    description: "Markazga tomon silliq yaqinlashib, sahnaga chuqur e'tibor qaratadi.",
  },
  {
    id: 'zoomOut',
    name: 'Sekin Uzoqlashish (Zoom Out)',
    icon: '🔍',
    badge: 'CapCut Zoom Out',
    description: "Yaqin kadr dan uzoqlashib, butun atrof manzarasini ochib beradi.",
  },
  {
    id: 'panRight',
    name: "O'ngga Panorama (Pan Right)",
    icon: '➡️',
    badge: 'Pan Right',
    description: "Kamera chapdan o'ngga qarab silliq suriladi (harakat yo'nalishi).",
  },
  {
    id: 'panLeft',
    name: "Chapga Panorama (Pan Left)",
    icon: '⬅️',
    badge: 'Pan Left',
    description: "Kamera o'ngdan chapga qarab silliq suriladi.",
  },
  {
    id: 'pulse',
    name: 'Zarbali Zoom (Beat Jump)',
    icon: '⚡',
    badge: 'Beat Jump',
    description: 'CapCut uslubidagi ritmik urib turuvchi dinamik yaqinlashish.',
  },
  {
    id: 'shake',
    name: 'Kinematik Silkinish (Shake)',
    icon: '🌊',
    badge: 'Cinema Shake',
    description: "Qo'lda ushlangan haqiqiy kino kamerasi kabi jonli tebranish effekti.",
  },
  {
    id: 'static',
    name: "Turg'un Kamera (Normal)",
    icon: '🎥',
    badge: 'Static',
    description: "Kamera harakatsiz, faqat personajlar va fonning o'zi harakatlanadi.",
  },
];

export interface CameraTransform {
  scale: number;
  translateX: number;
  translateY: number;
  rotation: number;
}

/**
 * Calculates camera transform for a given normalized time progress p in [0, 1]
 */
export function calculateCameraTransform(
  effect: CameraEffectType,
  progress: number,
  width = 1280,
  height = 720
): CameraTransform {
  const p = Math.max(0, Math.min(1, progress));
  const cx = width / 2;
  const cy = height / 2;

  let scale = 1.0;
  let tx = 0;
  let ty = 0;
  let rotation = 0;

  // Smooth quadratic ease-out function
  const easeOut = (t: number) => t * (2 - t);
  const ep = easeOut(p);

  switch (effect) {
    case 'zoomIn': {
      // Scale from 1.0 to 1.30
      scale = 1.0 + 0.30 * ep;
      tx = cx * (1 - scale);
      ty = cy * (1 - scale);
      break;
    }
    case 'zoomOut': {
      // Scale from 1.30 down to 1.0
      scale = 1.30 - 0.30 * ep;
      tx = cx * (1 - scale);
      ty = cy * (1 - scale);
      break;
    }
    case 'panRight': {
      // Enlarge slightly to prevent borders, then shift left
      scale = 1.15;
      const totalShift = width * 0.12;
      tx = cx * (1 - scale) - totalShift * (ep - 0.5);
      ty = cy * (1 - scale);
      break;
    }
    case 'panLeft': {
      scale = 1.15;
      const totalShift = width * 0.12;
      tx = cx * (1 - scale) + totalShift * (ep - 0.5);
      ty = cy * (1 - scale);
      break;
    }
    case 'pulse': {
      // Rhythmic jump/beat
      const beat = Math.abs(Math.sin(p * Math.PI * 4)) * Math.exp(-p * 0.5);
      scale = 1.0 + 0.15 * beat;
      tx = cx * (1 - scale);
      ty = cy * (1 - scale);
      break;
    }
    case 'shake': {
      // Handheld camera shake
      scale = 1.08;
      const shakeX = Math.sin(p * Math.PI * 18) * 8 * (1 - p * 0.2);
      const shakeY = Math.cos(p * Math.PI * 15) * 6 * (1 - p * 0.2);
      rotation = Math.sin(p * Math.PI * 10) * 0.6;
      tx = cx * (1 - scale) + shakeX;
      ty = cy * (1 - scale) + shakeY;
      break;
    }
    case 'static':
    default: {
      // Living cinematic camera breathing: subtle push and micro-sway so scene is never frozen
      scale = 1.0 + 0.025 * Math.sin(p * Math.PI);
      const swayX = Math.sin(p * Math.PI * 2) * 3.5;
      const swayY = Math.cos(p * Math.PI * 1.5) * 1.8;
      tx = cx * (1 - scale) + swayX;
      ty = cy * (1 - scale) + swayY;
      rotation = 0;
      break;
    }
  }

  return { scale, translateX: tx, translateY: ty, rotation };
}

/**
 * Apply camera transform directly to an SVG element or canvas context
 */
export function applyCameraTransformToSVG(
  targetElement: SVGGraphicsElement,
  transform: CameraTransform,
  width = 1280,
  height = 720
): void {
  const cx = width / 2;
  const cy = height / 2;
  const { scale, translateX, translateY, rotation } = transform;

  if (rotation !== 0) {
    targetElement.setAttribute(
      'transform',
      `translate(${translateX.toFixed(2)}, ${translateY.toFixed(2)}) scale(${scale.toFixed(4)}) rotate(${rotation.toFixed(2)} ${cx} ${cy})`
    );
  } else {
    targetElement.setAttribute(
      'transform',
      `translate(${translateX.toFixed(2)}, ${translateY.toFixed(2)}) scale(${scale.toFixed(4)})`
    );
  }
}

