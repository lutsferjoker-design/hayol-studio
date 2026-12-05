// ============================================================================
// ANTWERP HEIST PROPS REGISTRY
// High-detail vector props for heist scenes, investigations, and close-up inserts.
// ============================================================================

import { DrawContext, Point2D } from '../core/types';
import { PropItem } from './propRegistry';

const path = (d: string, fill = 'none', stroke = '#202733', w = 1.3) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const rect = (x: number, y: number, w: number, h: number, fill: string, r = 2) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="#202733" stroke-width="1.3"/>`;
const circle = (x: number, y: number, r: number, fill: string) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="#202733" stroke-width="1.3"/>`;

/** Hand props have a grip origin at (0,0); head props use the face center. */
export const ANTWERP_PROP_SVG: Record<string, string> = {
  briefcase:
    path('M-7 5V-2H7V5', 'none', '#202733', 3) +
    rect(-25, 5, 50, 33, '#6b4a32') +
    path('M-24 17H24M-15 6v30M15 6v30', 'none', '#b38c60', 1) +
    rect(-3, 14, 6, 6, '#cba757'),
  diamond:
    path('M-12-10L-7-17H7L12-10 0 4Z', '#a9dfeb') +
    path('M-12-10H12M-7-17L-4-10 0 4 4-10 7-17M-4-10L0-17 4-10', 'none', '#f3ffff', 1),
  magnifier:
    path('M0 5L8-10', 'none', '#5b4636', 6) +
    circle(15, -24, 16, '#c4e3eb') +
    circle(15, -24, 12, '#dcecf0') +
    path('M8-30l8-4', 'none', '#ffffff', 2),
  binoculars:
    rect(-30, -5, 30, 10, '#354353') +
    rect(-41, -9, 17, 19, '#292932') +
    rect(-6, -9, 17, 19, '#292932') +
    circle(-32, 1, 9, '#8eb2bc') +
    circle(2, 1, 9, '#8eb2bc') +
    path('M-37-3l5-2M-3-3l5-2', 'none', '#e9f1e8', 1),
  key:
    circle(0, -8, 6, '#cba757') +
    circle(0, -8, 2, '#f1e6c8') +
    path('M0-2V18H7V13H3V8H7', 'none', '#cba757', 3),
  keyRing: circle(0, 0, 8, 'none') + path('M-5 7v21h6m-1-20v25h7m-2-26v22h7', 'none', '#cba757', 3),
  headlamp:
    rect(-22, -18, 44, 7, '#292932') +
    rect(-9, -23, 18, 17, '#596575') +
    circle(0, -15, 6, '#f1d481'),
  duffelBag:
    path('M-11 9Q-12-4 0-4Q12-4 11 9', 'none', '#292932', 3) +
    path('M-24 8Q-34 13-32 35L-25 42H26Q34 37 31 16L24 8Z', '#374453') +
    path('M-21 10V40M21 10V40M-16 15H16', 'none', '#83939b', 2) +
    rect(-11, 23, 22, 12, '#25313e'),
  walkingStick:
    path('M-5 1Q-6-9 3-9Q12-9 10 1L8 91', 'none', '#6b4a32', 5) + path('M6 90h5', 'none', '#292932', 4),
  phone:
    rect(-5, -15, 11, 24, '#292932') +
    rect(-3, -11, 7, 11, '#8da69d', 0) +
    path('M-3 3h6m-6 3h6M3-15v-8', 'none', '#aab5bf', 1),
  handcuffs:
    circle(-18, 0, 7, 'none') +
    circle(0, 0, 7, 'none') +
    path('M-11 0H-7M-24-3l4-3m14 3l4-3', 'none', '#adb9c2', 2),
  trashBag:
    path('M-4-2L-9-8 0-6 8-9 4 0Q23 8 25 35Q20 47-16 44Q-32 36-21 16Z', '#343c40') +
    path('M0 0L-9 33M3 5L14 37M-13 36Q0 42 13 38', 'none', '#65716d', 1),
  halfEatenSandwich:
    path('M-18-10L-2-19Q0-13 6-15Q8-8 13-10L20 7-13 16Z', '#d7aa67') +
    path('M-17-3L-12 11 18 3', 'none', '#738549', 4) +
    path('M-16 0L-12 13 19 5', 'none', '#b76a56', 2) +
    path('M-17-8L-1-16M-10 7L14 0', 'none', '#f1e6c8', 2),
  gavel:
    path('M0 5V-24', 'none', '#6b4a32', 5) +
    rect(-16, -35, 32, 13, '#805432') +
    rect(-18, -37, 6, 17, '#5b3e2b') +
    rect(12, -37, 6, 17, '#5b3e2b') +
    path('M-10-33H9', 'none', '#c79a62', 1),
  hairSprayCan:
    rect(-7, -21, 14, 34, '#a4aeb5') +
    rect(-5, -26, 10, 5, '#292932') +
    rect(-2, -29, 5, 4, '#d1d6d8') +
    rect(-6, -12, 12, 17, '#8b4250', 0) +
    path('M-4-8h8m-8 4h8', 'none', '#ece2d2', 1),
  fedora:
    path('M-23-16L-18-36Q-8-41 0-34Q12-42 18-36L23-16Z', '#5b4636') +
    rect(-21, -22, 42, 7, '#292932', 0) +
    path('M-31-16Q0-12 31-16L26-10Q0-6-30-11Z', '#5b4636'),
  roundGlasses:
    circle(-9, 0, 8, 'none') +
    circle(9, 0, 8, 'none') +
    path('M-1-1H1M-17-2L-21-4M17-2L21-4', 'none', '#202733', 1.2),
  trenchCoat:
    path('M-22-60L-12-64 0-48 12-64 22-60 27 24H-27Z', '#b8975f') +
    path('M-12-62L-4-46-15-32-11-45-21-51M12-62L4-46 15-32 11-45 21-51', 'none', '#6d583e') +
    path('M-23 0H23', 'none', '#715a3d', 4) +
    rect(-4, -4, 8, 8, '#cba757') +
    path('M-22-17H-9M9-17H22', 'none', '#715a3d', 2),

  // Additional Story Props
  emeraldPile:
    path('M-18 6L-10-8 0-4 10-10 18 4 6 12-12 10Z', '#10b981') +
    path('M-14 2L-8-4 0 2 8-6 14 2 4 8-8 6Z', '#34d399') +
    path('M-10-8L0 2M10-10L0 2M-18 6L-8 6M18 4L4 8', 'none', '#065f46', 1),
  envelope:
    rect(-20, -12, 40, 24, '#f8fafc') +
    path('M-20-12L0 4 20-12', 'none', '#64748b', 1.2) +
    path('M-20 12L-6-2M20 12L6-2', 'none', '#94a3b8', 1) +
    rect(-15, 0, 16, 6, '#e2e8f0', 0),
  receipt:
    rect(-12, -22, 24, 44, '#f1f5f9', 0) +
    path('M-12 22l4-3 4 3 4-3 4 3 4-3 4 3', 'none', '#202733', 1) +
    path('M-9-16h18M-9-10h14M-9-4h18M-9 2h10M-9 8h16M-9 14h8', 'none', '#64748b', 1),
  blueprint:
    rect(-28, -18, 56, 36, '#1e3a8a') +
    rect(-24, -14, 48, 28, 'none', 0) +
    path('M-20-10H4V10H-20ZM4-10H20V0H4Z', 'none', '#93c5fd', 1) +
    path('M-16-6H0M-16-2H0M-16 2H0M8-6H16', 'none', '#bfdbfe', 0.8),
};

export const ANTWERP_PROPS: Record<string, PropItem> = Object.fromEntries(
  Object.entries(ANTWERP_PROP_SVG).map(([id, markup]) => [
    id,
    {
      id,
      name: id,
      category: ['fedora', 'roundGlasses', 'headlamp'].includes(id)
        ? 'head'
        : id === 'trenchCoat'
        ? 'scene'
        : 'hand',
      render: (ctx: DrawContext, pos: Point2D | { x: number; y: number }, options?: any) => {
        const scale = options?.scale ?? 1;
        const g = ctx.svg.group();
        g.attr('transform', `translate(${pos.x} ${pos.y}) rotate(${options?.angle ?? 0}) scale(${scale})`);
        (g as any).svg(markup);
      },
    },
  ])
);

