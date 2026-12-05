import { DrawContext } from '../core/types';

/**
 * 🐾 ANIMAL ASSETS COLLECTION
 * High-quality vector animals for Stickman & Storybook Studio
 */

// 1. 🐺 YOVVOYI BO‘RI (Wolf)
export function drawWolf(ctx: DrawContext, x: number, y: number, scale: number = 1) {
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#0f172a';
  const strokeWidth = style.strokeWidth || 2.5;

  const g = svg.group().attr('aria-label', 'animal-wolf');
  g.transform({ translate: [x, y], scale });

  // Bushy tail
  g.path('M-55 10 C-85 15 -90 45 -70 55 C-60 50 -50 30 -45 20 Z')
    .fill('#475569').stroke({ color: strokeColor, width: strokeWidth });

  // Back legs
  g.path('M-45 25 L-50 70 L-40 70 L-35 35 Z').fill('#334155').stroke({ color: strokeColor, width: strokeWidth });
  g.path('M25 25 L20 70 L30 70 L35 35 Z').fill('#334155').stroke({ color: strokeColor, width: strokeWidth });

  // Torso / Body
  g.path('M-50 15 C-50 -10 -20 -15 15 -10 C35 -5 45 10 40 30 C30 40 -30 40 -50 15 Z')
    .fill('#64748b').stroke({ color: strokeColor, width: strokeWidth });

  // Chest ruff (lighter fur)
  g.path('M10 0 C25 5 35 20 25 35 C15 30 5 15 10 0 Z')
    .fill('#94a3b8').stroke({ color: strokeColor, width: 1.5 });

  // Front legs
  g.path('M-30 25 L-30 75 L-20 75 L-20 35 Z').fill('#475569').stroke({ color: strokeColor, width: strokeWidth });
  g.path('M35 25 L38 75 L48 75 L45 35 Z').fill('#475569').stroke({ color: strokeColor, width: strokeWidth });

  // Paws
  g.rect(14, 8).center(-25, 76).fill('#1e293b').stroke({ color: strokeColor, width: 1 });
  g.rect(14, 8).center(43, 76).fill('#1e293b').stroke({ color: strokeColor, width: 1 });

  // Neck & Head
  g.path('M20 -5 L45 -40 L70 -35 L80 -20 L75 5 L35 15 Z')
    .fill('#64748b').stroke({ color: strokeColor, width: strokeWidth });

  // Snout & Nose
  g.path('M65 -25 L92 -18 L80 -8 Z').fill('#94a3b8').stroke({ color: strokeColor, width: 1.5 });
  g.circle(5).center(92, -16).fill('#0f172a');

  // Pointed Ears
  g.polygon('45,-40 50,-62 60,-40').fill('#475569').stroke({ color: strokeColor, width: strokeWidth });
  g.polygon('48,-42 51,-55 57,-42').fill('#cbd5e1');
  g.polygon('60,-38 68,-58 74,-36').fill('#475569').stroke({ color: strokeColor, width: strokeWidth });

  // Fierce Eye
  g.ellipse(6, 4).center(62, -26).fill('#fde047').stroke({ color: strokeColor, width: 1 });
  g.circle(2.5).center(63, -26).fill('#0f172a');
}

