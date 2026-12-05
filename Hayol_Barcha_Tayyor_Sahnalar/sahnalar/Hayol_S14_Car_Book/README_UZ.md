# Hayol Studio — S14: mashina o‘rindig‘idagi kitob

1280×720, 16:9. 1940-yillar uslubidagi mashina saloni, eskirgan jigarrang charm o‘rindiq, to‘q qizil va oltin hoshiyali yopiq kitob, tungi ko‘cha. Badiiy rekonstruksiya; aniq avtomobil modelining texnik nusxasi emas. Personajlar yo‘q.

## Ko‘rish
ZIPni oching va DEMO.html faylini brauzerda ishga tushiring. Internet, server yoki paket o‘rnatish talab qilinmaydi. Ko‘rinish tanlash, Pauza / Davom ettirish, Boshidan, SVG yuklab olish va To‘liq ekran tugmalari bor.

4 variant:
1. To‘liq sahna — salon, o‘rindiq, deraza va kitob.
2. Yaqin plan — o‘rindiqdagi kitobga yaqinroq kadr.
3. Kitobsiz jonli salon — boshqa buyumlarni qo‘shish uchun fon.
4. Shaffof yopiq kitob — alohida SVG qatlam. Katakli fon demoga tegishli, SVGga kiritilmagan.

Deraza ortidagi binolar va ko‘cha chiroqlari 12 soniyada uzluksiz takrorlanib siljiydi. Oyna aksi va salonga tushuvchi iliq yorug‘lik 6 soniyalik davrda o‘tadi. Kitob yo‘l tebranishiga mos juda yengil qimirlaydi. Kamera qotirilgan.

## Paket
- src/car-book.ts — TypeScript funksiyasi, SVG chizma va SMIL animatsiyalari.
- src/catalog.ts — katalog uchun sahna yozuvi.
- svg/s14_car_scene.svg — to‘liq sahna.
- svg/s14_car_closeup.svg — yaqin plan.
- svg/s14_car_empty.svg — kitobsiz salon.
- svg/s14_car_props.svg — shaffof kitob.
- DEMO.html — barcha variantlar ichiga joylangan offline demo.
- PREVIEW.png, DETAIL.png — statik namunalar.
- JONLI_PREVIEW.gif — 800×450, taxminan 12 soniyali harakat namunasi.
- generate.mjs, tsconfig.json — qayta yaratish va TypeScript tekshiruvi.

## Loyihaga ulash
Mavjud fayllarni almashtirmang. Yangi modulni qo‘shib, mavjud katalogga yangi yozuv kiriting:

```ts
import { carBook } from './car-book.ts';
const markup = carBook('scene');
// 'closeup', 'empty', 'props' variantlari ham mavjud.
```

Guruhlar: s14-interior, s14-night-street, s14-moving-street, s14-window-reflection, s14-leather-bench, s14-book, s14-book-cover, s14-passing-light, s14-front-seat-silhouettes. Ranglar defs ichidagi gradientlarda; harakat tezligi animate / animateTransform elementlarining dur atributida boshqariladi. Chiroq va ko‘cha davrlarini uyg‘un saqlash uchun 12 va 6 soniyalik nisbatni saqlash tavsiya etiladi.

Bitta hujjatga bir sahnaning bir nechta SVG nusxasini inline qo‘shsangiz, ID va ularga havolalarni noyob prefikslar bilan ajrating. SVG faylini mustaqil ochish ham mumkin.

Qayta yaratish uchun Node.js 24 bilan paket papkasida `node generate.mjs`. TypeScript o‘rnatilgan muhitda tekshirish: `npx tsc -p tsconfig.json`. Tayyor demoni ko‘rish uchun Node.js kerak emas.

## Tekshiruv holati
TypeScript strict tekshiruvi o‘tdi. Barcha SVGlar XML sifatida ochildi; o‘lchamlar, noyob IDlar, variantlar guruhlari tekshirildi. JavaScript sintaksisi, demoning boshlanishi, 4 variant tanlash, pauza/davom ettirish va qayta boshlash mantiqi DOM o‘rnini bosuvchi obyektlarda tekshirildi. PNGlar ko‘zdan kechirildi; turli vaqtdagi animatsiya kadrlarining farqi tasdiqlandi.

Brauzerdagi jonli tekshiruv bajarilmadi. GIF brauzerdan yozib olinmagan, SVG animatsiyalarining vaqt bo‘yicha hisoblangan kadrlaridan tuzilgan. Yakuniy video olishdan oldin o‘z brauzeringizda DEMO.htmlni tekshiring. MP4 va audio paketda yo‘q.

Keyingi sahna: S15 — kitobning ichki orqa muqovasidagi besh qator tushunarsiz qalam yozuvlari.
