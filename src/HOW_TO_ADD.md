# 📦 Yangi Asset Qo'shish Qo'llanmasi

## 👤 Yangi Personaj Qo'shish

### 1. Kategoriyani aniqlang

| Kategoriya | Papka | Kimlar uchun |
|-----------|-------|-------------|
| Oddiy odamlar | `characters/humans/` | Doctor, chef, schoolboy... |
| Qahramonlar | `characters/heroes/` | Batman, warrior, ninja... |
| Yovuzlar | `characters/villains/` | Zombie, joker, vampire... |
| Fantastik | `characters/fantasy/` | Dragon, wizard, centaur... |
| Taniqlilar | `characters/famous/` | Sherlock, trump, king... |

### 2. Fayl yarating: `src/characters/<kategoriya>/<ismingiz>.ts`

```typescript
import { CharacterConfig, DrawContext } from '../../engine';
import { HeroPoseState } from '../_base/sampleRiggedCharacter';

export const YANGI_PRESET_POSES: Record<string, HeroPoseState> = {
  stand: { /* ... */ },
};

export function applyYangiPose(/* ... */) { /* ... */ }

export function drawYangiCharacter(ctx: DrawContext, config: CharacterConfig) {
  // SVG chizish kodi
}
```

### 3. Kategoriya index.ts ga qo'shing: `src/characters/<kategoriya>/index.ts`

```typescript
export * from '../<ismingiz>';           // ← shu qatorni qo'shing
```

> ⚠️ Agar faylingizda `PIVOTS` yoki `Joint` kabi umumiy nomlar bo'lsa,
> `export *` o'rniga named export ishlating:
> ```typescript
> export { drawYangiCharacter, YANGI_PRESET_POSES } from '../<ismingiz>';
> ```

### 4. characterRegistry.ts ga qo'shing

```typescript
// Yuqoriga import:
import { drawYangiCharacter } from './<kategoriya>/<ismingiz>';

// CHARACTER_REGISTRY ichiga:
yangi: (ctx, config) => drawYangiCharacter(ctx, config),
yangi_uz: (ctx, config) => drawYangiCharacter(ctx, config),  // o'zbek nomi alias
```

### 5. assets/metadata.ts ga qo'shing

```typescript
yangi: {
  id: 'yangi',
  category: 'character',
  name: 'Yangi Personaj',
  tags: ['yangi', 'tag1', 'tag2'],
  width: 80, height: 160,
  anchor: { x: 40, y: 160 },
  defaultDepth: 'foreground',
  defaultScale: 1,
  rendererId: 'yangi',
},
```

---

## 🌄 Yangi Fon Qo'shish

### 1. Kategoriyani aniqlang

| Kategoriya | Papka |
|-----------|-------|
| Tabiat | `backgrounds/nature/` |
| Shahar | `backgrounds/urban/` |
| Maxsus/fantastik | `backgrounds/special/` |
| Ichki joy | `backgrounds/indoor/` |

### 2. `backgrounds/backgrounds.ts` ga funksiya qo'shing

```typescript
export function drawYangiFonBg(ctx: DrawContext, w: number, h: number): void {
  // SVG fon chizish kodi
}
```

### 3. Kategoriya index.ts ga qo'shing: `src/backgrounds/<kategoriya>/index.ts`

```typescript
export { drawYangiFonBg } from '../backgrounds';  // ← qo'shing
```

### 4. backgroundRegistry.ts ga qo'shing

```typescript
yangiFon: {
  id: 'yangiFon',
  title: 'Yangi Fon',
  category: 'Urban',
  icon: '🏙️',
  desc: 'Fon tavsifi',
  render: (ctx, w, h) => drawYangiFonBg(ctx, w, h),
  tags: ['yangi', 'tag'],
  characterSuggestions: [],
},
```

---

## 🗡️ Yangi Buyum Qo'shish

### 1. Kategoriyani aniqlang

| Kategoriya | Papka |
|-----------|-------|
| Qurollar | `props/weapons/` |
| Fan | `props/science/` |
| Muhit | `props/environment/` |
| Aksessuarlar | `props/accessories/` |

### 2. Tegishli props fayliga qo'shing

```typescript
// props/weapons.ts ichiga:
export function drawYangiQurol(ctx: DrawContext, pos: Point2D, angle: number, scale: number) {
  // chizish kodi
}
```

### 3. Kategoriya index.ts ga qo'shing

```typescript
// props/weapons/index.ts ichiga:
export { drawYangiQurol } from '../weapons';
```

### 4. propRegistry.ts ga qo'shing

```typescript
yangiQurol: {
  id: 'yangiQurol',
  name: 'Yangi Qurol',
  category: 'hand',
  render: (ctx, pos, options) => drawYangiQurol(ctx, pos as Point2D, options?.angle ?? 0, 1),
},
```

---

## 📂 Papka Tuzilmasi (Xarita)

```
src/
├── engine/          ← TEGMA! Yadro dvigatel
├── characters/
│   ├── _base/       ← Asosiy utilities
│   ├── humans/      ← Oddiy odamlar    (index.ts)
│   ├── heroes/      ← Qahramonlar      (index.ts)
│   ├── villains/    ← Yovuzlar         (index.ts)
│   ├── fantasy/     ← Fantastik        (index.ts)
│   ├── famous/      ← Taniqlilar       (index.ts)
│   ├── characterRegistry.ts   ← Asosiy registry
│   └── characterPoseRegistry.ts
├── backgrounds/
│   ├── nature/      ← Tabiat           (index.ts)
│   ├── urban/       ← Shahar           (index.ts)
│   ├── special/     ← Maxsus           (index.ts)
│   ├── indoor/      ← Ichki joy        (index.ts)
│   ├── backgrounds.ts         ← Draw funksiyalar
│   └── backgroundRegistry.ts  ← Asosiy registry
├── props/
│   ├── weapons/     ← Qurollar         (index.ts)
│   ├── science/     ← Fan              (index.ts)
│   ├── environment/ ← Muhit            (index.ts)
│   ├── accessories/ ← Aksessuarlar     (index.ts)
│   └── propRegistry.ts        ← Asosiy registry
├── ai/              ← AI integratsiya
├── ui/              ← Interfeys
├── prompt/          ← Prompt tizimi
├── director/        ← Kino rejimi
└── main.ts          ← Kirish nuqtasi
```

