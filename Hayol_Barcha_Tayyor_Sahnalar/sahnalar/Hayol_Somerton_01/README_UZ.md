# Hayol Studio — 01: Somerton, tongdagi sohil

## Ochish
ZIP paketni to‘liq chiqaring va DEMO.html faylini Chrome, Edge yoki Firefox’da oching. Internet yoki server talab qilinmaydi. Ovoz va tayyor MP4 kiritilmagan.

## Boshqarish
- Tanlash: to‘liq sahna, odamsiz fon yoki shaffof fondagi personaj.
- Pauza / Davom ettirish: SVG animatsiyalarini to‘xtatadi yoki davom ettiradi.
- Boshidan: kamera va barcha animatsiyalarni boshidan boshlaydi.
- SVG yuklab olish: tanlangan jonli SVG faylini saqlaydi.
- To‘liq ekran: faqat sahnani kattalashtiradi.

## Tarkib
- src/somerton.ts — asosiy TypeScript chizish funksiyasi.
- src/catalog.ts — avvalgi katalogga mos yangi sahna yozuvi.
- svg/somerton_scene.svg — 1280×720 to‘liq sahna.
- svg/somerton_background.svg — personajsiz jonli fon.
- svg/somerton_character.svg — shaffof fondagi harakatsiz personaj.
- DEMO.html — barcha SVG ichiga joylangan, mustaqil demo.
- PREVIEW.png — harakatsiz ko‘rinish, animatsiya emas.
- generate.mjs — SVG va HTML’ni qayta yaratadi.
- tsconfig.json — qat’iy TypeScript tekshiruvi.

## Harakat va tuzilish
SVG SMIL animatsiyasi: to‘lqinlar, suv yaltirashi va bulutlar takrorlanadi. Kamera 18 soniyada 6% yaqinlashadi va oxirgi holatda qoladi. Boshidan tugmasi uni qayta boshlaydi. Somerton personaji jasad sifatida tasvirlangani uchun nafas, ko‘z yoki tana animatsiyasi qo‘shilmagan. Bu suratga asoslangan portret emas, badiiy rekonstruksiya.

Bosh, bo‘yin, gavda, chap/o‘ng yuqori qo‘l, bilak, kaft va oyoqlar alohida ID’li SVG guruhlarda. Fon va personaj funksiyada alohida saqlanadi. Boshqa odamlar qo‘shilmagan.

## Mavjud loyiha bilan ishlash
Namuna ZIP o‘zgartirilmagan. Yangi somerton.ts faylini loyihangiz src papkasiga ko‘chiring. Eski catalog.ts faylini bu paketdagi bilan almashtirmang. Uning importini va bitta sahna yozuvini mavjud katalogingizga qo‘shing. render() SVG matnini qaytaradi — namuna loyihadagi kabi.

Funksiya: somertonDawn(view, camera).
view: 'scene', 'background', 'character'.
camera: false berilsa kamera yaqinlashuvi o‘chadi.

Qayta yaratish: Node.js 24 bilan paket papkasida `node generate.mjs`.
Tekshirish: TypeScript o‘rnatilgan muhitda `tsc -p tsconfig.json`.
Demo uchun Node yoki TypeScript kerak emas.

## Bajarilgan tekshiruvlar
- TypeScript strict/noEmit: o‘tdi.
- Uch SVG XML sifatida ochildi; ID’lar takrorlanmaydi; viewBox 1280×720.
- HTML ichidagi JavaScript sintaksisi tekshirildi.
- PNG renderi ko‘zdan kechirildi.
- Brauzer tekshiruvi tugallanmagan: Chromium ishga tushishi muhitdagi socket cheklovi sabab bloklandi. Tugmalar, SMIL va fullscreen jonli brauzerda tasdiqlanmagan.

## Yangilangan jonli ko‘rinish
To‘lqinlar harakati kuchaytirildi, qirg‘oq ko‘pigi oldinga-orqaga siljiydi, bulutlar sezilarli suzadi va old planda o‘tlar shamolda tebranadi. JONLI_PREVIEW.gif — SVG animatsiya qiymatlaridan hisoblangan 6 soniyali namuna; brauzer yozuvi emas. GIF’da kamera o‘chirilgan. To‘liq sifat va boshqaruv DEMO.html ichida. Brauzerdagi jonli tekshiruv avvalgi muhit cheklovi sabab hanuz bajarilmagan.
