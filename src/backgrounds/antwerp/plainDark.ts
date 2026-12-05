// ============================================================================
// PLAIN DARK VIGNETTE BACKGROUND
// Deep navy #0e1726 with soft radial vignette and gentle dust for prop close-ups
// ============================================================================

import { BackgroundDefinition } from '../watts/wattsBackgrounds';

export function getPlainDarkSvg(t = 0): string {
  const motes = [
    { x: 340 + Math.sin(t * 0.7) * 20, y: 220 + ((t * 10) % 350) },
    { x: 920 + Math.cos(t * 0.8) * 25, y: 180 + ((t * 12 + 60) % 350) },
    { x: 450 + Math.sin(t * 1.1 + 1) * 15, y: 320 + ((t * 8 + 140) % 350) },
    { x: 820 + Math.cos(t * 0.9 + 2) * 18, y: 260 + ((t * 11 + 220) % 350) },
  ].map(m => `<circle cx="${m.x}" cy="${m.y}" r="1.6" fill="#38bdf8" opacity="0.3"/>`).join('');

  return `
    <g class="bg-plain-dark">
      <defs>
        <style>
          @keyframes spotlightPulse {
            0%, 100% { opacity: 0.85; transform: scale(1); }
            50% { opacity: 1; transform: scale(1.06); }
          }
          @keyframes bokehParticleFloat1 {
            0% { transform: translateY(0px) translateX(0px); opacity: 0.15; }
            50% { transform: translateY(-45px) translateX(15px); opacity: 0.55; }
            100% { transform: translateY(-90px) translateX(30px); opacity: 0; }
          }
          @keyframes bokehParticleFloat2 {
            0% { transform: translateY(0px) translateX(0px); opacity: 0.1; }
            50% { transform: translateY(-55px) translateX(-20px); opacity: 0.5; }
            100% { transform: translateY(-110px) translateX(-40px); opacity: 0; }
          }
          @keyframes specularShineSweep {
            0% { transform: translateX(-400px) rotate(25deg); opacity: 0; }
            40% { opacity: 0.15; }
            80% { opacity: 0.15; }
            100% { transform: translateX(1600px) rotate(25deg); opacity: 0; }
          }
          .anim-spotlight { animation: spotlightPulse 5s ease-in-out infinite; transform-origin: 640px 360px; }
          .anim-bokeh-1 { animation: bokehParticleFloat1 7s ease-in-out infinite; }
          .anim-bokeh-2 { animation: bokehParticleFloat2 9s ease-in-out infinite 2s; }
          .anim-bokeh-3 { animation: bokehParticleFloat1 8s ease-in-out infinite 4s; }
          .anim-specular { animation: specularShineSweep 8s ease-in-out infinite 1s; }
        </style>
        <radialGradient id="plainDarkVig" cx="50%" cy="50%" r="65%">
          <stop offset="30%" stop-color="#141e30" stop-opacity="0.85"/>
          <stop offset="70%" stop-color="#0e1726" stop-opacity="0.95"/>
          <stop offset="100%" stop-color="#070b13" stop-opacity="1"/>
        </radialGradient>
        <radialGradient id="plainSpotlight" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.22"/>
          <stop offset="60%" stop-color="#1e293b" stop-opacity="0.05"/>
          <stop offset="100%" stop-color="#0e1726" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="1280" height="720" fill="url(#plainDarkVig)"/>
      <ellipse class="anim-spotlight" cx="640" cy="360" rx="380" ry="240" fill="url(#plainSpotlight)"/>
      
      <!-- Subtle Diagonal Specular Gleam Sweep across screen -->
      <g pointer-events="none">
        <rect class="anim-specular" x="0" y="-200" width="120" height="1100" fill="#38bdf8" />
      </g>

      <!-- Floating Bokeh Dust motes -->
      <g pointer-events="none">
        <circle class="anim-bokeh-1" cx="420" cy="460" r="2.8" fill="#38bdf8" />
        <circle class="anim-bokeh-2" cx="840" cy="480" r="3.2" fill="#38bdf8" />
        <circle class="anim-bokeh-3" cx="580" cy="520" r="2.2" fill="#93c5fd" />
        <circle class="anim-bokeh-1" cx="720" cy="440" r="2.5" fill="#67e8f9" />
      </g>
      <g class="ambient-dark-particles" pointer-events="none">
        ${motes}
      </g>
    </g>
  `;
}

export const plainDark: BackgroundDefinition = {
  id: 'plain_dark',
  name: 'Plain Dark Insert Background',
  render: (t = 0) => getPlainDarkSvg(t),
};
