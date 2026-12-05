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
} as const;
export type InvestigationType = keyof typeof INVESTIGATION_CAST;
export function isInvestigationType(type: string): type is InvestigationType {
  return Object.prototype.hasOwnProperty.call(INVESTIGATION_CAST, type);
}
