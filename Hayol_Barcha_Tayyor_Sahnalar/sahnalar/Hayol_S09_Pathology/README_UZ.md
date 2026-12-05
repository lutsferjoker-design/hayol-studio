# Hayol Studio — S09: Patologiya xonasi

Pasted text(5).txt ssenariysining 9-kadri uchun 1940-yillarga mos badiiy tibbiy xona. Oq kafel, sovuq yashil yorug‘lik, po‘lat tekshiruv stoli, dumaloq jarrohlik chirog‘i, javondagi shisha idishlar va yurak/oshqozon tasvirli jadval. Personaj, jasad yoki qon qo‘shilmagan. Oldingi sahnalar o‘zgartirilmagan.

## Ochish
ZIP’ni yuklab oling va papkaga chiqaring. DEMO.html faylini Chrome, Edge yoki Firefox’da oching. Internet va server kerak emas; barcha SVG va boshqaruv kodi HTML ichida.

## Ko‘rinishlar va boshqaruv
- To‘liq sahna.
- Stolsiz xona: keyin boshqa stol yoki personaj joylash uchun.
- Shaffof po‘lat stol: sahnadagi o‘lcham va koordinatalar saqlangan.

Tanlash, Pauza / Davom ettirish, Boshidan, SVG yuklab olish va To‘liq ekran tugmalari bor. Shaffof variant demoda katakli fonda, SVG faylida esa shaffof ko‘rinadi.

## Jonli elementlar
Jarrohlik chirog‘i va nuri birga mayin tebranadi. Devordagi ventilyator aylanadi. Deraza pardasi tebranadi, xira shisha ortida yorug‘lik-soya siljiydi. Stolning metall yaltirashi sekin o‘zgaradi, nur ichidagi mayda zarrachalar suzadi. Kamera statik. Ovoz va MP4 yo‘q.

Anatomik jadval stilizatsiyalangan dekorativ tasvir; tibbiy o‘quv diagrammasi sifatida ishlatish uchun mo‘ljallanmagan.

## Tarkib
- src/pathology.ts — pathologyRoom(view) TypeScript funksiyasi.
- src/catalog.ts — yangi katalog yozuvi.
- svg/s09_pathology_scene.svg — to‘liq sahna.
- svg/s09_pathology_room.svg — stolsiz xona.
- svg/s09_pathology_table.svg — shaffof stol.
- DEMO.html — internetsiz ishlaydigan demo.
- PREVIEW.png — statik ko‘rinish.
- JONLI_PREVIEW.gif — 6 soniyali harakat namunasi.
- generate.mjs — SVG va HTML’ni qayta yaratish.
- tsconfig.json — strict TypeScript tekshiruvi sozlamalari.

Barcha SVG’lar 1280×720, 16:9. Guruhlar: room, tile-grout, frosted-window, curtain, sink, anatomical-chart, heart-diagram, stomach-diagram, glass-shelf, glass-jar-1…5, supply-cabinet, ventilation, fan-blades, examination-table, steel-reflection, surgical-lamp, lamp-swing, light-motes.

## Loyihaga qo‘shish
Yangi pathology.ts faylini src papkasiga qo‘shing. Mavjud catalog.ts faylini almashtirmang: yangi import va sahna yozuvini unga qo‘shing. pathologyRoom(view) SVG matnini qaytaradi. view: 'scene', 'room', 'table'. Animatsiyalar SVG SMIL formatida.

Qayta yaratish: Node.js 24 bilan paket papkasida `node generate.mjs`.
Tekshirish: TypeScript o‘rnatilgan muhitda `tsc -p tsconfig.json`.

## Tekshiruv va cheklov
TypeScript strict/noEmit, HTML JavaScript sintaksisi, SVG XML, takrorlanmas ID’lar, 1280×720 viewBox va variantlarning qatlamlari tekshirildi. Statik render ko‘zdan kechirildi. GIF kadrlarining vaqt bo‘yicha o‘zgarishi tekshirildi.
GIF SVG animatsiya qiymatlarini hisoblash orqali yaratilgan; brauzer ekran yozuvi emas. Brauzerdagi jonli SMIL, tugmalar va fullscreen tekshirilmagan.

Keyingi sahna: S10 — bekatdagi omonat xonasi, ochiq chamadon, to‘q sariq ip g‘altagi va asboblar.
