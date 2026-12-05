// ============================================================================
// SKELETON (SKELET / SKILIT / TIRIK SUYAK) — RIGGED SKELETAL UNDEAD
// Qadimiy daxmalardan uyg'ongan suyak jangchi:
// Oq-sarg'ish bosh chanog'i (Skull), ko'z kosalarida sirli moviy olov,
// Qovurg'alar, umurtqa pog'onasi va bo'g'im suyaklari,
// Zanglagan qadimiy qilich va yoriq yog'och qalqon.
// ============================================================================

import { CharacterConfig, DrawContext } from '../core/types';
import { HeroPoseState } from './sampleRiggedCharacter';

export const SKELETON_PRESET_POSES: Record<string, HeroPoseState> = {
  // 1. Qilich zarbasi (Sword Slash attack)
  attack: {
    hx: 15, hy: 5, torso: 18, head: -8, cape: 0,
    armL: 35, forearmL: -75,
    armR: -105, forearmR: 25, sword: 35,
    legL: -30, shinL: 25,
    legR: 25, shinR: 15,
    mouth: 15,
  },

  // 2. Qalqon bilan himoya (Shield Defense)
  shield_block: {
    hx: 0, hy: 0, torso: 4, head: -6, cape: 0,
    armL: -75, forearmL: -85,
    armR: -25, forearmR: -45, sword: 15,
    legL: 10, shinL: 8,
    legR: -10, shinR: 8,
    mouth: 5,
  },

  // 3. Suyaklar qarsillashi / Qahqaha (Bone rattle laugh)
  rattle: {
    hx: 0, hy: -5, torso: -8, head: 16, cape: 0,
    armL: -65, forearmL: -50,
    armR: -65, forearmR: -50, sword: -20,
    legL: 6, shinL: 5,
    legR: -6, shinR: 5,
    mouth: 25,
  },

  // 4. Soqchilik / Tik turish (Undead guard stance)
  stand: {
    hx: 0, hy: 0, torso: 2, head: 0, cape: 0,
    armL: 20, forearmL: -45,
    armR: -30, forearmR: -45, sword: 15,
    legL: 6, shinL: 4,
    legR: -6, shinR: 4,
    mouth: 3,
  },

  // 5. Parchalanish / Yerga qulash (Collapsing to bones)
  collapse: {
    hx: 0, hy: 45, torso: 35, head: 25, cape: 0,
    armL: 45, forearmL: 10,
    armR: 45, forearmR: 10, sword: 65,
    legL: -60, shinL: 75,
    legR: -45, shinR: 85,
    mouth: 20,
  },

  // 6. Qadam tashlash (Shambling march)
  walk: {
    hx: 10, hy: 0, torso: 8, head: -4, cape: 0,
    armL: 30, forearmL: -25,
    armR: -40, forearmR: -35, sword: 25,
    legL: -25, shinL: 18,
    legR: 25, shinR: 26,
    mouth: 5,
  },
};

