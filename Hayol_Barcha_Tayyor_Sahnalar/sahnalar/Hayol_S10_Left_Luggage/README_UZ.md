# Hayol Studio — S10: Bekatdagi omonat xonasi

Ssenariyning 10-kadri uchun personajsiz 1940-yillar bekat interyeri. Peshtaxtada ochiq jigarrang charm chamadon, to‘q sariq ip g‘altagi, trafaret cho‘tkasi, qaychi va otvyortka bor. Guruch qo‘ng‘iroq, javonlarda yuk va chamadonlar, devorda katta bekat soati chizilgan. Avvalgi sahnalar o‘zgartirilmagan.

## Ochish
ZIP’ni kompyuterga yuklab oling va papkaga chiqaring. DEMO.html faylini Chrome, Edge yoki Firefox’da oching. Internet, server yoki Node.js kerak emas.

## Boshqaruv
- To‘liq sahna: xona, peshtaxta, chamadon va asboblar.
- Chamadon va asboblarsiz xona: tayyor jonli fon va peshtaxta.
- Shaffof buyumlar: ochiq chamadon, ip va asboblar; sahnadagi koordinatalari saqlangan.

Pauza / Davom ettirish, Boshidan, SVG yuklab olish va To‘liq ekran tugmalari mavjud. Shaffof variant demoda katakli fonda ko‘rinadi; SVG’ning o‘zi shaffof.

## Harakat
Yuklarning yorliqlari tebranadi, osma chiroq nuri bilan birga mayin harakatlanadi, soatning sekund mili aylanadi va chang zarrachalari suzadi. Chamadon, asboblar va qo‘ng‘iroq statik. Kamera statik. Personajlar, ovoz yoki MP4 qo‘shilmagan.

## Paket tarkibi
- src/left-luggage.ts — leftLuggage(view) render funksiyasi.
- src/catalog.ts — mavjud katalog shakliga mos yangi yozuv.
- svg/s10_luggage_scene.svg — to‘liq jonli sahna.
- svg/s10_luggage_empty.svg — asosiy buyumlarsiz jonli xona.
- svg/s10_luggage_props.svg — shaffof buyumlar.
- DEMO.html — barcha kod va SVG ichiga joylangan offline demo.
- PREVIEW.png — statik ko‘rinish.
- JONLI_PREVIEW.gif — 6 soniyali harakat namunasi.
- generate.mjs — SVG va HTML’ni qayta yaratadi.
- tsconfig.json — strict TypeScript sozlamalari.

Barcha SVG: 1280×720, 16:9. Asosiy guruhlar: room, luggage-shelves, station-clock, station-sign, wooden-counter, brass-bell, evidence-props, open-leather-suitcase, orange-thread, stencil-brush, scissors, screwdriver, pendant-lamp, dust. Buyumlarni mustaqil ko‘chirish yoki tahrirlash mumkin.

## Loyihaga qo‘shish
Yangi left-luggage.ts faylini src papkasiga qo‘shing. Mavjud catalog.ts faylini almashtirmang; yangi import va sahna yozuvini unga qo‘shing. leftLuggage(view) SVG matnini qaytaradi. view: 'scene', 'empty', 'props'. Animatsiyalar SVG SMIL formatida.

Qayta yaratish: Node.js 24 bilan paket papkasida `node generate.mjs`.
Tekshirish: TypeScript o‘rnatilgan muhitda `tsc -p tsconfig.json`.

## Tekshiruv va cheklovlar
TypeScript strict/noEmit, HTML JavaScript sintaksisi, SVG XML, takrorlanmas ID’lar, viewBox va qatlamlar tekshirildi. Statik render ko‘zdan kechirildi. GIF kadrlarining vaqt bo‘yicha farqi tekshirildi.
GIF SVG animatsiya qiymatlarini hisoblash orqali yaratilgan; brauzer ekran yozuvi emas. Brauzerni ishga tushirish muvaffaqiyatsiz bo‘ldi; jonli SMIL, tugmalar va fullscreen brauzerda tekshirilmagan.

Keyingi sahna: S11 — politsiya xonasi, devorda bo‘sh kiyim yorlig‘i va tekshiruv ro‘yxati.