// 2. 🐻 QO‘NG‘IR AYIQ (Brown Bear)
export function drawBear(ctx: DrawContext, x: number, y: number, scale: number = 1) {
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#0f172a';
  const strokeWidth = style.strokeWidth || 3;

  const g = svg.group().attr('aria-label', 'animal-bear');
  g.transform({ translate: [x, y], scale });

  // Little round tail
  g.circle(12).center(-65, 15).fill('#582d12').stroke({ color: strokeColor, width: strokeWidth });

  // Heavy Back Legs
  g.rect(22, 60).center(-45, 55).radius(6).fill('#582d12').stroke({ color: strokeColor, width: strokeWidth });
  g.rect(22, 60).center(30, 55).radius(6).fill('#582d12').stroke({ color: strokeColor, width: strokeWidth });

  // Massive Body
  g.ellipse(65, 45).center(-10, 15).fill('#78350f').stroke({ color: strokeColor, width: strokeWidth });

  // Heavy Front Legs
  g.rect(20, 65).center(-20, 58).radius(6).fill('#78350f').stroke({ color: strokeColor, width: strokeWidth });
  g.rect(20, 65).center(45, 58).radius(6).fill('#78350f').stroke({ color: strokeColor, width: strokeWidth });

  // Big Claws
  [-20, 45].forEach((lx) => {
    g.path(`M${lx - 8} 88 L${lx - 6} 94 M${lx} 88 L${lx} 95 M${lx + 6} 88 L${lx + 6} 94`).stroke({ color: '#000', width: 2 });
  });

  // Bear Head & Muzzle
  g.circle(28).center(60, -10).fill('#78350f').stroke({ color: strokeColor, width: strokeWidth });

  // Round Ears
  g.circle(12).center(48, -34).fill('#582d12').stroke({ color: strokeColor, width: strokeWidth });
  g.circle(6).center(48, -34).fill('#b45309');
  g.circle(12).center(72, -32).fill('#582d12').stroke({ color: strokeColor, width: strokeWidth });

  // Snout
  g.ellipse(18, 14).center(78, -5).fill('#b45309').stroke({ color: strokeColor, width: 1.5 });
  g.circle(6).center(86, -7).fill('#0f172a');

  // Eye
  g.circle(4).center(62, -18).fill('#ffffff').stroke({ color: strokeColor, width: 1 });
  g.circle(2).center(63, -18).fill('#0f172a');
}

// 3. 🦁 SHER (Lion / Arslon)
export function drawLion(ctx: DrawContext, x: number, y: number, scale: number = 1) {
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#0f172a';
  const strokeWidth = style.strokeWidth || 2.5;

  const g = svg.group().attr('aria-label', 'animal-lion');
  g.transform({ translate: [x, y], scale });

  // Tail with tuft
  g.path('M-55 10 C-85 10 -95 40 -80 60').stroke({ color: '#d97706', width: 4 }).fill('none');
  g.circle(10).center(-80, 62).fill('#78350f').stroke({ color: strokeColor, width: 1.5 });

  // Legs
  g.rect(15, 60).center(-40, 50).radius(4).fill('#b45309').stroke({ color: strokeColor, width: strokeWidth });
  g.rect(15, 60).center(30, 50).radius(4).fill('#b45309').stroke({ color: strokeColor, width: strokeWidth });
  g.rect(15, 62).center(-20, 55).radius(4).fill('#d97706').stroke({ color: strokeColor, width: strokeWidth });
  g.rect(15, 62).center(45, 55).radius(4).fill('#d97706').stroke({ color: strokeColor, width: strokeWidth });

  // Golden Body
  g.ellipse(55, 32).center(-5, 15).fill('#f59e0b').stroke({ color: strokeColor, width: strokeWidth });

  // Glorious Mane (Dense dark fur around head)
  g.circle(42).center(55, -15).fill('#78350f').stroke({ color: strokeColor, width: strokeWidth });
  g.circle(36).center(55, -15).fill('#92400e');

  // Lion Face
  g.circle(22).center(62, -15).fill('#f59e0b').stroke({ color: strokeColor, width: strokeWidth });

  // Ears
  g.circle(8).center(45, -34).fill('#b45309').stroke({ color: strokeColor, width: 1.5 });
  g.circle(8).center(72, -32).fill('#b45309').stroke({ color: strokeColor, width: 1.5 });

  // Snout & Whiskers
  g.ellipse(14, 10).center(74, -10).fill('#fef3c7').stroke({ color: strokeColor, width: 1 });
  g.polygon('78,-14 84,-10 78,-6').fill('#78350f');
  g.path('M72 -10 L60 -12 M72 -8 L58 -7 M72 -6 L60 -4').stroke({ color: '#451a03', width: 1 });

  // Majestic Eye
  g.ellipse(5, 3.5).center(64, -22).fill('#fbbf24').stroke({ color: strokeColor, width: 1 });
  g.circle(2).center(65, -22).fill('#000');
}

