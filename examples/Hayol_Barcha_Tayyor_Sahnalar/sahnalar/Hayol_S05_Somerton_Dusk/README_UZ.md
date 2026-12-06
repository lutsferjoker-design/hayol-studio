# Hayol Studio — S05: Kechki Somerton sohili

Yangi Pasted text(5).txt hujjatining oxiridagi S1–S49 ketma-ketligi asosida. Bu faylning raqami yangi yaratilish raqami emas, ssenariydagi 5-kadr raqami.

## Ochish
ZIP paketni yuklab olib, papkaga chiqaring. DEMO.html faylini Chrome, Edge yoki Firefox’da oching. Internet yoki server kerak emas.

## Ko‘rinishlar
- Jonli kechki sohil: barcha fon elementlari.
- Old plandagi o‘tlarsiz: personajlarni joylash uchun chekkalari ham ochiq variant.

Pauza / Davom ettirish, Boshidan, SVG yuklab olish, To‘liq ekran tugmalari bor.

## Sahna
1280×720, 16:9. Somerton tong sahnasidagi devor, dengiz va uylar tuzilishi saqlangan. Kechki indigo va iliq rangli osmon, ufqdagi quyosh, uzun soya va uzoqdagi uy chiroqlari mavjud.
To‘lqinlar ko‘tarilib-pasayadi; ko‘pik qirg‘oqqa yuradi; suv yaltirashi, bulutlar va shamoldagi o‘tlar harakatlanadi. Kamera statik. Personajlar qo‘shilmagan. Ovoz yoki MP4 yo‘q.

## Fayllar
- src/somerton-dusk.ts — somertonDusk(view) funksiyasi.
- src/catalog.ts — yangi katalog yozuvi.
- svg/s05_dusk_scene.svg — to‘liq jonli fon.
- svg/s05_dusk_clear.svg — old plandagi o‘tlarsiz jonli fon.
- DEMO.html — mustaqil offline demo.
- PREVIEW.png — statik ko‘rinish.
- JONLI_PREVIEW.gif — 6 soniyali harakat namunasi.
- generate.mjs — SVG va HTML’ni qayta yaratish.
- tsconfig.json — TypeScript strict sozlamalari.
- KETMA_KETLIK_UZ.md — keyingi sahnalar tartibi haqida qayd.

## Loyihaga ulash
Yangi somerton-dusk.ts faylini src papkasiga ko‘chiring. Eski catalog.ts faylini almashtirmang: yangi import va sahna yozuvini qo‘shing. somertonDusk(view) SVG matnini qaytaradi. view: 'scene' yoki 'clear'. Eski sahnalar o‘zgartirilmagan.

Qayta yaratish: Node.js 24 bilan paket papkasida `node generate.mjs`.
Tekshirish: TypeScript o‘rnatilgan muhitda `tsc -p tsconfig.json`.
Demo uchun bu buyruqlar kerak emas.

## Tekshiruv
TypeScript strict/noEmit, SVG XML tuzilishi, ID’larning takrorlanmasligi, viewBox va personaj yo‘qligi tekshirildi. HTML JavaScript sintaksisi tekshirildi. Statik ko‘rinish ko‘zdan kechirildi. GIF’dagi kadrlar o‘zgarishi tekshirildi.
GIF SVG animatsiya qiymatlarini hisoblash orqali yaratilgan, brauzer ekran yozuvi emas. Brauzerdagi jonli animatsiya va tugmalar tekshirilmagan.
