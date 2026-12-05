// ============================================================================
// TURIN GANG HIDEOUT
// Apartment lair, hanging bare bulb, blueprint planning table, PC screen glow
// ============================================================================

import { BackgroundDefinition } from '../watts/wattsBackgrounds';

export function getGangHideoutSvg(t = 0): string {
  // Hanging bare bulb dramatic pendulum swing (visible 8.5° swing amplitude)
  const bulbAngle = (Math.sin(t * 1.5) * 8.5).toFixed(2);
  const bulbGlowRadius = (22 + 4 * Math.sin(t * 3.2)).toFixed(1);
  const bulbAuraRadius = (44 + 6 * Math.sin(t * 3.2)).toFixed(1);
  const filamentOp = (0.85 + 0.15 * Math.sin(t * 4.2)).toFixed(2);

  // Computer monitor screen glow
  const monitorGlow = 0.55 + 0.15 * Math.sin(t * 5.8);

  // Ambient floating dust motes illuminated by the swinging yellow cone
  const dustParticles = Array.from({ length: 10 }).map((_, i) => {
    const speed = 12 + (i % 4) * 3;
    const baseX = ((i * 55) + 380) % 520 + 380;
    const dx = Math.sin(t * (0.9 + (i % 3) * 0.25) + i) * 20;
    const dy = 470 - (((t * speed) + i * 35) % 320);
    const op = (0.2 + 0.45 * Math.sin(t * 1.7 + i)).toFixed(2);
    return `<circle cx="${(baseX + dx).toFixed(1)}" cy="${dy.toFixed(1)}" r="1.8" fill="#fef08a" opacity="${op}" pointer-events="none" />`;
  }).join('');

  return `
    <g class="bg-gang-hideout">
      <defs>
        <style>
          @keyframes bareBulbPendulum {
            0% { transform: rotate(-8.5deg); }
            50% { transform: rotate(8.5deg); }
            100% { transform: rotate(-8.5deg); }
          }
          @keyframes bulbLightSway {
            0% { transform: rotate(-8.5deg); opacity: 0.85; }
            50% { transform: rotate(8.5deg); opacity: 1.0; }
            100% { transform: rotate(-8.5deg); opacity: 0.85; }
          }
          @keyframes crtMonitorPulse {
            0%, 100% { opacity: 0.45; }
            28% { opacity: 0.7; }
            30% { opacity: 0.35; }
            33% { opacity: 0.8; }
            70% { opacity: 0.5; }
            72% { opacity: 0.65; }
          }
          @keyframes hideoutSteamDrift {
            0% { transform: translateY(0) scaleX(1); opacity: 0.1; }
            50% { transform: translateY(-15px) scaleX(1.3); opacity: 0.45; }
            100% { transform: translateY(-30px) scaleX(1.6); opacity: 0; }
          }
          .anim-bulb-sway { animation: bareBulbPendulum 4s ease-in-out infinite; transform-origin: 635px 0px; }
          .anim-bulb-light { animation: bulbLightSway 4s ease-in-out infinite; transform-origin: 635px 0px; }
          .anim-crt-monitor { animation: crtMonitorPulse 3.2s ease-in-out infinite; }
          .anim-hideout-steam { animation: hideoutSteamDrift 2.8s ease-in-out infinite; transform-origin: 955px 410px; }
        </style>
    <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0a101d" />
      <stop offset="55%" stop-color="#121d2f" />
      <stop offset="100%" stop-color="#0b121e" />
    </linearGradient>
    <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#120d11" />
      <stop offset="45%" stop-color="#0b080b" />
      <stop offset="100%" stop-color="#050305" />
    </linearGradient>
    <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#060c18" />
      <stop offset="100%" stop-color="#18314f" />
    </linearGradient>
    <linearGradient id="couchGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#33171e" />
      <stop offset="100%" stop-color="#1a0b0e" />
    </linearGradient>
    <linearGradient id="tableGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#29191b" />
      <stop offset="100%" stop-color="#170d0f" />
    </linearGradient>
    <linearGradient id="bulbCone" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fef08a" stop-opacity="0.45" />
      <stop offset="55%" stop-color="#f59e0b" stop-opacity="0.14" />
      <stop offset="100%" stop-color="#d97706" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="winSpill" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#4ea8de" stop-opacity="0.14" />
      <stop offset="100%" stop-color="#4ea8de" stop-opacity="0" />
    </linearGradient>
    <radialGradient id="bulbGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.95" />
      <stop offset="35%" stop-color="#fef08a" stop-opacity="0.70" />
      <stop offset="70%" stop-color="#f59e0b" stop-opacity="0.30" />
      <stop offset="100%" stop-color="#d97706" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="deskLampGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#f1d481" stop-opacity="0.45" />
      <stop offset="50%" stop-color="#f1d481" stop-opacity="0.12" />
      <stop offset="100%" stop-color="#f1d481" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="screenGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#56cfe1" stop-opacity="0.28" />
      <stop offset="100%" stop-color="#56cfe1" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="cityBokehW" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#f1d481" stop-opacity="0.5" />
      <stop offset="100%" stop-color="#f1d481" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="cityBokehC" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#4ea8de" stop-opacity="0.5" />
      <stop offset="100%" stop-color="#4ea8de" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="vignette" cx="0.5" cy="0.5" r="0.72">
      <stop offset="55%" stop-color="#000" stop-opacity="0" />
      <stop offset="100%" stop-color="#03050a" stop-opacity="0.82" />
    </radialGradient>

    <pattern id="wallpaper" width="60" height="60" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="60" stroke="#080d17" stroke-width="1" opacity="0.5" />
      <line x1="30" y1="0" x2="30" y2="60" stroke="#16243b" stroke-width="1" opacity="0.3" />
    </pattern>
    <pattern id="blinds" width="20" height="14" patternUnits="userSpaceOnUse">
      <rect width="20" height="8" fill="#080d16" />
      <line x1="0" y1="8" x2="20" y2="8" stroke="#1d2d44" stroke-width="1" />
    </pattern>
    <pattern id="planks" width="140" height="26" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="140" y2="0" stroke="#070507" stroke-width="1.5" />
      <line x1="70" y1="0" x2="58" y2="26" stroke="#070507" stroke-width="1" />
    </pattern>

    <clipPath id="winClip">
      <rect x="92" y="68" width="186" height="285" />
    </clipPath>

    <symbol id="photoPin">
      <rect width="26" height="32" fill="#6c7587" opacity="0.65" />
      <rect x="2.5" y="2.5" width="21" height="20" fill="#202736" />
      <rect x="9" y="-3" width="8" height="5" fill="#9e8547" opacity="0.7" transform="rotate(-8 13 0)" />
    </symbol>
    <symbol id="cup">
      <polygon points="0,0 16,0 14,22 2,22" fill="#b8afa0" />
      <polygon points="1,6 15,6 14.5,14 1.5,14" fill="#5e4332" />
      <rect x="-1.5" y="-3" width="19" height="3.5" rx="1" fill="#dcd6cc" />
    </symbol>
  </defs>

  <g id="bg-sky">
    <g clip-path="url(#winClip)">
      <rect x="92" y="68" width="186" height="285" fill="url(#skyGrad)" />
      <rect x="95" y="155" width="52" height="200" fill="#081220" />
      <rect x="142" y="120" width="60" height="235" fill="#0c1a2e" />
      <rect x="196" y="175" width="48" height="180" fill="#07101c" />
      <rect x="238" y="135" width="45" height="220" fill="#0b1728" />
      <circle cx="120" cy="215" r="18" fill="url(#cityBokehW)" />
      <circle cx="168" cy="175" r="24" fill="url(#cityBokehC)" />
      <circle cx="215" cy="245" r="20" fill="url(#cityBokehW)" />
      <circle cx="152" cy="285" r="22" fill="url(#cityBokehW)" />
      <circle cx="250" cy="195" r="16" fill="url(#cityBokehC)" />
      <circle cx="115" cy="310" r="15" fill="url(#cityBokehC)" />
    </g>
  </g>

  <g id="bg-far">
    <path d="M0 0 H1280 V490 H0 Z M92 68 V353 H278 V68 Z" fill="url(#wallGrad)" fill-rule="evenodd" />
    <path d="M0 0 H1280 V490 H0 Z M92 68 V353 H278 V68 Z" fill="url(#wallpaper)" fill-rule="evenodd" />

    <path d="M350 95 L368 125 L358 150 M980 75 L965 110 L975 135" fill="none" stroke="#080d16" stroke-width="1.5" opacity="0.7" />
    <rect x="0" y="380" width="1280" height="110" fill="#0c1320" opacity="0.7" />
    <line x1="0" y1="380" x2="1280" y2="380" stroke="#070b12" stroke-width="3" />
    <rect x="0" y="472" width="1280" height="18" fill="#060910" />

    <rect x="82" y="58" width="206" height="305" fill="none" stroke="#080c14" stroke-width="12" />
    <rect x="92" y="68" width="186" height="285" fill="none" stroke="#1b283d" stroke-width="3" />
    <line x1="92" y1="215" x2="278" y2="215" stroke="#080c14" stroke-width="5" />
    <line x1="185" y1="68" x2="185" y2="353" stroke="#080c14" stroke-width="4" />
    <rect x="74" y="353" width="222" height="12" rx="2" fill="#0d1422" />

    <rect x="92" y="68" width="186" height="175" fill="url(#blinds)" opacity="0.88" />
    <polygon points="92,243 278,256 278,262 92,249" fill="#0b111d" />
    <line x1="115" y1="68" x2="115" y2="245" stroke="#1d2c42" stroke-width="1.5" />
    <line x1="255" y1="68" x2="255" y2="258" stroke="#1d2c42" stroke-width="1.5" />
    <line x1="268" y1="68" x2="268" y2="310" stroke="#1d2c42" stroke-width="1" />
  </g>

  <g id="bg-mid">
    <g id="taped-maps-wall">
      <g transform="translate(485, 82)">
        <rect width="145" height="105" fill="#182738" stroke="#0a101a" stroke-width="1.5" />
        <path d="M0 35 Q45 40 75 20 T145 30 M25 0 L45 105 M95 0 L110 105 M0 75 L145 65" fill="none" stroke="#29435c" stroke-width="2" />
        <rect x="52" y="42" width="28" height="20" fill="none" stroke="#8c2d35" stroke-width="1.5" stroke-dasharray="3 2" />
        <rect x="-6" y="-4" width="18" height="6" fill="#9e8547" opacity="0.65" transform="rotate(-25)" />
        <rect x="132" y="-3" width="18" height="6" fill="#9e8547" opacity="0.65" transform="rotate(20 140 0)" />
        <rect x="-4" y="98" width="18" height="6" fill="#9e8547" opacity="0.65" transform="rotate(15 0 100)" />
      </g>

      <g transform="translate(655, 74)">
        <rect width="125" height="92" fill="#132636" stroke="#0a101a" stroke-width="1.5" />
        <rect x="12" y="12" width="101" height="68" fill="none" stroke="#2b526b" stroke-width="1" />
        <circle cx="62" cy="46" r="18" fill="none" stroke="#2b526b" stroke-width="1.5" />
        <line x1="32" y1="12" x2="32" y2="80" stroke="#2b526b" stroke-width="1" />
        <line x1="92" y1="12" x2="92" y2="80" stroke="#2b526b" stroke-width="1" />
        <rect x="52" y="-4" width="20" height="5" fill="#9e8547" opacity="0.65" />
      </g>

      <use href="#photoPin" x="442" y="102" />
      <use href="#photoPin" x="446" y="148" />
      <use href="#photoPin" x="648" y="180" />
      <use href="#photoPin" x="684" y="184" />
      <use href="#photoPin" x="720" y="178" />
      <use href="#photoPin" x="756" y="182" />
      <use href="#photoPin" x="795" y="95" />
      <use href="#photoPin" x="798" y="138" />

      <g stroke="#8c262e" stroke-width="1.2" fill="none" opacity="0.8">
        <polyline points="455,118 552,134 661,196" />
        <polyline points="717,120 697,198 769,195 808,110" />
      </g>
    </g>

    <g id="radiator-left" opacity="0.85">
      <rect x="108" y="388" width="154" height="78" fill="#0d1522" stroke="#070b12" stroke-width="2" />
      <g fill="#152236">
        <rect x="116" y="394" width="10" height="66" rx="2" />
        <rect x="132" y="394" width="10" height="66" rx="2" />
        <rect x="148" y="394" width="10" height="66" rx="2" />
        <rect x="164" y="394" width="10" height="66" rx="2" />
        <rect x="180" y="394" width="10" height="66" rx="2" />
        <rect x="196" y="394" width="10" height="66" rx="2" />
        <rect x="212" y="394" width="10" height="66" rx="2" />
        <rect x="228" y="394" width="10" height="66" rx="2" />
        <rect x="244" y="394" width="10" height="66" rx="2" />
      </g>
    </g>

    <g id="shelving-right" opacity="0.85">
      <line x1="1095" y1="155" x2="1095" y2="490" stroke="#080d14" stroke-width="5" />
      <line x1="1245" y1="155" x2="1245" y2="490" stroke="#080d14" stroke-width="5" />
      <rect x="1090" y="170" width="160" height="6" fill="#141f30" />
      <rect x="1090" y="255" width="160" height="6" fill="#141f30" />
      <rect x="1090" y="340" width="160" height="6" fill="#141f30" />
      <rect x="1110" y="136" width="52" height="34" fill="#2b1e19" stroke="#120c0a" stroke-width="1.5" />
      <rect x="1172" y="144" width="44" height="26" fill="#182638" stroke="#0b121c" stroke-width="1.5" />
      <rect x="1105" y="220" width="64" height="35" fill="#241917" stroke="#120c0a" stroke-width="1.5" />
      <path d="M1195 255 C1195 235 1225 235 1225 255" fill="none" stroke="#1c2d42" stroke-width="4" />
    </g>

    <!-- Swinging Bare Incandescent Bulb (Dynamic Pendulum Motion) -->
    <g id="hanging-bulb" class="anim-bulb-sway" transform="rotate(${bulbAngle} 635 0)">
      <line x1="635" y1="0" x2="635" y2="108" stroke="#06090f" stroke-width="3.5" />
      <rect x="629" y="106" width="12" height="14" rx="2" fill="#2b2418" />
      <path d="M626 120 Q618 138 635 145 Q652 138 644 120 Z" fill="#fffbeb" />
      <circle cx="635" cy="132" r="7" fill="#ffffff" opacity="${filamentOp}" />
      <circle cx="635" cy="135" r="${bulbGlowRadius}" fill="#fef08a" opacity="0.65" />
      <circle cx="635" cy="135" r="${bulbAuraRadius}" fill="#f59e0b" opacity="0.35" />
    </g>
  </g>

  <g id="bg-floor">
    <rect x="0" y="490" width="1280" height="230" fill="url(#floorGrad)" />
    <rect x="0" y="490" width="1280" height="230" fill="url(#planks)" opacity="0.6" />

    <polygon points="240,565 920,565 995,695 165,695" fill="#171118" stroke="#291d29" stroke-width="2" opacity="0.6" />
  </g>

  <g id="bg-props">
    <ellipse cx="148" cy="598" rx="145" ry="20" fill="#030204" opacity="0.8" />

    <g id="old-couch">
      <path d="M18 368 Q22 348 45 348 H235 Q258 348 262 368 L268 475 H12 Z" fill="url(#couchGrad)" stroke="#120709" stroke-width="2.5" />
      <line x1="98" y1="350" x2="98" y2="475" stroke="#120709" stroke-width="2.5" />
      <line x1="182" y1="350" x2="182" y2="475" stroke="#120709" stroke-width="2.5" />
      <path d="M52 385 L68 395 M58 382 L54 398" stroke="#523d35" stroke-width="1.5" opacity="0.7" />
      <polygon points="195,355 242,360 232,425 186,418" fill="#182333" opacity="0.8" />

      <rect x="18" y="458" width="244" height="44" rx="6" fill="#2b1218" stroke="#120709" stroke-width="2" />
      <line x1="98" y1="458" x2="98" y2="502" stroke="#120709" stroke-width="2" />
      <line x1="182" y1="458" x2="182" y2="502" stroke="#120709" stroke-width="2" />
      <rect x="15" y="498" width="250" height="72" fill="#1c0b0f" stroke="#0d0507" stroke-width="2" />

      <path d="M4 415 Q4 398 20 398 H34 Q44 398 44 415 V568 H4 Z" fill="#210d12" stroke="#0f0508" stroke-width="2" />
      <path d="M236 415 Q236 398 250 398 H264 Q278 398 278 415 V568 H236 Z" fill="#210d12" stroke="#0f0508" stroke-width="2" />

      <rect x="12" y="568" width="14" height="22" fill="#0d0708" />
      <rect x="254" y="568" width="14" height="22" fill="#0d0708" />
    </g>

    <g id="tool-bag-left">
      <ellipse cx="238" cy="628" rx="64" ry="12" fill="#030204" opacity="0.85" />
      <path d="M185 622 L194 562 H278 L288 622 Z" fill="#17282c" stroke="#081012" stroke-width="2" />
      <polygon points="194,562 278,562 268,548 204,548" fill="#0a1214" stroke="#1f353b" stroke-width="1.5" />
      <path d="M255 556 L292 534 Q304 528 306 540 L296 546" fill="none" stroke="#526475" stroke-width="5" stroke-linecap="round" />
      <rect x="218" y="550" width="28" height="8" rx="1" fill="#8c3030" transform="rotate(-12 232 554)" />
      <path d="M206 568 C206 535 228 535 228 568" fill="none" stroke="#0b1114" stroke-width="4" />
      <path d="M244 568 C244 538 266 538 266 568" fill="none" stroke="#0b1114" stroke-width="4" />
      <rect x="205" y="582" width="26" height="26" rx="2" fill="#111e21" stroke="#081012" stroke-width="1.5" />
      <rect x="242" y="582" width="26" height="26" rx="2" fill="#111e21" stroke="#081012" stroke-width="1.5" />
    </g>

    <g id="planning-table-right">
      <ellipse cx="1065" cy="635" rx="195" ry="22" fill="#030204" opacity="0.8" />

      <g id="back-chair" opacity="0.85">
        <rect x="1030" y="348" width="68" height="82" rx="4" fill="#121822" stroke="#080b10" stroke-width="2" />
        <line x1="1045" y1="430" x2="1040" y2="575" stroke="#0c1017" stroke-width="6" />
        <line x1="1082" y1="430" x2="1088" y2="575" stroke="#0c1017" stroke-width="6" />
      </g>

      <rect x="908" y="446" width="14" height="178" fill="#140b0d" />
      <rect x="1212" y="446" width="14" height="178" fill="#140b0d" />
      <rect x="945" y="446" width="12" height="148" fill="#0c0608" />
      <rect x="1175" y="446" width="12" height="148" fill="#0c0608" />

      <polygon points="878,438 1255,438 1222,404 912,404" fill="url(#tableGrad)" stroke="#12090b" stroke-width="2" />
      <rect x="878" y="438" width="377" height="14" fill="#170c0e" stroke="#0a0506" stroke-width="1.5" />

      <g id="unrolled-blueprint">
        <polygon points="918,433 1086,433 1068,409 934,409" fill="#123552" stroke="#62a8d9" stroke-width="1" />
        <g stroke="#56cfe1" stroke-width="0.9" fill="none" opacity="0.85">
          <rect x="942" y="414" width="112" height="14" />
          <line x1="972" y1="414" x2="966" y2="428" />
          <line x1="1012" y1="414" x2="1010" y2="428" />
          <circle cx="990" cy="421" r="4.5" />
          <line x1="930" y1="421" x2="1065" y2="421" stroke-dasharray="3 2" />
        </g>
        <ellipse cx="925" cy="421" rx="5" ry="12" fill="#1b496e" stroke="#62a8d9" stroke-width="1" transform="rotate(32 925 421)" />
        <ellipse cx="1077" cy="421" rx="5" ry="12" fill="#1b496e" stroke="#62a8d9" stroke-width="1" transform="rotate(-34 1077 421)" />
        <rect x="920" y="427" width="14" height="6" rx="1" fill="#3a4759" />
        <rect x="1062" y="427" width="14" height="6" rx="1" fill="#3a4759" />
      </g>

      <g id="laptop-1">
        <polygon points="1095,431 1152,431 1144,422 1103,422" fill="#252f3d" />
        <polygon points="1144,422 1152,431 1164,394 1152,387" fill="#131922" stroke="#2c384a" stroke-width="1.5" />
        <polygon points="1144,421 1105,421 1114,390 1152,390" fill="#162838" stroke="#0d1218" stroke-width="1.5" />
        <polygon points="1141,418 1109,418 1117,393 1149,393" fill="#4ea8de" opacity="0.65" />
      </g>

      <g id="laptop-2">
        <polygon points="948,415 994,415 988,408 954,408" fill="#1e2631" />
        <polygon points="954,408 988,408 994,382 960,382" fill="#111720" stroke="#283342" stroke-width="1.5" />
        <line x1="969" y1="395" x2="979" y2="395" stroke="#56cfe1" stroke-width="1.5" opacity="0.6" />
      </g>

      <use href="#cup" x="902" y="410" />
      <use href="#cup" x="1166" y="414" />
      <g transform="translate(1140, 434) rotate(78)">
        <polygon points="0,0 12,0 10,18 2,18" fill="#9c9384" />
      </g>

      <g id="desk-lamp">
        <ellipse cx="1212" cy="426" rx="18" ry="6" fill="#1c2430" stroke="#0d1117" stroke-width="1.5" />
        <polyline points="1212,424 1226,378 1192,354" fill="none" stroke="#2c384a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
        <polygon points="1168,364 1202,364 1194,346 1178,346" fill="#1f3b34" stroke="#0d1a17" stroke-width="1.5" />
        <ellipse cx="1185" cy="364" rx="15" ry="3.5" fill="#f1d481" />
      </g>

      <g id="under-table-crate">
        <rect x="1025" y="538" width="84" height="58" fill="#211615" stroke="#0f0909" stroke-width="2" />
        <line x1="1025" y1="556" x2="1109" y2="556" stroke="#0f0909" stroke-width="2" />
        <line x1="1025" y1="576" x2="1109" y2="576" stroke="#0f0909" stroke-width="2" />
        <path d="M910 438 Q900 510 935 585" fill="none" stroke="#090c12" stroke-width="2.5" />
      </g>
    </g>
  </g>

  <g id="bg-light">
    <polygon points="92,245 278,258 460,490 92,490" fill="url(#winSpill)" />
    <polygon points="92,490 460,490 540,720 92,720" fill="url(#winSpill)" opacity="0.5" />

    <!-- Light Cone Swinging with the Bulb -->
    <g class="anim-bulb-light" transform="rotate(${bulbAngle} 635 0)">
      <polygon points="626,132 644,132 960,490 310,490" fill="url(#bulbCone)" />
      <circle cx="635" cy="145" r="240" fill="url(#bulbGlow)" />
      <ellipse cx="635" cy="545" rx="260" ry="38" fill="#fef08a" opacity="0.14" />
    </g>

    <!-- Floating atmospheric dust motes dancing in the swinging yellow light cone -->
    <g pointer-events="none">
      ${dustParticles}
    </g>

    <polygon points="1185,364 1030,438 1255,438" fill="url(#deskLampGlow)" opacity="0.65" />
    <circle cx="1165" cy="395" r="165" fill="url(#deskLampGlow)" />
    <g class="anim-crt-monitor">
      <ellipse cx="1015" cy="421" rx="95" ry="18" fill="url(#screenGlow)" opacity="${monitorGlow.toFixed(2)}" />
      <circle cx="1125" cy="405" r="70" fill="url(#screenGlow)" opacity="${monitorGlow.toFixed(2)}" />
      <!-- Scanning CRT Line -->
      <line x1="970" y1="${(390 + ((t * 60) % 35)).toFixed(1)}" x2="1060" y2="${(390 + ((t * 60) % 35)).toFixed(1)}" stroke="#38bdf8" stroke-width="2" opacity="0.7"/>
    </g>

    <rect width="1280" height="720" fill="url(#vignette)" />
  </g>

      <!-- Steaming Hot Coffee Mug on Planning Table -->
      <g pointer-events="none">
        <path d="M${(955 + Math.sin(t * 2.5) * 6).toFixed(1)} ${(408 - ((t * 18) % 45)).toFixed(1)} Q${(960 + Math.cos(t * 2.2) * 8).toFixed(1)} ${(390 - ((t * 18) % 45)).toFixed(1)} ${(955 + Math.sin(t * 2.8) * 10).toFixed(1)} ${(375 - ((t * 18) % 45)).toFixed(1)}" fill="none" stroke="#bae6fd" stroke-width="2.5" stroke-linecap="round" opacity="${Math.max(0, 1 - (((t * 18) % 45) / 45)).toFixed(2)}"/>
      </g>
      <!-- PC Monitor Data Glow on Wall -->
      <circle cx="1080" cy="380" r="85" fill="#38bdf8" opacity="${(monitorGlow * 0.22).toFixed(2)}" pointer-events="none"/>
    </g>
  `;
}

export const gangHideout: BackgroundDefinition = {
  id: 'gang_hideout',
  name: 'Turin Gang Hideout',
  render: (t = 0) => getGangHideoutSvg(t),
};