// 4. 🐯 YO‘LBARS (Tiger)
export function drawTiger(ctx: DrawContext, x: number, y: number, scale: number = 1) {
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#0f172a';
  const strokeWidth = style.strokeWidth || 2.5;

  const g = svg.group().attr('aria-label', 'animal-tiger');
  g.transform({ translate: [x, y], scale });

  // Striped Tail
  g.path('M-55 5 C-80 0 -95 30 -75 55').stroke({ color: '#ea580c', width: 6 }).fill('none');
  g.circle(5).center(-74, 56).fill('#000');

  // Legs
  g.rect(14, 60).center(-38, 50).radius(4).fill('#c2410c').stroke({ color: strokeColor, width: strokeWidth });
  g.rect(14, 60).center(32, 50).radius(4).fill('#c2410c').stroke({ color: strokeColor, width: strokeWidth });
  g.rect(15, 62).center(-18, 55).radius(4).fill('#ea580c').stroke({ color: strokeColor, width: strokeWidth });
  g.rect(15, 62).center(46, 55).radius(4).fill('#ea580c').stroke({ color: strokeColor, width: strokeWidth });

  // Orange Body
  g.ellipse(55, 30).center(-5, 15).fill('#ea580c').stroke({ color: strokeColor, width: strokeWidth });

  // Tiger Stripes on Body
  g.path('M-30 -5 L-25 15 M-10 -10 L-8 20 M10 -8 L12 18 M30 -5 L28 15')
    .stroke({ color: '#18181b', width: 3.5, linecap: 'round' });

  // Head
  g.circle(24).center(60, -12).fill('#ea580c').stroke({ color: strokeColor, width: strokeWidth });

  // Ears
  g.circle(8).center(46, -30).fill('#18181b').stroke({ color: strokeColor, width: 1.5 });
  g.circle(4).center(46, -30).fill('#fff');
  g.circle(8).center(74, -28).fill('#18181b').stroke({ color: strokeColor, width: 1.5 });

  // Facial Stripes & Snout
  g.path('M50 -26 L55 -18 M68 -26 L65 -18').stroke({ color: '#18181b', width: 2.5 });
  g.ellipse(14, 10).center(72, -8).fill('#fff').stroke({ color: strokeColor, width: 1 });
  g.polygon('76,-11 81,-8 76,-5').fill('#dc2626');

  // Fierce Eye
  g.ellipse(5, 3.5).center(62, -18).fill('#facc15').stroke({ color: strokeColor, width: 1 });
  g.circle(2).center(63, -18).fill('#000');
}

// 5. 🦊 AYYOR TULKI (Fox)
export function drawFox(ctx: DrawContext, x: number, y: number, scale: number = 1) {
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#0f172a';
  const strokeWidth = style.strokeWidth || 2;

  const g = svg.group().attr('aria-label', 'animal-fox');
  g.transform({ translate: [x, y], scale });

  // Big Fluffy Tail with White Tip
  g.path('M-45 10 C-85 15 -105 50 -80 65 C-65 60 -50 35 -35 25 Z')
    .fill('#ea580c').stroke({ color: strokeColor, width: strokeWidth });
  g.path('M-85 55 C-105 50 -80 65 -75 60 Z').fill('#ffffff');

  // Legs with dark stockings
  g.rect(10, 50).center(-30, 45).fill('#18181b').stroke({ color: strokeColor, width: 1.5 });
  g.rect(10, 50).center(25, 45).fill('#18181b').stroke({ color: strokeColor, width: 1.5 });
  g.rect(10, 52).center(-15, 48).fill('#ea580c').stroke({ color: strokeColor, width: strokeWidth });
  g.rect(10, 52).center(38, 48).fill('#ea580c').stroke({ color: strokeColor, width: strokeWidth });

  // Slender Fox Body
  g.ellipse(42, 22).center(-2, 15).fill('#f97316').stroke({ color: strokeColor, width: strokeWidth });
  // White Chest
  g.path('M15 5 C25 15 25 30 15 35 C5 25 5 15 15 5 Z').fill('#ffffff');

  // Fox Head & Snout
  g.path('M25 -5 L55 -30 L78 -12 L60 8 Z').fill('#f97316').stroke({ color: strokeColor, width: strokeWidth });
  g.path('M55 -15 L82 -10 L68 5 Z').fill('#ffffff');
  g.circle(4).center(82, -9).fill('#000');

  // Long Triangle Ears
  g.polygon('42,-28 48,-50 56,-26').fill('#18181b').stroke({ color: strokeColor, width: strokeWidth });
  g.polygon('45,-30 48,-44 53,-28').fill('#fff');
  g.polygon('58,-24 64,-46 72,-20').fill('#18181b').stroke({ color: strokeColor, width: strokeWidth });

  // Clever Eye
  g.ellipse(4, 2.5).center(56, -16).fill('#fde047').stroke({ color: strokeColor, width: 1 });
  g.circle(1.5).center(57, -16).fill('#000');
}

