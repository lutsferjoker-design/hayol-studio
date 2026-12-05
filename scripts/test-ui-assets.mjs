import { JSDOM } from 'jsdom';
import fs from 'fs';

// Setup basic DOM
const dom = new JSDOM('<!DOCTYPE html><html><body><div id="library-container"></div></body></html>');
global.window = dom.window;
global.document = dom.window.document;
global.HTMLElement = dom.window.HTMLElement;
global.HTMLButtonElement = dom.window.HTMLButtonElement;
global.HTMLInputElement = dom.window.HTMLInputElement;

// Import compiled or transpile test
console.log('Checking built dist/index.html and dist bundle...');
const html = fs.readFileSync('dist/index.html', 'utf8');
const jsBundle = fs.readFileSync('dist/assets/' + fs.readdirSync('dist/assets').find(f => f.endsWith('.js')), 'utf8');

const checks = [
  // Characters
  'card-bob',
  'card-leonardo',
  'card-leonardoCourt',
  'card-electronicsExpert',
  'card-locksmith',
  'card-lookout',
  'card-monster',
  'card-forestOwner',
  // Backgrounds
  'detective_office',
  'antwerp_street',
  'leonardo_office',
  'vault_corridor',
  'vault_door',
  'vault_inside_night',
  'gang_hideout',
  'forest_road',
  'police_lab',
  'vault_monday_empty',
  'courtroom',
  'night_road',
  'plain_dark',
  // Props
  'halfEatenSandwich',
  'hairSprayCan',
  'emeraldPile',
];

let allPassed = true;
for (const check of checks) {
  const found = jsBundle.includes(check);
  console.log(`[${found ? 'PASS' : 'FAIL'}] ${check}`);
  if (!found) allPassed = false;
}

if (allPassed) {
  console.log('ALL ANTWERP ASSETS SUCCESSFULLY VERIFIED IN BUNDLE!');
} else {
  process.exit(1);
}

