import { Resvg } from '@resvg/resvg-js';
import fs from 'fs';

function renderRatSvg(x, y, scale = 1, flipX = false, t = 0, variant = 0) {
  const flip = flipX ? -1 : 1;
  const tailSway1 = Math.sin(t * 4.2 + variant) * 9;
  const tailSway2 = Math.cos(t * 3.8 + variant) * 11;
  const headBob = Math.sin(t * 7 + variant) * 2;
  const whiskerTwitch = Math.sin(t * 16 + variant) * 1.5;
  const sniffY = Math.sin(t * 12 + variant) * 1.2;

  let poseTransform = '';
  let extraSvg = '';

  if (variant === 0) {
    // Scamper movement
    const dx = Math.sin(t * 1.5) * 30;
    const dy = -Math.abs(Math.sin(t * 6.0)) * 2.5;
    poseTransform = `translate(${dx.toFixed(1)} ${dy.toFixed(1)})`;
  } else if (variant === 2) {
    // Upright alert stance
    poseTransform = `rotate(-28 0 8) translate(0 -4)`;
  }

  return `
    <g transform="translate(${x} ${y}) scale(${scale * flip} ${scale}) ${poseTransform}" pointer-events="none">
      <!-- Rat Shadow -->
      <ellipse cx="0" cy="9" rx="16" ry="3.5" fill="#000000" opacity="0.65" />
      
      <!-- Long Curling Tail -->
      <path d="M -13 3 Q -24 ${-1 + tailSway1.toFixed(1)} -35 ${4 + tailSway2.toFixed(1)} T -46 ${-2 - tailSway1.toFixed(1)}" 
            fill="none" stroke="#f472b6" stroke-width="2.4" stroke-linecap="round" opacity="0.85" />
      <path d="M -13 3 Q -24 ${-1 + tailSway1.toFixed(1)} -35 ${4 + tailSway2.toFixed(1)} T -46 ${-2 - tailSway1.toFixed(1)}" 
            fill="none" stroke="#78716c" stroke-width="1.2" stroke-linecap="round" opacity="0.4" />

      <!-- Back Feet -->
      <ellipse cx="-8" cy="8" rx="5" ry="2.5" fill="#29221d" />
      <ellipse cx="-7" cy="8" rx="2.5" ry="1.5" fill="#fda4af" />

      <!-- Hunched Furry Body -->
      <path d="M -14 4 Q -16 -8 -4 -10 Q 8 -11 12 -2 Q 13 4 8 7 Q -4 9 -14 4 Z" fill="#3f342d" stroke="#1c1612" stroke-width="1.2" />
      <!-- Subtle belly highlight -->
      <ellipse cx="-1" cy="2" rx="9" ry="4.5" fill="#4d4037" opacity="0.75" />

      <!-- Front Paws -->
      <ellipse cx="9" cy="7" rx="3.5" ry="2" fill="#fda4af" stroke="#be185d" stroke-width="0.5" />
      <ellipse cx="6" cy="7.5" rx="3" ry="1.8" fill="#fda4af" opacity="0.9" />

      <!-- Head & Snout (Animated Bob) -->
      <g transform="translate(10 -3) rotate(${headBob.toFixed(1)} 0 0)">
        <!-- Head base -->
        <path d="M 0 -5 L 14 ${sniffY.toFixed(1)} L 0 5 Z" fill="#4a3e36" stroke="#1c1612" stroke-width="1" />
        <!-- Pink Nose -->
        <circle cx="14.5" cy="${sniffY.toFixed(1)}" r="1.6" fill="#f472b6" />
        <circle cx="14.5" cy="${sniffY.toFixed(1)}" r="0.8" fill="#ffffff" opacity="0.6" />

        <!-- Beady Black Eye with specular shine -->
        <circle cx="5" cy="-2.5" r="1.8" fill="#090605" />
        <circle cx="5.6" cy="-3.1" r="0.6" fill="#ffffff" />

        <!-- Translucent Pink Ears -->
        <ellipse cx="1" cy="-7" rx="3.5" ry="5" fill="#fda4af" stroke="#3f342d" stroke-width="1" transform="rotate(-18 1 -7)" />
        <ellipse cx="1" cy="-7" rx="2.2" ry="3.5" fill="#e11d48" opacity="0.35" transform="rotate(-18 1 -7)" />

        <!-- Twitching Whiskers -->
        <line x1="12" y1="${sniffY - 0.5}" x2="22" y2="${sniffY - 4 + whiskerTwitch}" stroke="#e2e8f0" stroke-width="0.7" opacity="0.75" />
        <line x1="13" y1="${sniffY + 0.5}" x2="23" y2="${sniffY + 4 - whiskerTwitch}" stroke="#e2e8f0" stroke-width="0.7" opacity="0.75" />
        <line x1="11" y1="${sniffY}" x2="21" y2="${sniffY + whiskerTwitch * 0.5}" stroke="#cbd5e1" stroke-width="0.6" opacity="0.6" />
      </g>
    </g>
  `;
}

console.log('Rat SVG generated successfully, length:', renderRatSvg(100, 100, 1, false, 1.0, 0).length);