// 6. 🐕 VAFODOR IT (Dog)
export function drawDog(ctx: DrawContext, x: number, y: number, scale: number = 1) {
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#0f172a';
  const strokeWidth = style.strokeWidth || 2;

  const g = svg.group().attr('aria-label', 'animal-dog');
  g.transform({ translate: [x, y], scale });

  // Wagging tail
  g.path('M-45 10 C-65 -15 -55 -30 -40 -35').stroke({ color: '#b45309', width: 6, linecap: 'round' }).fill('none');

  // Legs
  g.rect(12, 50).center(-30, 45).radius(4).fill('#92400e').stroke({ color: strokeColor, width: strokeWidth });
  g.rect(12, 50).center(25, 45).radius(4).fill('#92400e').stroke({ color: strokeColor, width: strokeWidth });
  g.rect(12, 52).center(-15, 48).radius(4).fill('#b45309').stroke({ color: strokeColor, width: strokeWidth });
  g.rect(12, 52).center(38, 48).radius(4).fill('#b45309').stroke({ color: strokeColor, width: strokeWidth });

  // Friendly Body
  g.ellipse(44, 25).center(-2, 15).fill('#d97706').stroke({ color: strokeColor, width: strokeWidth });

  // Red Collar with Tag
  g.rect(8, 22).center(36, 0).fill('#dc2626').stroke({ color: strokeColor, width: 1 });
  g.circle(4).center(40, 10).fill('#facc15');

  // Head & Snout
  g.circle(20).center(48, -12).fill('#d97706').stroke({ color: strokeColor, width: strokeWidth });
  g.ellipse(14, 10).center(62, -6).fill('#fef3c7').stroke({ color: strokeColor, width: 1 });
  g.ellipse(5, 3.5).center(68, -8).fill('#000');

  // Floppy Ear
  g.ellipse(10, 18).center(38, -14).rotation(20).fill('#78350f').stroke({ color: strokeColor, width: strokeWidth });

  // Friendly Eye
  g.circle(4).center(50, -18).fill('#fff').stroke({ color: strokeColor, width: 1 });
  g.circle(2.5).center(51, -18).fill('#000');
}

