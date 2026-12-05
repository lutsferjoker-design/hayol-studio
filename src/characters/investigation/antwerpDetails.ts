// ============================================================================
// ANTWERP INVESTIGATION CAST — DETAILS & COSTUME TAILORING
// Hats, glasses, ties, pocket squares, suspenders, and role-specific props
// ============================================================================

import { SkeletonJoints } from '../../core/types';

const ink = '#202733';
const path = (d: string, fill = 'none', stroke = ink, w = 1) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const group = (s: string, x: number, y: number) => `<g transform="translate(${x} ${y})">${s}</g>`;
const rect = (x: number, y: number, w: number, h: number, fill: string, r = 2) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const glasses = (round: boolean) =>
  `<g fill="none" stroke="${ink}" stroke-width="${round ? 1.7 : 2.4}">${
    round
      ? '<circle cx="-9" r="8"/><circle cx="9" r="8"/>'
      : '<rect x="-17" y="-6" width="15" height="12" rx="2"/><rect x="2" y="-6" width="15" height="12" rx="2"/>'
  }<path d="M-2-1h4m-19-2l-4-2m38 2l4-2"/></g>`;

export function headDetails(type: string): string {
  let s = '';
  if (type === 'bob') {
    s +=
      glasses(true) +
      path('M-22-17L-18-37Q-10-42 0-35Q11-42 18-37L23-17Z', '#5b4636') +
      path('M-21-22H22V-16H-21Z', '#292932') +
      path('M-30-17Q0-13 30-17L26-11Q0-7-29-12Z', '#5b4636');
  }
  if (type === 'leonardo' || type === 'leonardoCourt') {
    s += path('M-21-4L-21-17Q-17-30 0-29Q20-28 21-15L19-2 16-13Q0-18-16-13L-18-2Z', '#8a8f98');
    for (let i = -16; i < 18; i += 4) {
      s += path(`M${i}-15Q${i - 5}-22 ${i + 1}-26`, 'none', '#c3c6cb', 0.65);
    }
    s += path('M-7 11Q-4 8 0 10Q4 8 7 11L6 13Q2 11 0 12Q-3 11-7 13Z', '#4a4f58');
  }
  if (type === 'electronicsExpert') {
    s +=
      glasses(false) +
      path('M-22-15L-24-23-16-22-18-29-8-26-5-33 2-28 9-31 11-25 20-26 19-18Z', '#3b2a22') +
      path('M-21-18H21V-12H-21Z', '#292932') +
      '<rect x="-8" y="-22" width="16" height="14" rx="4" fill="#58616b" stroke="#202733"/><circle cy="-15" r="5" fill="#f1d481" stroke="#202733"/>';
  }
  if (type === 'locksmith') {
    s +=
      path('M-19 8L-14 14-8 12 0 16 8 12 16 9 18 7 17 22 7 31-5 32-16 24Z', '#9aa0a8') +
      path('M-8 12Q0 9 8 12M-12 19l3 7m6-9v11m7-11v10m7-12l-2 8', 'none', '#d2d4d5', 0.7) +
      path('M-25-17Q-21-34 0-33Q20-32 24-17L15-13H-23Z', '#5a4632') +
      path('M-24-17H26L20-12H-24Z', '#5a4632');
  }
  if (type === 'lookout') {
    s +=
      path('M-22-17Q-17-32 0-31Q22-30 22-17L21-12H-21Z', '#1b293b') +
      path('M-22-17L-32-14-32-10-18-12Z', '#1b293b') +
      path('M-6-17H8V-12H-6Z', '#34465d') +
      '<rect x="19" y="-1" width="4" height="8" rx="2" fill="#292932"/>';
  }
  if (type === 'forestOwner') {
    s +=
      path('M-8 11Q-3 7 0 10Q4 7 9 11L8 15Q3 13 0 12Q-4 15-9 14Z', '#eeeeea') +
      path('M-22-16V-25Q0-39 22-25V-16Z', '#6b5236') +
      path('M-23-20H23V-12H-23Z', '#6b5236');
  }
  if (type === 'policeOfficer') {
    s +=
      path('M-22-16V-24Q0-36 22-24V-16Z', '#25374d') +
      path('M-24-17H24V-12H-24Z', '#1a2430') +
      '<polygon points="0,-22 4,-16 0,-13 -4,-16" fill="#cba757" stroke="#202733" stroke-width="0.8"/>';
  }
  if (type === 'policeChief') {
    s +=
      path('M-20-4Q-18-20 0-22Q18-20 20-4', '#92959a') +
      path('M-22-16V-26Q0-38 22-26V-16Z', '#1b293b') +
      path('M-24-17H24V-12H-24Z', '#0f1722') +
      '<polygon points="0,-24 5,-17 0,-14 -5,-17" fill="#e4bf68" stroke="#202733" stroke-width="0.8"/>';
  }
  if (type === 'dnaExpert') {
    s +=
      glasses(false) +
      path('M-20-8Q-15-26 0-25Q15-26 20-8', '#603b2a');
  }
  if (type === 'judge') {
    s +=
      path('M-22-6Q-25-28 0-27Q25-28 22-6', '#a4a5aa') +
      path('M-20-14Q-16-24 0-24Q16-24 20-14', 'none', '#ffffff', 2);
  }
  return s;
}