export function getSkeletonMarkup(idPrefix: string = 'skel_'): string {
  const p = idPrefix;

  return `
    <g id="${p}root" transform="translate(0, 0)">
      <defs>
        <!-- Suyak rangi gradienti (Aged Bleached Bone) -->
        <linearGradient id="${p}boneGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="50%" stop-color="#f1f5f9"/>
          <stop offset="100%" stop-color="#cbd5e1"/>
        </linearGradient>

        <!-- Moviy sehrli olov (Spectral Blue Fire Eye Glow) -->
        <radialGradient id="${p}ghostFire" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="50%" stop-color="#38bdf8"/>
          <stop offset="100%" stop-color="#0284c7" stop-opacity="0"/>
        </radialGradient>

        <!-- Zanglagan temir qilich gradienti -->
        <linearGradient id="${p}rustyIron" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#94a3b8"/>
          <stop offset="40%" stop-color="#b45309"/>
          <stop offset="70%" stop-color="#78350f"/>
          <stop offset="100%" stop-color="#334155"/>
        </linearGradient>

        <!-- Qadimgi yog'och qalqon -->
        <radialGradient id="${p}shieldWood" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stop-color="#854d0e"/>
          <stop offset="70%" stop-color="#542306"/>
          <stop offset="100%" stop-color="#291402"/>
        </radialGradient>
      </defs>

      <!-- 1. CHAP OYOQ (SUYAKLAR) -->
      <g id="${p}legL" transform="translate(-13, 0)">
        <!-- Son suyagi (Femur) -->
        <path d="M-4,0 L4,0 L3,85 L-3,85 Z" fill="url(#${p}boneGrad)" stroke="#475569" stroke-width="1.5"/>
        <ellipse cx="0" cy="0" rx="6" ry="4" fill="url(#${p}boneGrad)"/>
        
        <g id="${p}shinL" transform="translate(0, 85)">
          <!-- Katta va kichik boldir suyaklari (Tibia & Fibula) -->
          <line x1="-3" y1="0" x2="-2" y2="85" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>
          <line x1="2" y1="0" x2="3" y2="85" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
          <ellipse cx="0" cy="0" rx="5" ry="3.5" fill="url(#${p}boneGrad)"/>

          <g id="${p}footL" transform="translate(0, 85)">
            <!-- Oyoq panja suyaklari (Tarsal bones) -->
            <path d="M-6,0 L6,0 L18,10 L14,14 L-6,14 Z" fill="url(#${p}boneGrad)" stroke="#64748b" stroke-width="1"/>
            <line x1="2" y1="3" x2="14" y2="7" stroke="#475569" stroke-width="1"/>
            <line x1="1" y1="8" x2="16" y2="11" stroke="#475569" stroke-width="1"/>
          </g>
        </g>
      </g>

      <!-- 2. O'NG OYOQ (SUYAKLAR) -->
      <g id="${p}legR" transform="translate(13, 0)">
        <path d="M-4,0 L4,0 L3,85 L-3,85 Z" fill="url(#${p}boneGrad)" stroke="#475569" stroke-width="1.5"/>
        <ellipse cx="0" cy="0" rx="6" ry="4" fill="url(#${p}boneGrad)"/>

        <g id="${p}shinR" transform="translate(0, 85)">
          <line x1="-3" y1="0" x2="-2" y2="85" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>
          <line x1="2" y1="0" x2="3" y2="85" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
          <ellipse cx="0" cy="0" rx="5" ry="3.5" fill="url(#${p}boneGrad)"/>

          <g id="${p}footR" transform="translate(0, 85)">
            <path d="M-6,0 L6,0 L18,10 L14,14 L-6,14 Z" fill="url(#${p}boneGrad)" stroke="#64748b" stroke-width="1"/>
            <line x1="2" y1="3" x2="14" y2="7" stroke="#475569" stroke-width="1"/>
            <line x1="1" y1="8" x2="16" y2="11" stroke="#475569" stroke-width="1"/>
          </g>
        </g>
      </g>

      <!-- 3. GAVDA: UMURTQA POG'ONASI, QOVURG'ALAR VA CHANOQ -->
      <g id="${p}torso" transform="translate(0, 0)">
        <!-- Chap qo'l va Qalqon -->
        <g id="${p}armL" transform="translate(-20, -100)">
          <circle cx="0" cy="0" r="6" fill="url(#${p}boneGrad)" stroke="#475569" stroke-width="1.2"/>
          <line x1="0" y1="0" x2="0" y2="60" stroke="#cbd5e1" stroke-width="4.5" stroke-linecap="round"/>

          <g id="${p}forearmL" transform="translate(0, 60)">
            <circle cx="0" cy="0" r="5" fill="url(#${p}boneGrad)"/>
            <line x1="-1.5" y1="0" x2="-1.5" y2="50" stroke="#cbd5e1" stroke-width="2.5"/>
            <line x1="1.5" y1="0" x2="1.5" y2="50" stroke="#94a3b8" stroke-width="2"/>

            <g id="${p}wristL" transform="translate(0, 50)">
              <circle cx="0" cy="0" r="5" fill="url(#${p}boneGrad)"/>

              <!-- PROP: YORIQLI QADIMIY QALQON (CRACKED ROUND SHIELD) -->
              <g id="${p}propL" transform="translate(0, 5)">
                <!-- Qalqon doirasi -->
                <circle cx="0" cy="0" r="26" fill="url(#${p}shieldWood)" stroke="#1e293b" stroke-width="2.5"/>
                <!-- Temir gardish (Iron rim) -->
                <circle cx="0" cy="0" r="24" fill="none" stroke="#64748b" stroke-width="3"/>
                <!-- Markaziy temir qavariq (Boss) -->
                <circle cx="0" cy="0" r="8" fill="#475569" stroke="#1e293b" stroke-width="1.5"/>
                <circle cx="0" cy="0" r="3" fill="#cbd5e1"/>
                <!-- Yoriq chizig'i -->
                <path d="M-8,-20 L-2,-6 L-7,8 L-1,22" stroke="#000000" stroke-width="1.8" fill="none"/>
              </g>
            </g>
          </g>
        </g>

        <!-- Chanoq suyagi (Pelvis) -->
        <path d="M-18,-8 L18,-8 L14,10 L0,16 L-14,10 Z" fill="url(#${p}boneGrad)" stroke="#475569" stroke-width="1.5"/>
        <ellipse cx="-7" cy="2" rx="4" ry="5" fill="#0f172a"/>
        <ellipse cx="7" cy="2" rx="4" ry="5" fill="#0f172a"/>

        <!-- Umurtqa pog'onasi (Spine) -->
        <line x1="0" y1="-8" x2="0" y2="-100" stroke="#cbd5e1" stroke-width="6" stroke-linecap="round"/>
        <line x1="0" y1="-8" x2="0" y2="-100" stroke="#475569" stroke-width="1.5" stroke-dasharray="3 3"/>

        <!-- Qovurg'alar qafasi (Ribcage) -->
        <g transform="translate(0, -65)">
          <!-- To'sh suyagi -->
          <line x1="0" y1="-35" x2="0" y2="15" stroke="#ffffff" stroke-width="4"/>
          <!-- Qovurg'alar juftliklari -->
          <path d="M-20,-28 Q0,-34 20,-28" fill="none" stroke="url(#${p}boneGrad)" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M-22,-16 Q0,-22 22,-16" fill="none" stroke="url(#${p}boneGrad)" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M-20,-4 Q0,-10 20,-4" fill="none" stroke="url(#${p}boneGrad)" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M-16,8 Q0,2 16,8" fill="none" stroke="url(#${p}boneGrad)" stroke-width="3" stroke-linecap="round"/>
        </g>

        <!-- O'mrov suyaklari (Clavicles) -->
        <path d="M-20,-100 L0,-94 L20,-100" fill="none" stroke="url(#${p}boneGrad)" stroke-width="3.5"/>

        <!-- 3c. BOSH: BOSH CHANOG'I (SKULL) VA CHAQNOQ KO'ZLAR -->
        <g id="${p}head" transform="translate(0, -115)">
          <!-- Bo'yin umurtqalari -->
          <line x1="0" y1="-10" x2="0" y2="2" stroke="#cbd5e1" stroke-width="4.5" stroke-dasharray="3 2"/>

          <!-- Bosh suyagi gumbazi (Cranium) -->
          <path d="M-16,-40 C-22,-40 -20,-12 -12,-10 L-10,-4 L10,-4 L12,-10 C20,-12 22,-40 16,-40 Z" fill="url(#${p}boneGrad)" stroke="#475569" stroke-width="1.5"/>

          <!-- Bosh chanoq yorig'i (Crack) -->
          <path d="M-4,-42 L-2,-30 L-6,-24" fill="none" stroke="#64748b" stroke-width="1"/>

          <!-- Qora ko'z kosalari va moviy ruh olovi (Glowing eye sockets) -->
          <ellipse cx="-7" cy="-24" rx="4.5" ry="5.5" fill="#09090b"/>
          <circle cx="-7" cy="-24" r="3.5" fill="url(#${p}ghostFire)"/>
          <circle cx="-7" cy="-24" r="1.5" fill="#ffffff"/>

          <ellipse cx="7" cy="-24" rx="4.5" ry="5.5" fill="#09090b"/>
          <circle cx="7" cy="-24" r="3.5" fill="url(#${p}ghostFire)"/>
          <circle cx="7" cy="-24" r="1.5" fill="#ffffff"/>

          <!-- Burun bo'shlig'i (Nasal cavity) -->
          <polygon points="0,-18 -2.5,-12 2.5,-12" fill="#09090b"/>

          <!-- Yuqori tishlar qatori -->
          <g transform="translate(0, -6)">
            <rect x="-8" y="0" width="16" height="4" fill="#cbd5e1"/>
            <line x1="-5" y1="0" x2="-5" y2="4" stroke="#475569" stroke-width="0.8"/>
            <line x1="-2" y1="0" x2="-2" y2="4" stroke="#475569" stroke-width="0.8"/>
            <line x1="2" y1="0" x2="2" y2="4" stroke="#475569" stroke-width="0.8"/>
            <line x1="5" y1="0" x2="5" y2="4" stroke="#475569" stroke-width="0.8"/>
          </g>

          <!-- HARAKATLANUVCHI PASTKI JAG' (MANDIBLE & LOWER TEETH) -->
          <g id="${p}jaw" transform="translate(0, 0)">
            <path d="M-8,-2 L-6,6 L6,6 L8,-2 Z" fill="url(#${p}boneGrad)" stroke="#475569" stroke-width="1"/>
            <line x1="-4" y1="-2" x2="-4" y2="3" stroke="#475569" stroke-width="0.8"/>
            <line x1="0" y1="-2" x2="0" y2="3" stroke="#475569" stroke-width="0.8"/>
            <line x1="4" y1="-2" x2="4" y2="3" stroke="#475569" stroke-width="0.8"/>
          </g>
        </g>

        <!-- O'ng qo'l va Zanglagan Qilich -->
        <g id="${p}armR" transform="translate(20, -100)">
          <circle cx="0" cy="0" r="6" fill="url(#${p}boneGrad)" stroke="#475569" stroke-width="1.2"/>
          <line x1="0" y1="0" x2="0" y2="60" stroke="#cbd5e1" stroke-width="4.5" stroke-linecap="round"/>

          <g id="${p}forearmR" transform="translate(0, 60)">
            <circle cx="0" cy="0" r="5" fill="url(#${p}boneGrad)"/>
            <line x1="-1.5" y1="0" x2="-1.5" y2="50" stroke="#cbd5e1" stroke-width="2.5"/>
            <line x1="1.5" y1="0" x2="1.5" y2="50" stroke="#94a3b8" stroke-width="2"/>

            <g id="${p}wristR" transform="translate(0, 50)">
              <circle cx="0" cy="0" r="5" fill="url(#${p}boneGrad)"/>

              <!-- PROP: ZANGLAGAN QILICH (RUSTY BROADSWORD) -->
              <g id="${p}propR" transform="translate(0, 10)">
                <!-- Dasta -->
                <rect x="-2.5" y="-6" width="5" height="18" fill="#451a03"/>
                <circle cx="0" cy="14" r="3.5" fill="#64748b"/>
                <polygon points="-12,-6 12,-6 10,-3 -10,-3" fill="#64748b"/>
                <!-- Tig' (Rusty ancient blade) -->
                <polygon points="-5,-6 5,-6 3,-75 0,-85 -3,-75" fill="url(#${p}rustyIron)" stroke="#475569" stroke-width="1.2"/>
                <line x1="0" y1="-6" x2="0" y2="-75" stroke="#334155" stroke-width="1"/>
                <!-- Zang va kertiklar -->
                <circle cx="1" cy="-35" r="2.5" fill="#b45309" opacity="0.8"/>
                <circle cx="-1.5" cy="-55" r="2" fill="#b45309" opacity="0.8"/>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  `;
}