// 7. 🐈 YUMRON MUSHUK (Cat)
export function drawCat(ctx: DrawContext, x: number, y: number, scale: number = 1) {
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#0f172a';
  const strokeWidth = style.strokeWidth || 2;

  const g = svg.group().attr('aria-label', 'animal-cat');
  g.transform({ translate: [x, y], scale });

  // Graceful Curved Tail
  g.path('M-35 15 C-65 15 -75 -20 -55 -30 C-45 -35 -40 -20 -50 -10')
    .stroke({ color: '#ea580c', width: 5, linecap: 'round' }).fill('none');

  // Legs & Paws
  g.rect(9, 40).center(-22, 38).radius(4).fill('#c2410c').stroke({ color: strokeColor, width: strokeWidth });
  g.rect(9, 40).center(18, 38).radius(4).fill('#c2410c').stroke({ color: strokeColor, width: strokeWidth });
  g.rect(9, 42).center(-10, 40).radius(4).fill('#ea580c').stroke({ color: strokeColor, width: strokeWidth });
  g.rect(9, 42).center(28, 40).radius(4).fill('#ea580c').stroke({ color: strokeColor, width: strokeWidth });

  // Cat Body
  g.ellipse(32, 20).center(2, 15).fill('#f97316').stroke({ color: strokeColor, width: strokeWidth });

  // Head
  g.circle(17).center(35, -5).fill('#f97316').stroke({ color: strokeColor, width: strokeWidth });

  // Triangle Ears
  g.polygon('24,-16 28,-32 36,-18').fill('#ea580c').stroke({ color: strokeColor, width: strokeWidth });
  g.polygon('26,-18 29,-28 34,-19').fill('#fed7aa');
  g.polygon('38,-18 46,-32 50,-16').fill('#ea580c').stroke({ color: strokeColor, width: strokeWidth });
  g.polygon('40,-19 45,-28 48,-18').fill('#fed7aa');

  // Muzzle & Whiskers
  g.circle(2).center(48, -4).fill('#f43f5e'); // Pink nose
  g.path('M44 -4 L30 -6 M44 -2 L28 -1 M48 -4 L58 -6 M48 -2 L60 -1').stroke({ color: '#fff', width: 1 });

  // Bright Green Cat Eyes
  g.ellipse(3.5, 5).center(42, -10).fill('#22c55e').stroke({ color: strokeColor, width: 1 });
  g.line(42, -13, 42, -7).stroke({ color: '#000', width: 1.5 });
}

// 8. 🦅 QOYA BURGUTI (Eagle)
export function drawEagle(ctx: DrawContext, x: number, y: number, scale: number = 1) {
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#0f172a';
  const strokeWidth = style.strokeWidth || 2;

  const g = svg.group().attr('aria-label', 'animal-eagle');
  g.transform({ translate: [x, y], scale });

  // Spread Wings
  g.path('M-20 -5 C-60 -50 -110 -60 -130 -40 C-110 -20 -70 -10 -20 10 Z')
    .fill('#78350f').stroke({ color: strokeColor, width: strokeWidth });
  g.path('M20 -5 C60 -50 110 -60 130 -40 C110 -20 70 -10 20 10 Z')
    .fill('#78350f').stroke({ color: strokeColor, width: strokeWidth });

  // Tail Feathers
  g.polygon('-15,30 0,60 15,30').fill('#ffffff').stroke({ color: strokeColor, width: strokeWidth });

  // Body
  g.ellipse(22, 35).center(0, 10).fill('#451a03').stroke({ color: strokeColor, width: strokeWidth });

  // White Eagle Head
  g.circle(18).center(0, -25).fill('#ffffff').stroke({ color: strokeColor, width: strokeWidth });

  // Golden Hooked Beak
  g.path('M-4 -20 L-18 -15 Q-20 -5 -12 -10 Z').fill('#f59e0b').stroke({ color: strokeColor, width: 1.5 });

  // Fierce Eye
  g.circle(3.5).center(-5, -28).fill('#fde047').stroke({ color: strokeColor, width: 1 });
  g.circle(1.5).center(-5, -28).fill('#000');

  // Talons
  g.path('M-10 40 L-14 50 M-6 40 L-6 52 M-2 40 L2 50 M6 40 L2 50 M10 40 L10 52 M14 40 L18 50')
    .stroke({ color: '#f59e0b', width: 2.5 });
}

