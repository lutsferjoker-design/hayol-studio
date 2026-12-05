/** Stylized reconstruction roles, not portraits of real people. */
export const INVESTIGATION_CAST = {
  detective: { name: 'Detektiv', tags: ['detektiv', 'tergovchi', 'detective'], coat: '#596575', pants: '#283546', hair: '#483329', skin: '#edbb91', accent: '#cba757', kind: 'suit' },
  policeChief: { name: 'Politsiya boshlig‘i', tags: ['politsiya boshligi', 'police chief', 'boshliq'], coat: '#20384f', pants: '#1b293b', hair: '#92959a', skin: '#dca77e', accent: '#e4bf68', kind: 'chief' },
  fbiAgent: { name: 'FBI agenti', tags: ['fbi', 'fbi agenti', 'federal agent'], coat: '#253e58', pants: '#927d60', hair: '#251e22', skin: '#b67d58', accent: '#f1d481', kind: 'agent' },
  dnaExpert: { name: 'DNK mutaxassisi', tags: ['dnk mutaxassisi', 'dna expert', 'genealog', 'laborant'], coat: '#e5eaf0', pants: '#345561', hair: '#603b2a', skin: '#edc19f', accent: '#61b8c5', kind: 'lab' },
  policeOfficer: { name: 'Politsiyachi', tags: ['politsiyachi', 'police officer', 'ofitser'], coat: '#31506d', pants: '#25374d', hair: '#42342a', skin: '#dca983', accent: '#ccaa61', kind: 'officer' },
  suspect: { name: 'Gumondor', tags: ['gumondor', 'suspect'], coat: '#414955', pants: '#303a4a', hair: '#47372e', skin: '#e2b99c', accent: '#8596a5', kind: 'casual' },
  suspectCourt: { name: 'Gumondor — sud kiyimi', tags: ['sud kiyimi', 'suspect court'], coat: '#ba6b39', pants: '#a95e32', hair: '#47372e', skin: '#e2b99c', accent: '#e6b580', kind: 'custody' },
  judge: { name: 'Sudya', tags: ['sudya', 'judge'], coat: '#292c38', pants: '#222633', hair: '#a4a5aa', skin: '#cc9672', accent: '#eee7d6', kind: 'judge' },
  roommateOne: { name: 'Uy sherigi 1', tags: ['uy sherigi 1', 'roommate one'], coat: '#688a7e', pants: '#34465d', hair: '#d9b77b', skin: '#eec8a5', accent: '#d6e5cf', kind: 'longHair' },
  roommateTwo: { name: 'Uy sherigi 2', tags: ['uy sherigi 2', 'roommate two'], coat: '#916b88', pants: '#2f3c50', hair: '#4c302c', skin: '#ddb293', accent: '#e6c6da', kind: 'bobHair' },
  // Antwerp Heist Cast
  bob: { name: 'Bob', tags: ['bob', 'host', 'bobs case files'], coat: '#596575', pants: '#283546', hair: '#483329', skin: '#edbb91', accent: '#9b2f3a', kind: 'suit' },
  leonardo: { name: 'Leonardo Notarbartolo', tags: ['leonardo', 'notarbartolo'], coat: '#2e3440', pants: '#2e3440', hair: '#8a8f98', skin: '#e2b99c', accent: '#7b2d3b', kind: 'suit' },
  leonardoCourt: { name: 'Leonardo — sud kiyimi', tags: ['leonardo court', 'leonardo orange'], coat: '#ba6b39', pants: '#a95e32', hair: '#8a8f98', skin: '#e2b99c', accent: '#e6b580', kind: 'custody' },
  electronicsExpert: { name: 'Elektronika mutaxassisi (The Genius)', tags: ['electronics expert', 'genius', 'elektronik'], coat: '#1f232b', pants: '#2a3140', hair: '#3b2a22', skin: '#edbb91', accent: '#f1d481', kind: 'casual' },
  locksmith: { name: 'Qulf ustasi (The King of Keys)', tags: ['locksmith', 'king of keys', 'kalit ustasi'], coat: '#a95e32', pants: '#3b3026', hair: '#9aa0a8', skin: '#cc9672', accent: '#cba757', kind: 'casual' },
  lookout: { name: 'Kuzatuvchi (Speedy)', tags: ['lookout', 'speedy', 'kuzatuvchi'], coat: '#25374d', pants: '#34465d', hair: '#292932', skin: '#dca983', accent: '#aab8c7', kind: 'casual' },
  monster: { name: 'Maxluq (The Monster)', tags: ['monster', 'the monster', 'siluet'], coat: '#111827', pants: '#0b0f19', hair: '#05070a', skin: '#111827', accent: '#111827', kind: 'casual' },
  forestOwner: { name: 'O‘rmon egasi (August Van Camp)', tags: ['forest owner', 'august van camp', 'fermer'], coat: '#7a5a3a', pants: '#3c4a3a', hair: '#eeeeea', skin: '#dca77e', accent: '#a64040', kind: 'casual' },
} as const;

export type InvestigationType = keyof typeof INVESTIGATION_CAST;

export function isInvestigationType(type: string): type is InvestigationType {
  return Object.prototype.hasOwnProperty.call(INVESTIGATION_CAST, type);
}

export function resolveInvestigationType(raw?: string): InvestigationType | undefined {
  if (!raw) return undefined;
  if (isInvestigationType(raw)) return raw;

  const lower = raw.toLowerCase().replace(/[-_\s]+/g, '');
  for (const [key, cast] of Object.entries(INVESTIGATION_CAST)) {
    if (key.toLowerCase() === lower) return key as InvestigationType;
    if (cast.name.toLowerCase().replace(/[-_\s]+/g, '') === lower) return key as InvestigationType;
    for (const tag of cast.tags) {
      if (tag.toLowerCase().replace(/[-_\s]+/g, '') === lower) return key as InvestigationType;
    }
  }

  // Common aliases & partials
  if (lower.includes('policechief') || lower.includes('politsiyaboshlig') || lower.includes('chief')) return 'policeChief';
  if (lower.includes('fbi') || lower.includes('federalagent')) return 'fbiAgent';
  if (lower.includes('dna') || lower.includes('dnk') || lower.includes('genealog') || lower.includes('laborant')) return 'dnaExpert';
  if (lower.includes('court') || lower.includes('custody') || lower.includes('sudkiyimi') || lower.includes('gumondorsud')) return 'suspectCourt';
  if (lower.includes('suspect') || lower.includes('gumondor') || lower.includes('kohberger')) return 'suspect';
  if (lower.includes('judge') || lower.includes('sudya')) return 'judge';
  if (lower.includes('roommate1') || lower.includes('roommateone') || lower.includes('uysherigi1') || lower.includes('dylan')) return 'roommateOne';
  if (lower.includes('roommate2') || lower.includes('roommatetwo') || lower.includes('uysherigi2') || lower.includes('bethany')) return 'roommateTwo';
  if (lower.includes('policeofficer') || lower.includes('ofitser') || lower.includes('politsiyachi')) return 'policeOfficer';
  if (lower.includes('detective') || lower.includes('tergovchi') || lower.includes('detektiv')) return 'detective';

  return undefined;
}