export function applySkeletonPose(
  container: SVGElement | Document,
  pose: HeroPoseState,
  idPrefix: string = 'skel_'
): void {
  const find = (id: string): SVGElement | null => container.querySelector(`#${idPrefix}${id}`);

  const root = find('root');
  if (root && (pose.hx !== undefined || pose.hy !== undefined)) {
    root.setAttribute('transform', `translate(${pose.hx || 0}, ${pose.hy || 0})`);
  }

  const torso = find('torso');
  if (torso) {
    torso.setAttribute('transform', `translate(0, 0) rotate(${pose.torso || 0})`);
  }

  const head = find('head');
  if (head) {
    head.setAttribute('transform', `translate(0, -115) rotate(${pose.head || 0})`);
  }

  const jaw = find('jaw');
  if (jaw) {
    const rot = Math.min(25, Math.max(0, (pose.mouth || 0) * 1.5));
    jaw.setAttribute('transform', `translate(0, 0) rotate(${rot})`);
  }

  const armL = find('armL');
  if (armL) armL.setAttribute('transform', `translate(-20, -100) rotate(${pose.armL || 0})`);

  const forearmL = find('forearmL');
  if (forearmL) forearmL.setAttribute('transform', `translate(0, 60) rotate(${pose.forearmL || 0})`);

  const armR = find('armR');
  if (armR) armR.setAttribute('transform', `translate(20, -100) rotate(${pose.armR || 0})`);

  const forearmR = find('forearmR');
  if (forearmR) forearmR.setAttribute('transform', `translate(0, 60) rotate(${pose.forearmR || 0})`);

  const propR = find('propR');
  if (propR && pose.sword !== undefined) {
    propR.setAttribute('transform', `translate(0, 10) rotate(${pose.sword})`);
  }

  const legL = find('legL');
  if (legL) legL.setAttribute('transform', `translate(-13, 0) rotate(${pose.legL || 0})`);

  const shinL = find('shinL');
  if (shinL) shinL.setAttribute('transform', `translate(0, 85) rotate(${pose.shinL || 0})`);

  const legR = find('legR');
  if (legR) legR.setAttribute('transform', `translate(13, 0) rotate(${pose.legR || 0})`);

  const shinR = find('shinR');
  if (shinR) shinR.setAttribute('transform', `translate(0, 85) rotate(${pose.shinR || 0})`);
}

