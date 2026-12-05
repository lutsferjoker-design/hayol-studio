import { StyleOptions, StyleType } from '../core/types';

export const STYLES: Record<StyleType, StyleOptions> = {
  clean: {
    name: 'clean',
    strokeWidth: 3,
    strokeColor: '#000000',
    fillColor: '#ffffff',
    roughness: 0,
    bowing: 0,
    sketchEffect: false,
  },
  ink: {
    name: 'ink',
    strokeWidth: 3.5,
    strokeColor: '#0f172a',
    fillColor: '#ffffff',
    roughness: 1.2,
    bowing: 1.5,
    sketchEffect: true,
  },
  cartoon: {
    name: 'cartoon',
    strokeWidth: 5,
    strokeColor: '#000000',
    fillColor: '#38bdf8',
    roughness: 0,
    bowing: 0,
    sketchEffect: false,
  },
  pencil: {
    name: 'pencil',
    strokeWidth: 2,
    strokeColor: '#334155',
    fillColor: '#94a3b8',
    roughness: 2.5,
    bowing: 2.0,
    sketchEffect: true,
    fillStyle: 'cross-hatch',
    fillWeight: 1,
    hachureGap: 4,
  },
  storybook: {
    name: 'storybook',
    strokeWidth: 4.5,
    strokeColor: '#292b25',
    fillColor: '#c6d9c3',
    roughness: 0.7,
    bowing: 0.8,
    sketchEffect: true,
  },
};

export function getStyle(name: StyleType, customOverrides?: Partial<StyleOptions>): StyleOptions {
  const base = STYLES[name] || STYLES.clean;
  return { ...base, ...customOverrides };
}
