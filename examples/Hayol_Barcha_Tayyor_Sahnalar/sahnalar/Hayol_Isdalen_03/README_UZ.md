# Hayol Studio — 3-sahna: Isdalen vodiysi

Ssenariyning kirish qismidagi 3-kadr. Qoyali vodiy, sovuq muhit, tutun, tuman, ayol silueti va sakkiz noma’lum ismning ramziy tasviri. Geografik yoki tarixiy aniq nusxa emas, badiiy rekonstruksiya. Avvalgi sahnalar o‘zgartirilmagan. Begona odamlar qo‘shilmagan.

## Ochish
ZIP’ni yuklab oling va to‘liq papkaga chiqaring. DEMO.html faylini Chrome, Edge yoki Firefox’da oching. Internet, server yoki Node.js kerak emas. HTML ichida barcha kod va SVG mavjud.

## Ko‘rinishlar
1. To‘liq sahna — ayol, jonli muhit va sakkiz ALIAS kartochkasi.
2. Faqat fon — personaj va kartochkalarsiz jonli vodiy.
3. Shaffof personaj — alohida ayol silueti, sumka va harakatlanuvchi sharf.
4. Yozuvsiz sahna — ayol va jonli vodiy; kartochkalar yo‘q.

ALIAS 01–08 haqiqiy tarixiy ismlar emas. Manbada ismlar ro‘yxati berilmagani sabab ularning o‘rniga ramziy belgilar ishlatilgan. Kartochkalar alohida alias-cards SVG guruhida.

## Harakatlar
- Bulutlar suzadi.
- Vodiy tumani turli tezlikdagi to‘rtta qatlamda siljiydi.
- Tutun ko‘tarilib yon tomonga suzadi va yo‘qoladi.
- O‘tlar va daraxt shoxlari shamolda tebranadi.
- Ayolning tanasi nafas olish kabi mayin harakatlanadi; qo‘li, sumkasi va sharfi harakat qiladi.
- Sakkiz kartochka sekin siljiydi.

Ayol — noma’lum shaxsni ifodalovchi ramziy tirik siluet, jasad tasviri emas. Yuz tafsilotlari ataylab yashirilgan. Ovoz va tayyor MP4 kiritilmagan. Kamera statik.

## Tugmalar
Tanlash menyusi, Pauza / Davom ettirish, Boshidan, SVG yuklab olish va To‘liq ekran. Pauza SVG SMIL vaqtini to‘xtatadi.

## Fayllar va tuzilish
- src/isdalen.ts: isdalenValley(view) render funksiyasi.
- src/catalog.ts: mavjud katalog shakliga mos yangi sahna yozuvi.
- svg/isdalen_scene.svg: to‘liq sahna.
- svg/isdalen_background.svg: odamsiz fon.
- svg/isdalen_character.svg: shaffof personaj.
- svg/isdalen_clean.svg: yozuvsiz sahna.
- DEMO.html: mustaqil offline demo.
- PREVIEW.png: statik namuna.
- JONLI_PREVIEW.gif: 6 soniyali harakat namunasi.
- generate.mjs: SVG va HTML’ni qayta yaratadi.
- tsconfig.json: strict TypeScript tekshiruvi.

Barcha SVG’lar 1280×720 (16:9). Personajning sahnadagi koordinatalari shaffof variantda saqlangan. Bosh, gavda, qo‘llar, kaftlar, oyoqlar, sharf va sumka alohida SVG guruhlarda. Fon va effektlar ham ajratilgan.

## Loyihaga qo‘shish
Yangi isdalen.ts faylini src papkasiga ko‘chiring. Mavjud catalog.ts faylini almashtirmang: yangi import va bitta katalog yozuvini qo‘shing. isdalenValley(view) SVG matnini qaytaradi. view qiymatlari: 'scene', 'background', 'character', 'clean'.

Qayta yaratish: Node.js 24 bilan paket papkasida `node generate.mjs`.
Tekshirish: TypeScript o‘rnatilgan muhitda `tsc -p tsconfig.json`.
Demo ishlashi uchun bu buyruqlar talab qilinmaydi.

## Tekshiruv
TypeScript strict/noEmit tekshiruvi o‘tdi. SVG XML, takrorlanmas ID’lar, 1280×720 viewBox va variantlar qatlamlari tekshirildi. HTML JavaScript sintaksisi tekshirildi. Statik render ko‘zdan kechirildi. GIF SVG animatsiya qiymatlaridan vaqt bo‘yicha hisoblab yaratilgan; brauzer ekran yozuvi emas. Turli vaqtdagi kadrlar farqi tekshirildi.

Brauzerdagi jonli SMIL, tugmalar va fullscreen bu safar tekshirilmagan; avvalgi urinishda muhit Chromium ishga tushishini cheklagan.
