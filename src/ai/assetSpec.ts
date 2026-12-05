// ============================================================
// ASSET SPEC SCHEMA (PHASE 4 — STEP 4 & 5)
// Strongly-typed data format for Local AI asset generation.
// The AI returns DATA ONLY conforming strictly to this schema.
// ============================================================

export type AssetSpecCategory = 'character' | 'prop' | 'environment' | 'equipment';
export type AssetSpecBaseType = 'humanoid' | 'animal' | 'simpleObject' | 'equipment';
export type AssetSpecBodyType = 'basic' | 'king' | 'warrior' | 'scientist' | 'soldier';
export type AssetSpecPose = 'stand' | 'attackSword' | 'holdSpear' | 'celebrate' | 'point' | 'wave';
export type AssetSpecExpression = 'neutral' | 'confident' | 'angry' | 'happy' | 'scared';

export type AccessoryPlacement = 'head' | 'shoulders' | 'back' | 'chest' | 'hands';
export type AccessoryType = 'crystalSpike' | 'horn' | 'wing' | 'gem' | 'crown' | 'cape';
export type AllowedProp = 'sword' | 'spear' | 'shield' | 'flask' | 'book' | 'crown';
export type AllowedClothing = 'armor' | 'kingRobe' | 'labCoat' | 'shirt' | 'cape' | 'helmet';

export interface SpecClothing {
  type: AllowedClothing;
  color?: string;
  material?: string;
  placement?: string;
}

export interface SpecAccessory {
  type: AccessoryType;
  placement: AccessoryPlacement;
  count?: number;
  color?: string;
}

export interface SpecProp {
  type: AllowedProp;
  hand?: 'left' | 'right';
  color?: string;
}

export interface CharacterSpec {
  bodyType: AssetSpecBodyType;
  defaultPose?: AssetSpecPose;
  defaultExpression?: AssetSpecExpression;
  clothing?: SpecClothing[];
  accessories?: SpecAccessory[];
  props?: SpecProp[];
}

export type PrimitiveShapeType = 'circle' | 'rect' | 'roundedRect' | 'line' | 'polygon';

export interface PrimitiveSpec {
  type: PrimitiveShapeType;
  x: number;
  y: number;
  width?: number;
  height?: number;
  radius?: number;
  points?: string;
  stroke?: string;
  fill?: string;
}

export interface PrimitiveObjectSpec {
  primitives: PrimitiveSpec[];
}

export interface SpecPalette {
  primary: string;
  secondary: string;
  outline: string;
  accent?: string;
}

export interface AssetSpec {
  name: string;
  category: AssetSpecCategory;
  baseType: AssetSpecBaseType;
  tags: string[];
  character?: CharacterSpec;
  primitiveObject?: PrimitiveObjectSpec;
  palette: SpecPalette;
}

export interface GeneratedAIAsset {
  id: string;
  name: string;
  category: string;
  tags: string[];
  generatedBy: 'local-ai';
  spec: AssetSpec;
  createdAt: string;
  modelUsed?: string;
}
