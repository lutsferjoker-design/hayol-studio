import { renderShot } from './render_all_shots_parallel.mjs';

async function main() {
  console.log('Rendering 19_shot_10a.mp4 (60 FPS, animated fluttering documents & random organic rain)...');
  await renderShot(18, true);
  console.log('Done rendering 19_shot_10a.mp4!');
}

main().catch(err => {
  console.error('Error rendering shot 19:', err);
  process.exit(1);
});