export function drawSkeletonCharacter(ctx: DrawContext, config: CharacterConfig) {
  const { svg } = ctx;
  const idPrefix = `skel_${config.id ? String(config.id).replace(/[^a-zA-Z0-9_-]/g, '_') : Math.random().toString(36).substring(2, 7)}_`;
  const scale = config.scale || 1;
  const flip = config.flipX ? -1 : 1;

  const markup = getSkeletonMarkup(idPrefix);

  const containerGroup = svg.group().attr({
    'data-character-id': config.id || 'skeleton',
    'class': 'rigged-skeleton-character',
    'transform': `translate(${config.x || 0}, ${config.y || 0}) scale(${scale * flip}, ${scale})`,
  });

  const parser = new DOMParser();
  const doc = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`, 'image/svg+xml');
  for (const child of Array.from(doc.documentElement.childNodes)) {
    containerGroup.node.appendChild(document.importNode(child, true));
  }

  const poseName = config.pose || 'stand';
  const basePose = SKELETON_PRESET_POSES[poseName] || SKELETON_PRESET_POSES.stand;
  const pose = (config as any).rigPose ? { ...basePose, ...(config as any).rigPose } : basePose;
  applySkeletonPose(containerGroup.node as unknown as SVGElement, pose, idPrefix);

  return containerGroup;
}