// 9. 🦉 DONISHMAND BOYO‘G‘LI (Owl)
export function drawOwl(ctx: DrawContext, x: number, y: number, scale: number = 1) {
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#0f172a';
  const strokeWidth = style.strokeWidth || 2;

  const g = svg.group().attr('aria-label', 'animal-owl');
  g.transform({ translate: [x, y], scale });

  // Body & Wings
  g.ellipse(28, 40).center(0, 5).fill('#78350f').stroke({ color: strokeColor, width: strokeWidth });
  g.path('M-25 -10 C-35 15 -30 35 -15 45 Z').fill('#451a03').stroke({ color: strokeColor, width: 1.5 });
  g.path('M25 -10 C35 15 30 35 15 45 Z').fill('#451a03').stroke({ color: strokeColor, width: 1.5 });

  // Feathered Chest
  g.ellipse(18, 26).center(0, 10).fill('#fef3c7').stroke({ color: strokeColor, width: 1 });
  g.path('M-8 0 Q0 6 8 0 M-8 10 Q0 16 8 10 M-8 20 Q0 26 8 20').stroke({ color: '#b45309', width: 1.5 }).fill('none');

  // Head with Ear Tufts
  g.polygon('-20,-25 -25,-48 -10,-32 10,-32 25,-48 20,-25').fill('#451a03').stroke({ color: strokeColor, width: strokeWidth });
  g.circle(22).center(0, -20).fill('#78350f').stroke({ color: strokeColor, width: strokeWidth });

  // Big Round Hypnotic Eyes
  g.circle(11).center(-9, -20).fill('#fef08a').stroke({ color: strokeColor, width: 1.5 });
  g.circle(5).center(-9, -20).fill('#000');
  g.circle(11).center(9, -20).fill('#fef08a').stroke({ color: strokeColor, width: 1.5 });
  g.circle(5).center(9, -20).fill('#000');

  // Small Beak
  g.polygon('-3,-14 0,-7 3,-14').fill('#f59e0b').stroke({ color: strokeColor, width: 1 });

  // Perch Claws
  g.path('M-10 44 L-10 52 M-5 44 L-5 52 M5 44 L5 52 M10 44 L10 52').stroke({ color: '#f59e0b', width: 3 });
}

// 10. 🐍 ZAHARLI KOBRA (Snake / Cobra)
export function drawSnake(ctx: DrawContext, x: number, y: number, scale: number = 1) {
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#0f172a';
  const strokeWidth = style.strokeWidth || 2;

  const g = svg.group().attr('aria-label', 'animal-snake');
  g.transform({ translate: [x, y], scale });

  // Coiled Body Base
  g.path('M-40 40 C-30 20 20 20 35 35 C45 45 30 55 -10 55 C-35 55 -50 45 -40 40 Z')
    .fill('#15803d').stroke({ color: strokeColor, width: strokeWidth });

  // Rising Neck & Hood
  g.path('M-10 35 C-5 15 -15 -10 -25 -25 C-35 -40 -15 -55 0 -55 C15 -55 35 -40 25 -25 C15 -10 5 15 10 35 Z')
    .fill('#16a34a').stroke({ color: strokeColor, width: strokeWidth });

  // Hood Marks (Spectacles)
  g.path('M-14 -35 Q-8 -42 0 -35 Q8 -42 14 -35').stroke({ color: '#fef08a', width: 3 }).fill('none');

  // Cobra Head
  g.ellipse(14, 18).center(0, -52).fill('#22c55e').stroke({ color: strokeColor, width: strokeWidth });

  // Yellow Eyes
  g.circle(3).center(-7, -54).fill('#fef08a').stroke({ color: strokeColor, width: 1 });
  g.circle(1.5).center(-7, -54).fill('#000');
  g.circle(3).center(7, -54).fill('#fef08a').stroke({ color: strokeColor, width: 1 });
  g.circle(1.5).center(7, -54).fill('#000');

  // Forked Tongue
  g.path('M0 -62 L0 -72 L-4 -78 M0 -72 L4 -78').stroke({ color: '#dc2626', width: 2 });
}

