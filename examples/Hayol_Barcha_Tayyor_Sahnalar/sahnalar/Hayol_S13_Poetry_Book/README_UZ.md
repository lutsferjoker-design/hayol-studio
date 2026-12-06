# Hayol Studio — S13: qorong‘i stol, qog‘oz va kitob

1280×720, 16:9. Qorong‘iga singib ketadigan fon, yagona iliq osma chiroq, yog‘och stol. Chapda kichik yirtilgan sarg‘ish qog‘oz, o‘ngda oltin hoshiyali to‘q qizil kitob. Oxirgi sahifaning pastki burchagi yirtilgan. Badiiy rekonstruksiya; sahifalardagi chiziqlar bezak, haqiqiy matn nusxasi emas.

## Ishga tushirish
ZIPni alohida papkaga oching, DEMO.html faylini brauzerda oching. Demo internetsiz, server va o‘rnatishsiz ishlaydi. Boshqaruvlar: ko‘rinishni tanlash, Pauza / Davom ettirish, Boshidan, SVG yuklab olish, To‘liq ekran.

4 ko‘rinish:
1. To‘liq sahna — stol, chiroq va buyumlar.
2. Yaqin plan — kitob va qog‘ozni kattaroq ko‘rish.
3. Bo‘sh jonli stol — buyumlarsiz fon, keyin boshqa rekvizit qo‘shish uchun.
4. Shaffof kitob va qog‘oz — alohida qatlam. Katakli fon faqat demoda, SVG ichida yo‘q.

Chiroq va uning nuri sekin tebranadi, yorug‘lik kuchi mayin o‘zgaradi, chang zarralari suzadi, sahifa cheti yengil ko‘tariladi. Qog‘oz stol ustida qoladi. Kamera qimirlamaydi. Personajlar qo‘shilmagan.

## Fayllar
- src/poetry-book.ts — TypeScript chizish funksiyasi va SVG SMIL animatsiyalari.
- src/catalog.ts — mavjud katalog uslubidagi yangi yozuv.
- svg/s13_book_scene.svg — to‘liq jonli sahna.
- svg/s13_book_closeup.svg — yaqin plan.
- svg/s13_book_empty.svg — bo‘sh jonli stol.
- svg/s13_book_props.svg — shaffof buyumlar.
- DEMO.html — barcha variantlar ichiga joylangan offline demo.
- PREVIEW.png, DETAIL.png — statik namunalar.
- JONLI_PREVIEW.gif — 800×450, taxminan 6 soniyali harakat namunasi.
- generate.mjs, tsconfig.json — qayta yaratish va tekshirish.

## Loyihaga qo‘shish
Mavjud fayllarni almashtirmang. Yangi modulni import qilib, yangi katalog yozuvini qo‘shing:

```ts
import { poetryBook } from './poetry-book.ts';
const markup = poetryBook('scene');
// 'closeup', 'empty', 'props' ham mavjud
```

Alohida SVG guruhlari: s13-desk, s13-hanging-lamp, s13-lamp-glow, s13-floating-dust, s13-open-book, s13-red-cover, s13-page-block, s13-last-spread, s13-page-curl, s13-torn-paper. Ranglar gradientlarda, tezliklar animate / animateTransform elementlarining dur qiymatlarida o‘zgartiriladi.

Bir SVGning bir nechta nusxasi bir HTMLda inline joylashtirilsa, ID va ularga havolalarga har nusxa uchun noyob prefiks qo‘shing. SVGni alohida fayl sifatida ham brauzerda ochish mumkin; PNG statik ko‘rinishdir.

Qayta yaratish: Node.js 24 bilan shu papkada `node generate.mjs`. Tekshiruv: TypeScript o‘rnatilgan muhitda `npx tsc -p tsconfig.json`. Oddiy demo ko‘rish uchun Node.js kerak emas.

## Tekshiruv holati
TypeScript strict tekshiruvi o‘tdi. 4 SVG XML sifatida ochildi, o‘lchamlar, noyob IDlar va variantlardagi guruhlar tekshirildi. Demo JavaScript sintaksisi, dastlabki yuklanishi, 4 variant tanlash, pauza/davom ettirish va qayta boshlash mantiqi DOM o‘rnini bosuvchi obyektlarda tekshirildi. PNG namunalar ko‘zdan kechirildi. GIF kadrlarida harakat borligi tasdiqlandi.

Brauzerdagi jonli tekshiruv bajarilmadi. GIF brauzer yozuvi emas: SVG animatsiyalarining vaqt bo‘yicha hisoblangan kadrlaridan yig‘ilgan. Yakuniy video olishdan oldin o‘z brauzeringizda DEMO.htmlni tekshiring. Paketda MP4 yoki audio yo‘q.

Keyingi sahna: S14 — 1940-yillar mashinasining orqa o‘rindig‘idagi qizil kitob.
