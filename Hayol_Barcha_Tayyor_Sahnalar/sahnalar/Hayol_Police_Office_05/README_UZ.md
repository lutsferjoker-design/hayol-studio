# Hayol Studio — 05: 1940-yillardagi politsiya idorasi

Foydalanuvchi tavsifi asosida yaratilgan personajsiz sahna: yog‘och stol, eski qora diskli telefon, hujjatlarga to‘la e’lonlar taxtasi, metall shkaflar, osma chiroq, xira yashil-kulrang devorlar va old planda ochiq pol. Avvalgi fayllar o‘zgartirilmagan.

## Ochish
ZIP’ni yuklab oling, papkaga chiqaring va DEMO.html faylini Chrome, Edge yoki Firefox’da oching. Internet, server yoki Node.js kerak emas. Barcha chizmalar va skriptlar HTML ichida joylashgan.

## Ko‘rinishlar
1. To‘liq sahna — barcha jihozlar.
2. Stolsiz xona — old planga kattaroq obyektlar qo‘shish uchun stol, uning ustidagi hujjatlar va telefon olib tashlangan.
3. Shaffof telefon — kattalashtirilgan qora diskli telefon, boshqa obyektlarsiz. Telefonning o‘zi statik buyum.

## Harakatlar
- Osma chiroq va uning nuri birga tebranadi.
- Ventilyator parraklari aylanadi.
- Soatning sekund mili aylanadi.
- Ayrim hujjatlarning chetlari qimirlaydi.
- Chiroq nurida chang zarrachalari suzadi va yengil yaltiraydi.

Telefon jiringlamaydi, go‘shak o‘z-o‘zidan ko‘tarilmaydi. Qo‘shimcha personajlar yo‘q. Ovoz yoki MP4 kiritilmagan.

## Boshqaruv
Tanlash menyusi, Pauza / Davom ettirish, Boshidan, SVG yuklab olish va To‘liq ekran tugmalari mavjud. Shaffof fon demoda katakli ko‘rinadi, SVG faylida esa shaffof.

## Fayllar
- src/police.ts — policeOffice(view) TypeScript render funksiyasi.
- src/catalog.ts — mavjud Hayol katalogiga mos yangi sahna yozuvi.
- svg/police_scene.svg — to‘liq sahna.
- svg/police_room.svg — stolsiz xona.
- svg/police_telephone.svg — shaffof telefon.
- DEMO.html — internetsiz demo.
- PREVIEW.png — statik namuna.
- JONLI_PREVIEW.gif — 6 soniyali harakat namunasi.
- generate.mjs — SVG va HTML’ni qayta yaratish.
- tsconfig.json — TypeScript strict sozlamalari.

Barcha SVG’lar 1280×720, 16:9. Animatsiyalar SVG SMIL’da. Alohida guruhlar: room, filing-cabinets, archive-boxes, evidence-board, office-door, wall-clock, fan, fan-blades, desk, documents, rotary-telephone, receiver, hanging-lamp, floating-dust.

## Loyihaga ulash
Faqat yangi police.ts faylini src papkasiga qo‘shing. Mavjud catalog.ts faylini almashtirmang; yangi import va sahna yozuvini unga qo‘shing. policeOffice(view) SVG matnini qaytaradi. view qiymatlari: 'scene', 'room', 'telephone'.

Qayta yaratish: Node.js 24 bilan paket papkasida `node generate.mjs`.
Tekshirish: TypeScript o‘rnatilgan muhitda `tsc -p tsconfig.json`.

## Tekshiruv
TypeScript strict/noEmit, SVG XML tuzilishi, takrorlanmas ID’lar, qatlamlar, 1280×720 viewBox va HTML ichidagi JavaScript sintaksisi tekshirildi. Statik render ko‘zdan kechirildi. GIF’da vaqt bo‘yicha kadrlar farqi tasdiqlandi.

GIF SVG animatsiyalarini vaqt bo‘yicha hisoblash orqali yaratilgan; brauzer ekran yozuvi emas. Brauzerdagi jonli SMIL, tugmalar va fullscreen tekshirilmagan.
