# Hayol Studio — S08: Politsiya stolidagi dalillar

Pasted text(5).txt hujjatining S1–S49 tartibidagi 8-kadr. 1940-yillar politsiya xonasining yog‘och stolida alyuminiy taroq, saqich o‘rami, sigaret qutisi va lupa turadi. Chap tomonda yashil stol chirog‘i bor. Personajlar qo‘shilmagan; avvalgi sahnalar o‘zgartirilmagan.

## Ochish
ZIP’ni papkaga chiqaring. DEMO.html faylini Chrome, Edge yoki Firefox’da oching. Internet, server yoki Node.js kerak emas. Barcha chizmalar HTML ichida.

## Ko‘rinishlar
1. To‘liq sahna — xona, stol va to‘rtta buyum.
2. Dalillarsiz stol — xona va yashil chiroq, dalil buyumlari yo‘q.
3. Shaffof buyumlar — to‘rtta buyum, sahnadagi koordinatalari saqlangan.

Tanlash, Pauza / Davom ettirish, Boshidan, SVG yuklab olish va To‘liq ekran tugmalari bor. Shaffof variant demoda katakli fon bilan ko‘rsatiladi; SVG foni shaffof.

## Harakat
Ventilyator parraklari va soat sekund mili aylanadi. Devordagi qog‘oz chetlari mayin qimirlaydi, stol chirog‘ining yorug‘ligi sekin o‘zgaradi, chang zarrachalari suzadi. Dalil buyumlari o‘z-o‘zidan harakat qilmaydi. Kamera statik, ovoz va MP4 kiritilmagan.

Saqich va sigaret qutisi badiiy umumiy dizayn; haqiqiy brendning nusxasi emas. Yozuv yoki logotip qo‘shilmagan.

## Fayllar
- src/evidence-desk.ts — evidenceDesk(view) TypeScript render funksiyasi.
- src/catalog.ts — mavjud katalogga mos bitta yangi yozuv.
- svg/s08_evidence_scene.svg — to‘liq sahna.
- svg/s08_evidence_empty.svg — dalillarsiz stol.
- svg/s08_evidence_props.svg — shaffof fondagi buyumlar.
- DEMO.html — internetsiz demo.
- PREVIEW.png — statik namuna.
- JONLI_PREVIEW.gif — 6 soniyali harakat namunasi.
- generate.mjs — SVG va HTML’ni qayta yaratish.
- tsconfig.json — strict TypeScript sozlamalari.

Barcha SVG’lar 1280×720 (16:9). Asosiy guruhlar: evidence-desk, green-desk-lamp, evidence-props, aluminium-comb, chewing-gum, cigarette-pack, magnifying-glass, floating-dust. Buyumlarni o‘zgartirish yoki ko‘chirish uchun shu guruhlardan foydalaning.

## Loyihaga qo‘shish
Yangi evidence-desk.ts faylini loyihangiz src papkasiga qo‘shing. Mavjud catalog.ts faylini almashtirmang; yangi import va sahna yozuvini unga qo‘shing. evidenceDesk(view) SVG matnini qaytaradi. view: 'scene', 'empty', 'props'.

Qayta yaratish: Node.js 24 bilan paket papkasida `node generate.mjs`.
Tekshirish: TypeScript o‘rnatilgan muhitda `tsc -p tsconfig.json`.

## Tekshiruv
TypeScript strict/noEmit, SVG XML, takrorlanmas ID’lar, viewBox, variantlar qatlamlari va HTML JavaScript sintaksisi tekshirildi. Statik render ko‘zdan kechirildi. GIF kadrlarining vaqt bo‘yicha farqi tekshirildi.
GIF SVG animatsiya qiymatlari bo‘yicha hisoblangan, brauzer ekran yozuvi emas. Brauzerdagi jonli SMIL, tugmalar va fullscreen tekshirilmagan.

Keyingi yangi sahna: S09 — patologiya xonasi, po‘lat stol, jarrohlik chirog‘i, shisha idishlar va devordagi yurak/oshqozon tibbiy jadvali.
