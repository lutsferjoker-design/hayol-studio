import { ANTWERP_SCENES } from '../src/movie/antwerpMovie.ts';

for (let i = 16; i <= 21; i++) {
  const sc = ANTWERP_SCENES[i];
  if (sc) {
    console.log(`Index ${i} (Kadr ${i+1}): shotId=${sc.shotId}, title=${sc.title}, bgId=${sc.bgId}`);
    console.log(`  Audio: ${sc.audioEn}`);
    console.log(`  SubEn: ${sc.subEn}`);
  }
}