// 11. 🐂 BAQUVVAT BUQA (Bull)
export function drawBull(ctx: DrawContext, x: number, y: number, scale: number = 1) {
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#0f172a';
  const strokeWidth = style.strokeWidth || 2.5;

  const g = svg.group().attr('aria-label', 'animal-bull');
  g.transform({ translate: [x, y], scale });

  // Tail
  g.path('M-55 10 C-75 25 -70 45 -65 60').stroke({ color: '#1c1917', width: 3.5 }).fill('none');

  // Powerful Legs
  g.rect(18, 55).center(-40, 50).radius(4).fill('#1c1917').stroke({ color: strokeColor, width: strokeWidth });
  g.rect(18, 55).center(25, 50).radius(4).fill('#1c1917').stroke({ color: strokeColor, width: strokeWidth });
  g.rect(18, 58).center(-20, 55).radius(4).fill('#292524').stroke({ color: strokeColor, width: strokeWidth });
  g.rect(18, 58).center(42, 55).radius(4).fill('#292524').stroke({ color: strokeColor, width: strokeWidth });

  // Massive Muscular Torso & Hump
  g.path('M-50 15 C-50 -10 -25 -20 10 -25 C30 -28 45 -5 45 25 C45 40 -30 40 -50 15 Z')
    .fill('#292524').stroke({ color: strokeColor, width: strokeWidth });

  // Bull Head
  g.circle(24).center(55, -8).fill('#1c1917').stroke({ color: strokeColor, width: strokeWidth });

  // Curved Sharp Horns
  g.path('M42 -22 C35 -45 20 -48 15 -42').stroke({ color: '#fef08a', width: 6, linecap: 'round' }).fill('none');
  g.path('M68 -22 C75 -45 90 -48 95 -42').stroke({ color: '#fef08a', width: 6, linecap: 'round' }).fill('none');

  // Muzzle & Golden Ring
  g.ellipse(16, 12).center(70, -2).fill('#44403c').stroke({ color: strokeColor, width: 1.5 });
  g.circle(5).center(78, 5).fill('none').stroke({ color: '#facc15', width: 2 }); // Nose ring

  // Angry Red Eye
  g.circle(4).center(56, -15).fill('#ef4444').stroke({ color: strokeColor, width: 1 });
  g.circle(2).center(57, -15).fill('#000');
}

// 12. 🐑 MOMIQ QO‘ZICHOQ (Sheep)
export function drawSheep(ctx: DrawContext, x: number, y: number, scale: number = 1) {
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#0f172a';
  const strokeWidth = style.strokeWidth || 2;

  const g = svg.group().attr('aria-label', 'animal-sheep');
  g.transform({ translate: [x, y], scale });

  // Little legs
  g.rect(8, 42).center(-25, 40).fill('#18181b').stroke({ color: strokeColor, width: 1.5 });
  g.rect(8, 42).center(15, 40).fill('#18181b').stroke({ color: strokeColor, width: 1.5 });
  g.rect(8, 44).center(-12, 42).fill('#18181b').stroke({ color: strokeColor, width: 1.5 });
  g.rect(8, 44).center(25, 42).fill('#18181b').stroke({ color: strokeColor, width: 1.5 });

  // Fluffy Cloud-Like Wool Body
  g.circle(20).center(-25, 10).fill('#f8fafc').stroke({ color: strokeColor, width: strokeWidth });
  g.circle(24).center(0, 5).fill('#f8fafc').stroke({ color: strokeColor, width: strokeWidth });
  g.circle(20).center(20, 10).fill('#f8fafc').stroke({ color: strokeColor, width: strokeWidth });
  g.circle(18).center(-10, 20).fill('#f8fafc').stroke({ color: strokeColor, width: strokeWidth });
  g.circle(18).center(10, 20).fill('#f8fafc').stroke({ color: strokeColor, width: strokeWidth });

  // Black Face
  g.ellipse(14, 18).center(38, -2).fill('#18181b').stroke({ color: strokeColor, width: strokeWidth });

  // Floppy Ears
  g.ellipse(12, 6).center(28, -6).rotation(-25).fill('#27272a').stroke({ color: strokeColor, width: 1 });
  g.ellipse(12, 6).center(48, -4).rotation(25).fill('#27272a').stroke({ color: strokeColor, width: 1 });

  // Wool on Top of Head
  g.circle(8).center(38, -16).fill('#f8fafc').stroke({ color: strokeColor, width: 1.5 });

  // Cute Eyes
  g.circle(3).center(42, -5).fill('#fff');
  g.circle(1.5).center(43, -5).fill('#000');
}

