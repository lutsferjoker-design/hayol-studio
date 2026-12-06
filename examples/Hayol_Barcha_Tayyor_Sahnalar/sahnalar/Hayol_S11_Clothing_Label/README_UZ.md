# Hayol Studio — S11: Kiyim yorlig‘i va tekshiruv ro‘yxati

S1–S49 ssenariysining 11-kadri. Avvalgi 1940-yillar politsiya idorasi saqlanib, taxtadagi hujjatlar bo‘sh kiyim yorlig‘i va ro‘yxat bilan almashtirilgan. Odamlar qo‘shilmagan, oldingi fayllar o‘zgartirilmagan.

## Ochish
ZIP’ni papkaga chiqaring. DEMO.html faylini Chrome, Edge yoki Firefox’da oching. Internet yoki server kerak emas.

## Uch ko‘rinish
1. To‘liq sahna — idora, taxta, yorliq, ro‘yxat, stol va eski telefon.
2. Yaqin plan — yorliq va ro‘yxat kattalashtirilgan taxta.
3. Shaffof yorliq va ro‘yxat — fon olib tashlangan buyumlar.

Pauza / Davom ettirish, Boshidan, SVG yuklab olish va To‘liq ekran tugmalari mavjud. Shaffof SVG demoda katakli fon ustida ko‘rsatiladi.

## Detallar va harakat
Kiyim yorlig‘ining notekis kesilgan cheti, mato chiziqlari va tikuv izlari chizilgan. Yorliq bo‘sh: Keane yozuvi ataylab qo‘shilmagan. Ro‘yxatdagi chiziqlar o‘qiladigan ism yoki ma’lumot emas.
Osma chiroq va uning nuri tebranadi, ventilyator va soat mili aylanadi, qog‘oz burchagi qimirlaydi va chang suzadi. Yaqin plan va shaffof buyumlar variantida faqat ro‘yxat burchagi harakatlanadi. Telefon statik. Ovoz va MP4 yo‘q.

## Fayllar
- src/clothing-label.ts — clothingLabelOffice(view) TypeScript funksiyasi.
- src/catalog.ts — mavjud katalogga mos yangi yozuv.
- svg/s11_label_scene.svg — to‘liq sahna.
- svg/s11_label_closeup.svg — yaqin plan.
- svg/s11_label_props.svg — shaffof yorliq va ro‘yxat.
- DEMO.html — offline demo.
- PREVIEW.png — statik namuna.
- JONLI_PREVIEW.gif — 6 soniyali harakat namunasi.
- generate.mjs — SVG va HTML’ni qayta yaratadi.
- tsconfig.json — strict TypeScript sozlamalari.

Barcha SVG’lar 1280×720, 16:9. Asosiy yangi guruhlar: label-board, label-and-list, clothing-label, checklist-paper, list-paper-corner. Matn qo‘shish uchun clothing-label guruhidan foydalaning. Eski idora guruhlari saqlangan.

## Loyihaga ulash
Yangi clothing-label.ts faylini src papkasiga qo‘shing. Mavjud catalog.ts faylini almashtirmang; import va bitta yangi yozuvni qo‘shing. clothingLabelOffice(view) SVG matnini qaytaradi. view: 'scene', 'closeup', 'props'.
Qayta yaratish: Node.js 24 bilan paket papkasida `node generate.mjs`.
Tekshirish: TypeScript o‘rnatilgan muhitda `tsc -p tsconfig.json`.

## Tekshiruv
TypeScript strict/noEmit, HTML JavaScript sintaksisi, SVG XML, takrorlanmas ID’lar, viewBox va qatlamlar tekshirildi. Statik render ko‘zdan kechirildi. GIF kadrlarining vaqt bo‘yicha o‘zgarishi tasdiqlandi.
GIF SVG animatsiya qiymatlari asosida hisoblangan; brauzer ekran yozuvi emas. Brauzerdagi jonli SMIL, tugmalar va fullscreen tekshirilmagan.

Keyingi sahna: S12 — patologiya stolida shim, yashirin cho‘ntak va yirtilgan qog‘oz parchasi.