export function costume(type: string, j: SkeletonJoints): string {
  const { hip, neck } = j;
  let s = '';
  // Costume geometry follows the neck-to-hip axis, including bent poses.
  const angle = (Math.atan2(neck.x - hip.x, hip.y - neck.y) * 180) / Math.PI;

  if (type === 'bob') {
    s +=
      path('M-10-62L0-47 10-62Z', '#eeeee8') +
      path('M-23-60L-13-64-6-48-6 23H-26L-25-7ZM23-60L13-64 6-48 6 23H26L25-7Z', '#b8975f') +
      path('M-14-62L-6-45-16-34-12-45-22-50ZM14-62L6-45 16-34 12-45 22-50Z', '#c9a970') +
      path('M-23-10h15v6h-15m31-6h15v6H8', '#967846') +
      path('M-21 10H21', 'none', '#715a3d', 3) +
      path('M-3-52L3-52 5-31 0-25-5-31Z', '#9b2f3a');
  }
  if (type === 'leonardo') {
    s +=
      path('M-13-57L0-43 13-57 15-11 0-5-15-11Z', '#3a4150') +
      path('M-9-59L0-44 9-59Z', '#ffffff') +
      path('M-3-51H3L5-33 0-28-5-33Z', '#7b2d3b') +
      path('M-22-58L-15-61-8-38-16-27-13-43ZM22-58L15-61 8-38 16-27 13-43Z', '#2e3440') +
      path('M10-40L11-46 15-43 18-47 20-40Z', '#f1e6c8') +
      path('M10-39H21M-20-15H-9M10-15H21', 'none', '#87909b', 1) +
      path('M0-24v14', 'none', '#b6a47c', 2).replace('stroke-width="2"', 'stroke-width="2" stroke-dasharray="1 4"');
  }
  if (type === 'electronicsExpert') {
    s +=
      path('M-22-57L-11-60-8-45H8L11-60 22-57 22 1H-22Z', '#6b7280') +
      path('M-9-62H9V-48H-9Z', '#1f232b') +
      path('M-19-37H-4V-21H-19ZM4-37H19V-21H4ZM-19-16H-3V-2H-19ZM3-16H19V-2H3Z', '#535c69') +
      path('M-15-41v14m5-12v12m18 6v12m6-13v13', 'none', '#cba757', 2) +
      path('M0-44V1', 'none', '#cbd0d7', 1);
  }
  if (type === 'locksmith') {
    s +=
      path('M-27-57L-13-62-3-42-3 4H-29ZM27-57L13-62 3-42 3 4H29Z', '#6b4a32') +
      path('M-24-26H-8V-9H-24ZM8-26H24V-9H8Z', '#805b3c') +
      path('M-27 0H27', 'none', '#292932', 6) +
      '<circle cx="23" cy="7" r="6" fill="none" stroke="#cba757" stroke-width="2"/>' +
      path('M20 11v15h5m0-15v12h5', 'none', '#cba757', 2);
  }
  if (type === 'lookout') {
    s +=
      path('M-19-57Q0-43 19-57L13-41 0-35-13-41Z', '#344b65') +
      path('M-7-42v18m14-18v18', 'none', '#acb5c2', 1) +
      path('M-17-17H17L21-4H-21Z', '#1c2c40');
  }
  if (type === 'forestOwner') {
    s += path('M-12-61H12L8 1H-8Z', '#a64040');
    for (let y = -54; y < 0; y += 7) {
      s += path(`M-9 ${y}H9`, 'none', '#652f31', 2);
    }
    s +=
      path('M-5-58V0M5-58V0', 'none', '#deb28c', 1) +
      path('M-22-59L-13-63-8-46-12 4H-24ZM22-59L13-63 8-46 12 4H24Z', '#7a5a3a');
    for (let x = -21; x < 23; x += 4) {
      if (Math.abs(x) > 12) s += path(`M${x}-49V-4`, 'none', '#a67e50', 0.5);
    }
    s += path('M-22-24H-12V-10H-22ZM12-24H22V-10H12Z', '#6b4e32');
  }
  if (type === 'policeOfficer') {
    s +=
      path('M-10-60L0-45 10-60Z', '#ffffff') +
      path('M-3-50L3-50 4-32 0-27-4-32Z', '#1a2430') +
      path('M-20-58L-12-61-6-46-6 20H-23ZM20-58L12-61 6-46 6 20H23Z', '#31506d') +
      '<polygon points="12,-42 16,-36 12,-33 8,-36" fill="#cba757" stroke="#202733" stroke-width="0.8"/>';
  }
  if (type === 'policeChief') {
    s +=
      path('M-10-60L0-45 10-60Z', '#ffffff') +
      path('M-3-50L3-50 4-32 0-27-4-32Z', '#1b293b') +
      path('M-22-58L-14-62-7-44-7 22H-24ZM22-58L14-62 7-44 7 22H24Z', '#20384f') +
      '<polygon points="12,-44 18,-37 12,-34 6,-37" fill="#e4bf68" stroke="#202733" stroke-width="0.8"/>' +
      path('M-15-58L-8-44M15-58L8-44', 'none', '#e4bf68', 1.5);
  }
  if (type === 'dnaExpert') {
    s +=
      path('M-22-58L-10-60-5-44-5 22H-24ZM22-58L10-60 5-44 5 22H24Z', '#e5eaf0') +
      path('M-10-58L0-42 10-58Z', '#61b8c5') +
      rect(10, -42, 10, 8, '#38bdf8', 1);
  }
  if (type === 'judge') {
    s +=
      path('M-24-58L-12-62-4-42-4 24H-26ZM24-58L12-62 4-42 4 24H26Z', '#292c38') +
      path('M-12-58L0-42 12-58Z', '#ffffff') +
      path('M-6-46H6V-28H-6Z', '#eee7d6');
  }
  let result = `<g data-costume="${type}" transform="translate(${hip.x} ${hip.y}) rotate(${angle})">${s}</g>`;
  for (const side of ['left', 'right'] as const) {
    const f = j?.[`${side}Foot`];
    const h = j?.[`${side}Hand`];
    if (type === 'lookout' && f) {
      result += group(
        path('M-7-6H5L8 0Q16 0 17 8H-8Z', '#f3f2ed') + path('M-8 7H17M-3-3l7 1m-7 2l8 1', 'none', '#9ca5ae', 1),
        f.x,
        f.y
      );
    }
    if (type === 'forestOwner' && f) {
      result += group(
        path('M-8-24H7L6-3Q16-1 17 8H-9Z', '#3b4a2f') + path('M-8-21H7M-8 8H17', 'none', '#202733', 2),
        f.x,
        f.y
      );
    }
    if (type === 'electronicsExpert' && h) {
      result += group(path('M-6-5H5L7 4 3 7-5 5Z', '#292932'), h.x, h.y);
    }
  }
  return result;
}

export function handDetails(pose: string, j: SkeletonJoints, skin: string): string {
  let s = '';
  for (const side of ['left', 'right'] as const) {
    const h = j[`${side}Hand`];
    if (pose === 'shrug' || pose === 'shockedFreeze') {
      s += group(path('M-5 6L-8-1-7-8-4-8-3-1-2-12 1-12 1-1 3-10 6-9 4 1 8-5 10-3 7 6 3 9Z', skin), h.x, h.y);
    }
    if (pose === 'thumbsUp' && side === 'right') {
      s += group(path('M-6 6V-4L-2-5-1-15 2-17 4-14 3-5H8L9 6Z', skin), h.x, h.y);
    }
  }
  return s;
}

