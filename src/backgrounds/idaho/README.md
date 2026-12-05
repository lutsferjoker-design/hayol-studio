# Idaho hikoyasi — 6 ta jonli fon (TypeScript, kutubxonasiz)

Fayllar: core.ts (yordamchilar), town.ts, house.ts, station.ts, lab.ts, home.ts, court.ts, index.ts
Papkani loyihangizga nusxalang, masalan: src/backgrounds/idaho/

## Ulash
```ts
import { IDAHO_BACKGROUNDS, mountBackground } from './backgrounds/idaho';

const svg = draw.node as unknown as SVGElement;           // SVG.js: draw.node
const bg = mountBackground(IDAHO_BACKGROUNDS[1], svg);    // 0..5 = 1..6-sahna
svg.insertBefore(bg.group, svg.firstChild);               // personajlar ORQASIDA tursin

// har kadrda (t — soniyalarda):
bg.update(t, { dawn });         // ikkinchi parametr ixtiyoriy
// sahna almashganda:
bg.remove();
```
update(t, state) — sof funksiya: bir xil t har doim bir xil kadr beradi, shuning uchun
WebM eksportida kadrma-kadr (t = frame / fps) chaqirsangiz ham to'g'ri chiqadi.

## Rejissyor qiymatlari (state, 0..1, hammasi ixtiyoriy)
| Fon | state | Nima qiladi |
|---|---|---|
| 1 town | vigil | 6-sahna oxirida 4 ta sham paydo bo'ladi |
| 2 house | dawn | 0 = tun, 1 = ertalab + politsiya lentasi |
| 4 lab | treeGrowth | oila daraxti o'sishi (bermasangiz o'zi takrorlanadi) |
| 5 home | sirens | politsiya chiroqlari (qizil/ko'k) |

## Hayotiy elementlar
1 town: yulduzlar, bulutlar, derazalar, chiroq, soat, qor.
2 house: oy/bulut, daraxtlar, tuman, deraza va ayvon chirog'i, lenta.
3 station: doska kartalari, xarita nuqtalari va mashina, soat, kameralar, bug', chang.
4 lab: DNK spirali, oila daraxti, sentrifuga, pufakchalar, noutbuk, LEDlar.
5 home: tong quyoshi, mo'ri tutuni, qor, daraxtlar, sirena.
6 court: bayroqlar, shamdonlar, tarozi, yorug'lik nurlari va chang, soat.
