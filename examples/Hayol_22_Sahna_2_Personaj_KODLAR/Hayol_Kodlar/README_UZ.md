# Hayol Studio — sahnalar va personajlar kodi

Jami 24 ta element: 22 ta sahna va 2 ta personaj (kentavr va ork).

## Ko‘rish
DEMO.html faylini Chrome yoki Edge bilan oching. Internet va o‘rnatish kerak emas.
Sahnani ro‘yxatdan tanlang. Pauza va SVG yuklab olish tugmalari mavjud.

## Kodlar
- src/scenes.ts — bog‘, port, kutubxona, billur g‘or (4).
- src/new-scenes.ts — sahro temiryo‘li, yomg‘irli ko‘cha, kuzgi ko‘l, observatoriya (4).
- src/bazaar.ts — kunduzgi va kechki o‘zbek bozori (2).
- src/forests.ts — quyoshli va tungi o‘rmon (2).
- src/crime-action.ts — 3 jinoyat joyi va 2 zombi sahnasi (5).
- src/tree-mysteries.ts — daraxt va archa tagidagi murda (2).
- src/bus-stops.ts — shahar, tungi yomg‘irli va qishloq bekatlari (3).
- src/fantasy-characters.ts — kentavr va ork (2).
- src/catalog.ts — barcha elementlar, nomlari va renderer funksiyalari.
- svg/ — 24 ta tayyor jonli SVG. Personajlar foni shaffof.
- catalog.json — elementlarning ID va tavsiflari.

## TypeScript loyihaga qo‘shish
src/ fayllarini birga ko‘chiring. Renderer SVG matnini qaytaradi:

```ts
import { centaur } from './src/fantasy-characters.ts';
import { cityBusStop } from './src/bus-stops.ts';
document.querySelector('#stage')!.innerHTML = cityBusStop();
// Personaj:
const characterSvg = centaur().replace(/<g data-backdrop="true">[\s\S]*?<\/g>/, '');
```

Animatsiya SVG animate/animateTransform orqali ishlaydi. Pauza: svg.pauseAnimations(); davom: svg.unpauseAnimations().
Bir sahnaning bir nechta nusxasini bir hujjatda ishlatsangiz, gradient ID va url(#...) havolalariga noyob prefiks bering.
.ts importlari uchun TypeScript allowImportingTsExtensions sozlamasini yoqing yoki importdagi .ts ni olib tashlang.

## SVG va demo qayta yaratish
Node.js 24 bilan paket papkasida: node generate.mjs

Bu sayt uchun yaratilgan mustaqil SVG rendererlar. Hayol Studio loyihangizdagi eski catalog.ts yoki suyak/poza tizimiga avtomatik integratsiya qilinmagan. Personajlar kutish holatidagi mayin animatsiyaga ega; yurish/jang pozalari to‘plami emas.
