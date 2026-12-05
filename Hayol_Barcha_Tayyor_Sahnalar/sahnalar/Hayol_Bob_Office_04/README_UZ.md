# Hayol Studio — 4-sahna: Bobning detektiv xonasi

Ssenariydagi 4-kadr uchun jonli sahna. Xona fonini keyin 20, 35 va 48-kadrlarda ham ishlatish mumkin; o‘sha kadrlarning alohida harakatlari bu paketga kiritilmagan.

## Ochish
ZIP paketni kompyuterga yuklab oling, papkaga chiqaring va DEMO.html faylini Chrome, Edge yoki Firefox orqali oching. Internet, server yoki qo‘shimcha kutubxona kerak emas. HTML barcha SVG va boshqaruv kodini o‘z ichiga oladi.

## Tanlash va tugmalar
- To‘liq sahna: xona, buyumlar va Bob.
- Faqat fon: personajsiz jonli xona.
- Shaffof personaj: alohida Bob, sahnadagi o‘lcham va koordinatalari saqlangan.
- Pauza / Davom ettirish: SVG animatsiyalarining vaqtini boshqaradi.
- Boshidan: animatsiyalarni qayta boshlaydi.
- SVG yuklab olish: tanlangan variantni saqlaydi.
- To‘liq ekran: sahnani ekranga yoyadi.

## Jonli elementlar
Oynada qiya yomg‘ir; qahvadan ko‘tarilib so‘nuvchi bug‘; soatning aylanuvchi sekund mili; xaritadagi uchta kengayib-so‘nuvchi belgi. Bobning gavdasi nafas olishga o‘xshab mayin ko‘tariladi; xaritaga ishora qilayotgan qo‘li tebranadi. Kamera statik. Ovoz, gapirish uchun lab animatsiyasi va MP4 kiritilmagan.

Bob dizayni: jigarrang fedora, dumaloq ko‘zoynak, kalta soqol chiziqlari, tan rang palto, to‘q kostyum, qizil galstuk. Bosh, gavda, chap/o‘ng qo‘l, bilaklar, kaftlar va oyoqlar alohida SVG guruhlarida. Yuz, soch, kiyim choklari, tugmalar, kamar, barmoqlar va oyoq kiyimi detallari bor.

Xarita badiiy sxema, aniq geografik xarita emas. Belgilar: Norvegiya — Isdal, Germaniya — Hinterkaifeck, Avstraliya — Somerton. Kartochkalarda voqea nomlari va yillari keltirilgan.

## Fayllar
- src/office.ts — bobOffice(view) TypeScript funksiyasi.
- src/catalog.ts — mavjud katalogga mos yangi yozuv.
- svg/office_scene.svg — to‘liq sahna.
- svg/office_background.svg — personajsiz fon.
- svg/office_character.svg — shaffof Bob.
- DEMO.html — internetsiz demo.
- PREVIEW.png — statik ko‘rinish.
- JONLI_PREVIEW.gif — 6 soniyali harakat namunasi.
- generate.mjs — SVG va HTML yaratish.
- tsconfig.json — strict TypeScript sozlamalari.

Barcha SVG: 1280×720, 16:9. Pure render funksiyasi SVG matnini qaytaradi, animatsiyalar SVG SMIL formatida.

## Loyihaga qo‘shish
Yangi office.ts faylini loyihangiz src papkasiga ko‘chiring. Mavjud catalog.ts faylini almashtirmang. Paketdagi import va bir sahna yozuvini unga qo‘shing. bobOffice(view) parametri: 'scene', 'background', 'character'. Avvalgi uch sahna o‘zgartirilmagan.

Qayta yaratish: Node.js 24 bilan paket papkasida `node generate.mjs`.
Tekshirish: TypeScript o‘rnatilgan muhitda `tsc -p tsconfig.json`.
Demo ko‘rish uchun Node.js kerak emas.

## Tekshiruv va cheklov
TypeScript strict/noEmit, HTML JavaScript sintaksisi, SVG XML, takrorlanmas ID’lar, qatlamlar va viewBox tekshirildi. Statik render ko‘zdan kechirildi. GIF’da turli vaqtdagi kadrlar farq qilishi tekshirildi.
GIF SVG animatsiya qiymatlari bo‘yicha hisoblab yaratilgan; brauzer ekran yozuvi emas. Brauzerdagi tugmalar, SMIL ijrosi va fullscreen jonli tekshirilmagan.
