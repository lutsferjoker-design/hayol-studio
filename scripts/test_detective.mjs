import fs from 'fs';
import { JSDOM } from 'jsdom';
import { Resvg } from '@resvg/resvg-js';

const html = fs.readFileSync('namuna/Detektiv kanal – Opening (2D noir).html', 'utf8');
const dom = new JSDOM(html, {
  runScripts: 'dangerously',
  beforeParse(window) {
    window.requestAnimationFrame = () => {};
  }
});
const win = dom.window;

// Check elements
console.log('City children:', win.document.getElementById('city')?.children.length);
console.log('Rain children:', win.document.getElementById('rain')?.children.length);
console.log('tp1 text:', win.document.getElementById('tp1')?.textContent);

// Set title and tag
win.document.querySelectorAll('.ttext').forEach(e => {
  e.textContent = 'DETEKTIV';
});
const tag = win.document.getElementById('tag');
if (tag) tag.textContent = 'HAQIQATNI FOSH ETAMIZ';

const svg = win.document.querySelector('svg');
svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');

console.log('SVG length:', svg.outerHTML.length);
const resvg = new Resvg(svg.outerHTML, { fitTo: { mode: 'width', value: 1280 } });
const png = resvg.render().asPng();
console.log('Detective opening base frame rendered! PNG size:', png.length);