// 13. 🕊️ TINCHLIK KABUTARI (Dove)
export function drawDove(ctx: DrawContext, x: number, y: number, scale: number = 1) {
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#0f172a';
  const strokeWidth = style.strokeWidth || 1.8;

  const g = svg.group().attr('aria-label', 'animal-dove');
  g.transform({ translate: [x, y], scale });

  // White Wings in Flight
  g.path('M-10 0 C-30 -35 -60 -45 -75 -35 C-60 -20 -40 -10 -10 10 Z')
    .fill('#f8fafc').stroke({ color: strokeColor, width: strokeWidth });
  g.path('M10 0 C30 -35 60 -45 75 -35 C60 -20 40 -10 10 10 Z')
    .fill('#f8fafc').stroke({ color: strokeColor, width: strokeWidth });

  // Tail
  g.polygon('-10,25 0,45 10,25').fill('#f8fafc').stroke({ color: strokeColor, width: strokeWidth });

  // Pure White Body
  g.ellipse(16, 25).center(0, 5).fill('#ffffff').stroke({ color: strokeColor, width: strokeWidth });

  // Head
  g.circle(11).center(0, -18).fill('#ffffff').stroke({ color: strokeColor, width: strokeWidth });

  // Small Orange Beak
  g.polygon('-2,-20 0,-15 2,-20').fill('#f97316');

  // Eye
  g.circle(2.5).center(-3, -20).fill('#000');

  // Green Olive Branch in Beak
  g.path('M0 -15 Q-15 -18 -25 -10').stroke({ color: '#16a34a', width: 2 }).fill('none');
  g.circle(3).center(-20, -14).fill('#22c55e');
}

// 14. 🦈 YIRTQICH AKULA (Shark)
export function drawShark(ctx: DrawContext, x: number, y: number, scale: number = 1) {
  const { svg, style } = ctx;
  const strokeColor = style.strokeColor || '#0f172a';
  const strokeWidth = style.strokeWidth || 2.2;

  const g = svg.group().attr('aria-label', 'animal-shark');
  g.transform({ translate: [x, y], scale });

  // Prominent Dorsal Fin (Tepasidagi uchburchak suzgich)
  g.path('M-5 -15 L10 -55 L25 -15 Z').fill('#0284c7').stroke({ color: strokeColor, width: strokeWidth });

  // Tail Fin (Dum suzgichi)
  g.path('M-65 0 L-95 -30 L-85 0 L-95 30 Z').fill('#0369a1').stroke({ color: strokeColor, width: strokeWidth });

  // Torpedo Body
  g.path('M-65 0 C-45 -25 20 -25 75 0 C20 30 -45 25 -65 0 Z')
    .fill('#0284c7').stroke({ color: strokeColor, width: strokeWidth });

  // White Underbelly
  g.path('M-40 8 C-10 22 30 20 65 2 C30 5 -10 5 -40 8 Z')
    .fill('#ffffff').stroke({ color: strokeColor, width: 1.5 });

  // Side Fin
  g.polygon('-5,10 10,38 25,12').fill('#0369a1').stroke({ color: strokeColor, width: strokeWidth });

  // Gills (Jabralar)
  g.path('M22 -6 L20 6 M26 -6 L24 6 M30 -6 L28 6').stroke({ color: '#0c4a6e', width: 2 });

  // Sharp Jaws with White Teeth
  g.path('M45 5 L68 5 L55 12 Z').fill('#ffffff').stroke({ color: strokeColor, width: 1 });
  g.path('M48 5 L50 8 M54 5 L56 8 M60 5 L62 8').stroke({ color: '#000', width: 1.5 });

  // Dark Ocean Hunter Eye
  g.circle(3.5).center(55, -8).fill('#0f172a');
  g.circle(1).center(54, -9).fill('#ffffff');
}

