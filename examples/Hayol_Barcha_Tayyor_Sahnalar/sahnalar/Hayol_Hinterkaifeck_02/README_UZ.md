# Hayol Studio — 2-sahna: Hinterkaifeck fermasi

Ssenariydagi 2-kadr: qorli tun, ferma, yorug‘ derazada noma’lum shaxs silueti. Badiiy rekonstruksiya; ferma arxitekturasi tarixiy nusxa sifatida da’vo qilinmaydi. Qo‘shimcha odamlar qo‘shilmagan. Avvalgi sahna fayllari o‘zgartirilmagan.

## Ishga tushirish
ZIP’ni chiqarib, DEMO.html faylini brauzerda oching. Internet, server, Node.js yoki boshqa dastur o‘rnatish kerak emas. Barcha chizmalar va boshqaruv kodi HTML ichida.

## Boshqaruv
- Tanlash: to‘liq sahna, personajsiz fon, shaffof fondagi siluet.
- Pauza / Davom ettirish: barcha SVG animatsiyalarini birga boshqaradi.
- Boshidan: animatsiyalarni qayta boshlaydi.
- SVG yuklab olish: tanlangan variantni alohida saqlaydi.
- To‘liq ekran: sahnani ekranga yoyadi.

## Jonli elementlar
1. Old va orqa plandagi qor parchalari shamolda qiya uchadi.
2. O‘rmon archalari va old plandagi yalang‘och shoxlar tebranadi.
3. Mo‘ridan tutun yuqoriga va yon tomonga suzib, asta yo‘qoladi.
4. Bulutlar oy oldidan o‘tadi.
5. Yer yuzida shamol haydayotgan qor chiziqlari siljiydi.
6. Deraza yorug‘ligi mayin o‘zgaradi.
7. Noma’lum shaxsning boshi sekin buriladi. Yuz tafsilotlari ataylab berilmagan.

Kamera statik: sahnaning jonliligi muhitning o‘zidagi harakatlardan keladi. Ovoz, musiqa va MP4 bu paketga kiritilmagan.

## Fayllar
- src/hinterkaifeck.ts — hinterkaifeckNight(view) TypeScript render funksiyasi.
- src/catalog.ts — mavjud katalog shakliga mos bitta sahna yozuvi.
- svg/hinterkaifeck_scene.svg — to‘liq jonli sahna, 1280×720.
- svg/hinterkaifeck_background.svg — odamsiz jonli fon, 1280×720.
- svg/hinterkaifeck_character.svg — shaffof fondagi alohida siluet; sahnadagi koordinatalari saqlangan.
- DEMO.html — internetsiz ishlaydigan demo.
- JONLI_PREVIEW.gif — 6 soniyali animatsiya namunasi.
- PREVIEW.png — statik tasvir.
- generate.mjs — SVG va demoni qayta yaratish.
- tsconfig.json — TypeScript tekshiruvi.

SVG guruhlari: background, farmhouse, barn, forest-0, forest-1, unknown-silhouette, silhouette-body, silhouette-head, window-frame, chimney-smoke, foreground-fence, falling-snow, wind-streaks.

## Loyihaga qo‘shish
Faqat yangi hinterkaifeck.ts faylini src ichiga ko‘chiring. Mavjud catalog.ts faylini almashtirmang; paketdagi import va yangi yozuvni unga qo‘shing. view parametri: 'scene', 'background', 'character'. render() SVG matnini qaytaradi.

Qayta yaratish uchun Node.js 24 bilan paket papkasida `node generate.mjs` bajaring. TypeScript o‘rnatilgan muhitda `tsc -p tsconfig.json` bilan tekshiring. Faqat demo ko‘rish uchun bu buyruqlar kerak emas.

## Tekshiruv va cheklov
TypeScript strict/noEmit, HTML JavaScript sintaksisi, SVG XML tuzilishi, takrorlanmas ID’lar, qatlamlar va 1280×720 format tekshirildi. Statik render ko‘zdan kechirildi. GIF kadrlari SVG animatsiya qiymatlarini vaqt bo‘yicha hisoblash orqali yaratilgan; brauzer ekran yozuvi emas. Turli vaqtdagi kadrlar farq qilishi tekshirildi.

Brauzerdagi tugmalar, SMIL ijrosi va fullscreen bu muhitda jonli tekshirilmagan. Oldingi urinishda Chromium muhitning socket cheklovi sabab ishga tushmagan.
