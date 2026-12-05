import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!DOCTYPE html><html><body><div id="lib"></div></body></html>');
global.window = dom.window as any;
global.document = dom.window.document as any;
global.HTMLElement = dom.window.HTMLElement as any;
global.HTMLButtonElement = dom.window.HTMLButtonElement as any;
global.HTMLInputElement = dom.window.HTMLInputElement as any;

import { AssetLibraryUI } from '../src/ui/assetLibraryUI';

let addedObjects: any[] = [];
let selectedBackground: string = '';

const container = dom.window.document.getElementById('lib')!;
const ui = new AssetLibraryUI(container, {
  onAddObject: (obj) => {
    addedObjects.push(obj);
  },
  onChangeBackground: (bg) => {
    selectedBackground = bg;
  },
  onSelectObject: (id) => {}
});

ui.render();

console.log('--- Testing Character Card Clicks ---');
const charsToTest = ['bob', 'leonardo', 'leonardoCourt', 'electronicsExpert', 'locksmith', 'lookout', 'monster', 'forestOwner'];
for (const charId of charsToTest) {
  const btn = container.querySelector(`#btn-add-${charId}`) as HTMLButtonElement;
  if (!btn) {
    throw new Error(`Button #btn-add-${charId} not found in DOM!`);
  }
  btn.click();
}
console.log(`Successfully clicked all 8 character buttons! Added: ${addedObjects.length} objects.`);
console.log('Added objects:', addedObjects.map(o => ({ asset: o.asset, label: o.label, pose: o.pose, scale: o.scale })));

console.log('--- Testing Background Card Clicks ---');
const bgsToTest = [
  'detective_office', 'antwerp_street', 'leonardo_office', 'vault_corridor',
  'vault_door', 'vault_inside_night', 'gang_hideout', 'forest_road',
  'police_lab', 'vault_monday_empty', 'courtroom', 'night_road', 'plain_dark'
];

for (const bgId of bgsToTest) {
  const bgCard = container.querySelector(`.bg-card[data-bg="${bgId}"]`) as HTMLElement;
  if (!bgCard) {
    throw new Error(`Background card for ${bgId} not found in DOM!`);
  }
  const btn = bgCard.querySelector('.btn-apply-bg') as HTMLButtonElement;
  if (!btn) {
    throw new Error(`Apply button in ${bgId} not found!`);
  }
  btn.click();
  if (selectedBackground !== bgId) {
    throw new Error(`Expected background ${bgId}, but got ${selectedBackground}`);
  }
}
console.log(`Successfully verified all 13 background cards! Last applied: ${selectedBackground}`);

console.log('ALL DOM AND EVENT TESTS PASSED 100%!');

