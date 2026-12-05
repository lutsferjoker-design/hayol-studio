import { renderShot } from './render_all_shots_parallel.mjs';

const idx = parseInt(process.argv[2] ?? '0', 10);
console.log(`Starting single render for index ${idx}...`);
await renderShot(idx, true);
console.log(`Finished single render for index ${idx}!`);

