// ============================================================================
// ANTWERP INVESTIGATION CAST — REFINED FACIAL GEOMETRY & EXPRESSIONS
// Vector expressions (neutral, happy, confident, sad, angry, surprised, scared, laughing)
// ============================================================================

import { INVESTIGATION_CAST, InvestigationType } from './catalog';
import { headDetails } from './antwerpDetails';

export function refinedFace(type: string, expression: string = 'neutral', blink = 0, speech = 0): string {
  const c = (INVESTIGATION_CAST as any)[type] || INVESTIGATION_CAST.detective;
  const female = ['lab', 'longHair', 'bobHair'].includes(c.kind);
  const older = ['chief', 'judge'].includes(c.kind) || ['leonardo', 'leonardoCourt', 'locksmith', 'forestOwner'].includes(type);
  const suspect = ['casual', 'custody'].includes(c.kind) && !['leonardoCourt', 'forestOwner', 'locksmith'].includes(type);
  const width = c.kind === 'chief' ? 21 : c.kind === 'agent' ? 20 : female ? 18.5 : 19;
  const jaw = female ? 10 : c.kind === 'chief' ? 15 : suspect ? 12 : 14;
  const line = '#493b37';
  const draw = (d: string, fill: string, stroke = line, w = 0.65) =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const eyeColor = c.kind === 'longHair' ? '#648c91' : suspect ? '#758890' : c.kind === 'lab' ? '#739482' : '#6c7060';

  let f = draw(
    `M-${width} -8Q-${width + 3} -20 -8-23Q10-28 ${width}-13L${width} 3Q${width} 12 ${jaw} 18L5 23Q0 25-5 23L-${jaw} 18Q-${width} 11-${width} 3Z`,
    c.skin
  );
  f += draw(`M${width - 5}-15Q${width + 2} 1 ${width - 3} 12L6 23 0 23Q12 15 11 6L13-11Z`, '#815844', 'none', 0).replace(
    'fill="#815844"',
    'fill="#815844" opacity=".18"'
  );
  f += draw('M-12-10Q-3-17 8-12L4-4Q-7-6-13 0Z', '#fff0d2', 'none', 0).replace(
    'fill="#fff0d2"',
    'fill="#fff0d2" opacity=".18"'
  );

  for (const sign of [-1, 1]) {
    f += `<g transform="translate(${sign * (width + 1)} 1) scale(${sign} 1)">${draw(
      'M-1-4Q5-7 4 1Q4 8 0 8L-2 4Z',
      c.skin
    )}${draw('M0-2Q3-3 2 2L0 4', 'none', '#a77660', 0.65)}</g>`;
  }

  for (const sign of [-1, 1]) {
    const x = sign * 8;
    const open = expression === 'scared' || expression === 'surprised';
    f += `<g transform="translate(${x} 0) scale(1 ${Math.max(0.04, 1 - blink)})">`;
    f += draw(`M-5 0Q-1-${open ? 6 : 3.6} 5-.3Q1 ${open ? 4 : 2.5}-5 0Z`, '#f8f3e6', '#56443c', 0.7);
    f += `<ellipse cx=".3" cy="-.1" rx="2.15" ry="${open ? 3 : 2.3}" fill="${eyeColor}"/><ellipse cx=".4" cy="-.1" rx="1.05" ry="1.8" fill="#1d3035"/><circle cx="-.25" cy="-1.1" r=".7" fill="#fff"/>`;
    f += draw('M-4-3.1Q0-5 4-3.3', 'none', '#9d7058', 0.55);
    if (female) {
      f += draw(`M${sign * 4} -.8l${sign * 1.8}-1.3M${sign * 3} -1.6l${sign}-1.4`, 'none', '#4a3630', 0.65);
    }
    f += draw('M-3 3Q0 4.3 3 2.8', 'none', '#b38670', 0.5);
    f += '</g>';
  }

  const tilt = expression === 'angry' ? 3 : expression === 'sad' ? -2 : 0;
  f += draw(`M-14 ${-7 - tilt}Q-9 ${-10 - tilt}-3-7L-4-5Q-9-7-14-5Z`, c.hair, 'none', 0);
  f += draw(`M3-7Q9 ${-10 - tilt} 14 ${-7 - tilt}L14-5Q9-7 4-5Z`, c.hair, 'none', 0);
  f += draw('M1-4Q0 2-1 6L-3 8Q0 10 4 8M3 7l2 1', 'none', '#9c6a54', 0.65);
  f += draw('M0 0L-1 6 1 7', '#f7d8b3', 'none', 0).replace('fill="#f7d8b3"', 'fill="#f7d8b3" opacity=".6"');

  if (speech > 0.08) {
    f += `<ellipse cx="0" cy="15" rx="${3 + speech * 2}" ry="${1 + speech * 4}" fill="#633d38" stroke="#a67462" stroke-width=".7"/><path d="M-3 13Q0 14 3 13" stroke="#eee2d1" stroke-width="1.2"/>`;
  } else if (['surprised', 'scared'].includes(expression)) {
    f += `<ellipse cx="0" cy="15" rx="3" ry="4" fill="#694037" stroke="#ab7768" stroke-width=".8"/>`;
  } else if (expression === 'laughing') {
    f +=
      draw('M-6 12Q0 15 6 12Q4 22-2 19Q-5 17-6 12Z', '#6d3c36') +
      draw('M-4 13Q0 15 4 13L3 15H-3Z', '#f4eee1', 'none', 0);
  } else {
    const mid = expression === 'happy' || expression === 'confident' ? 17 : expression === 'sad' ? 11 : 14;
    f += draw(`M-6 14Q-2 ${mid - 1} 0 ${mid}Q2 ${mid - 1} 6 14`, 'none', female ? '#955e58' : '#865a4c', 0.85);
    f += draw(`M-3 ${mid + 2}Q0 ${mid + 3} 3 ${mid + 2}`, 'none', '#bd8b75', 0.65);
  }

  f += draw('M-4 20Q0 21 4 20', 'none', '#c18e73', 0.55);

  if (older) {
    f += draw(
      'M-9-14Q0-17 9-14M-8-11Q0-13 8-11M-14 2l-3 2m4 1l-3 3m29-6l3 2m-4 1l3 3M-8 8q-4 4-3 8m19-8q4 4 3 8',
      'none',
      '#ac7d66',
      0.55
    );
  }

  if ((c.kind === 'suit' && type !== 'leonardo') || suspect) {
    f += draw('M-17 9L-12 17-5 22H5L12 17 17 9 15 19 5 25-5 25-15 19Z', c.hair, 'none', 0).replace(
      `fill="${c.hair}"`,
      `fill="${c.hair}" opacity="${suspect ? '.12' : '.3'}"`
    );
    for (let i = 0; i < 15; i++) {
      const x = -13 + i * 1.8;
      const y = 20 - Math.abs(x) * 0.35;
      f += draw(`M${x} ${y}l.4 1.2`, 'none', '#574237', 0.35);
    }
  }

  // Hair silhouettes and strand direction differ across the cast
  let hair = '';
  if (c.kind === 'longHair') {
    hair = 'M-20 8Q-29-14-16-24Q-5-32 7-26Q24-27 21 3L17-6Q9-10 3-20Q-5-9-18-8Z';
  } else if (c.kind === 'bobHair') {
    hair = 'M-20 13Q-26-2-22-19Q-8-34 10-24Q24-19 20 13L16-9Q5-9-5-21Q-7-6-18-3Z';
  } else if (c.kind === 'lab') {
    hair = 'M-20 8Q-26-18-12-24Q7-30 19-19L21 7 17 2 15-14Q1-11-8-19L-17-9-17 6Z';
  } else if (c.kind === 'agent') {
    hair = 'M-20-2L-21-16Q-12-26 3-26Q18-25 21-14L20-1 16-6 15-14Q0-11-15-14L-16-3Z';
  } else if (suspect) {
    hair =
      'M-21 1L-22-13-18-20-13-25-5-26 1-29 5-26 11-27 15-22 20-19 22-10 19 2 16-6 12-16 6-12 1-16-5-12-11-16-16-9-17 3Z';
  } else {
    hair = 'M-21 3L-22-13Q-17-27-4-26L5-28Q19-27 21-15L20 2 17-2 15-15Q4-10-11-17L-17-8-17 3Z';
  }
  f += draw(hair, c.hair, '#3d3431', 0.8);

  for (let i = 0; i < 9; i++) {
    const x = -17 + i * 4;
    f += draw(`M${x} -17Q${x + 6} -24 ${x + 2} -24`, 'none', older ? '#e2ded0' : '#d6b58b', 0.6).replace(
      'fill="none"',
      'fill="none" opacity=".36"'
    );
  }

  if (older) {
    f += draw('M-19-10v8m2-11v7m36-4v8m-2-11v7', 'none', '#cac5bb', 0.8);
  }

  if (female) {
    for (const sign of [-1, 1]) {
      f += `<circle cx="${sign * 20}" cy="8" r="1.7" fill="#e3bd75" stroke="#947143" stroke-width=".5"/>`;
    }
  }

  if (c.kind === 'lab' || c.kind === 'judge') {
    f += `<g fill="none" stroke="#41505a" stroke-width=".9"><rect x="-15" y="-5" width="13" height="10" rx="4"/><rect x="2" y="-5" width="13" height="10" rx="4"/><path d="M-2-1h4m-17-2l-4-1m34 1l4-1"/></g><path d="M-13-3l5 1m12-1l5 1" stroke="#fff" stroke-opacity=".55" stroke-width=".7"/>`;
  }

  if (c.kind === 'officer') {
    f +=
      draw('M-23-14L-19-26Q0-34 19-26L23-14Z', c.coat) +
      draw('M-23-14Q0-5 24-14L20-10Q0-2-20-10Z', '#172638') +
      draw('M-21-17H21', 'none', '#8f9ca4', 0.7) +
      draw('M-3-25h6l1 5-4 3-4-3Z', c.accent);
  }

  return f + headDetails(type);
}

