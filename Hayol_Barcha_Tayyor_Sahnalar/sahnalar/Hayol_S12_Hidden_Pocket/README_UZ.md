# Hayol Studio — S12: yashirin cho‘ntak

1280×720 (16:9). 1940-yillar patologiya xonasidagi po‘lat stolda shim, ochilgan yashirin cho‘ntak va yirtilgan bo‘sh qog‘oz parchasi. Bu badiiy rekonstruksiya.

## Ko‘rish
ZIP faylni oching va DEMO.html faylini Chrome, Edge yoki Firefox brauzerida oching. Internet, server yoki o‘rnatish talab qilinmaydi. Tanlash ro‘yxatida to‘liq sahna, yaqin plan va shaffof buyumlar bor. Pauza / Davom ettirish, Boshidan, SVG yuklab olish va To‘liq ekran tugmalari mavjud.

To‘liq sahnada ventilyator aylanadi, parda va osma chiroq sekin tebranadi, yorug‘lik va mayda chang zarralari harakatlanadi. Yaqin planda po‘lat aksining yengil o‘zgarishi bor. Shim va qog‘oz joyidan siljimaydi. Shaffof buyumlar varianti kompoziting uchun statik SVG bo‘lib, katakli fon faqat demoda ko‘rsatiladi. Personaj qo‘shilmagan.

## Paket
- src/hidden-pocket.ts — asosiy SVG chizish funksiyasi va SMIL animatsiya kodi.
- src/catalog.ts — sahna katalogi yozuvi.
- svg/s12_pocket_scene.svg — mustaqil jonli to‘liq sahna.
- svg/s12_pocket_closeup.svg — yaqin plan.
- svg/s12_pocket_props.svg — shaffof shim va qog‘oz.
- DEMO.html — barcha SVG variantlari ichiga joylangan offline demo.
- PREVIEW.png va DETAIL.png — statik namunalar.
- JONLI_PREVIEW.gif — 6 soniyali harakat namunasi, 800×450.
- generate.mjs va tsconfig.json — qayta yaratish va tur tekshiruvi.

## Loyihaga qo‘shish
Mavjud katalogni almashtirmang. Yangi funksiyani import qilib, yangi sahna yozuvini mavjud ro‘yxatga qo‘shing:

```ts
import { hiddenPocket } from './hidden-pocket.ts';
const svgMarkup = hiddenPocket('scene'); // 'closeup' yoki 'props' ham mumkin
```

Har bir SVGni alohida konteynerda ishlating. Bir sahnaning bir nechta SVG nusxasi bir hujjatda inline ishlatilsa, gradient va guruh IDlarini noyob prefiks bilan ajrating.

SVG guruhlari: vintage-trousers, left-trouser-leg, right-trouser-leg, waistband, hidden-pocket, torn-paper. Matn yoki tarixiy hujjat yozuvi qog‘ozga kiritilmagan.

Node.js 24 yordamida paket papkasida `node generate.mjs` ni ishga tushiring. TypeScript tekshiruvi: `npx tsc -p tsconfig.json` (TypeScript o‘rnatilgan bo‘lishi kerak). Demo foydalanish uchun Node.js kerak emas.

## Tekshiruv
TypeScript strict tekshiruvi, SVG XML tuzilishi, noyob IDlar va 1280×720 o‘lchamlari tekshirildi. Demo JavaScript sintaksisi, boshlanishi, ko‘rinish tanlash, pauza/davom ettirish va qayta boshlash mantiqi DOM o‘rnini bosuvchi obyektlar bilan tekshirildi. PNGlar ko‘zdan kechirildi, turli vaqtdagi kadrlar farqi tasdiqlandi.

Brauzerdagi jonli tekshiruv bajarilmadi: ushbu muhitda Chromium ishga tushmadi. GIF brauzerdan yozib olinmagan; SVG animatsiyalarining vaqt bo‘yicha hisoblangan kadrlaridan yig‘ilgan. MP4 va audio paketga kiritilmagan.

Keyingi kompozitsiya: S13 — qorong‘i stol, yirtilgan qog‘oz parchasi va ochiq qizil she’riy kitob.
