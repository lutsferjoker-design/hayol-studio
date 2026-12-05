// ============================================================
// NEW SCENE SCHEMA (v2)
// The extended scene JSON format used by the prompt-driven composer.
// ============================================================

import { StyleType, DetailLevel } from '../core/types';
import { MatchResult } from '../assets/assetMatcher';

export type DepthLayer = 'sky' | 'background' | 'midground' | 'foreground' | 'overlay';

export interface CanvasConfig {
  width: number;
  height: number;
}

export interface BackgroundConfig {
  asset: string;   // background registry key e.g. 'mountains'
  resolvedMatch?: MatchResult;
}

export interface AttachmentConfig {
  asset: string;   // prop id e.g. 'spear'
  joint: 'rightHand' | 'leftHand' | 'head' | 'hip' | 'back';
}

export interface SceneObjectV2 {
  id: string;
  asset: string;        // asset id from metadata or missing id
  assetType: 'character' | 'environment' | 'prop';
  x: number;
  y: number;
  scale: number;
  rotation: number;
  depth: DepthLayer;
  flipX?: boolean;
  opacity?: number;
  visible?: boolean;    // STEP 15: Layer visibility (default: true)
  order?: number;       // STEP 16: Local z-index order within layer

  // Character-specific
  pose?: string;
  expression?: string;
  detailLevel?: DetailLevel;
  clothes?: string;
  headProp?: string;
  attachments?: AttachmentConfig[];

  // Missing Asset Support
  isMissing?: boolean;
  missingLabel?: string;
  resolvedMatch?: MatchResult;

  // Prop/env-specific
  options?: Record<string, unknown>;

  // Layer metadata
  label: string;
  children?: string[];  // ids of child objects (e.g. props on character)
}

export interface GroupConfig {
  id: string;
  asset: string;
  count: number;
  area: { x: number; y: number; width: number; height: number };
  depth: DepthLayer;
  pose?: string;
  expression?: string;
  detailLevel?: DetailLevel;
  clothes?: string;
  prop?: string;
  label: string;
  visible?: boolean;
  order?: number;

  isMissing?: boolean;
  missingLabel?: string;
  resolvedMatch?: MatchResult;
}

export interface SceneV2 {
  version: 2;
  canvas: CanvasConfig;
  style: StyleType;
  background: BackgroundConfig;
  objects: SceneObjectV2[];
  groups: GroupConfig[];

  // Resolution Tracking for Debug Panel
  resolutionSummary?: {
    matched: MatchResult[];
    fallback: MatchResult[];
    generated: MatchResult[];
    missing: MatchResult[];
  };

  // metadata
  promptSource?: string;
  createdAt?: string;
}

export function createEmptySceneV2(): SceneV2 {
  return {
    version: 2,
    canvas: { width: 1280, height: 720 },
    style: 'cartoon',
    background: { asset: 'white' },
    objects: [],
    groups: [],
    resolutionSummary: {
      matched: [],
      fallback: [],
      generated: [],
      missing: [],
    },
    createdAt: new Date().toISOString(),
  };
}
