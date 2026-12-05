// ============================================================
// SCENE INTENT TYPES
// The parsed output of a user prompt — a structured intent object.
// ============================================================

export type DepthHint = 'foreground' | 'foreground_center' | 'midground' | 'background' |
  'background_right' | 'background_left' | 'sky';

export interface CharacterIntent {
  type: string;          // e.g. 'king', 'soldier', 'warrior'
  expression: string;    // e.g. 'happy'
  pose: string;          // e.g. 'celebrate'
  clothes?: string;      // e.g. 'kingRobe'
  prop?: string;         // e.g. 'spear'
  headProp?: string;     // e.g. 'crown'
  location: DepthHint;
  flipX?: boolean;
  id?: string;
}

export interface GroupIntent {
  type: string;          // e.g. 'soldier'
  count: number;
  expression: string;
  pose: string;
  location: DepthHint;
  prop?: string;
}

export interface ObjectIntent {
  type: string;          // e.g. 'largeRock', 'castle', 'tree'
  location: DepthHint;
  scale?: number;
  options?: Record<string, any>;
  id?: string;
}

export interface SceneIntent {
  // The original raw prompt text
  rawPrompt: string;
  // Detected visual style
  style: string;
  // Selected background (registry key)
  background: string;
  // Primary characters
  characters: CharacterIntent[];
  // Groups of repeated characters
  groups: GroupIntent[];
  // Environment objects / props
  objects: ObjectIntent[];
  // Parser confidence score (0–1)
  confidence: number;
  // Debug info
  parserNotes: string[];

  // Director 2.0 additions
  clip?: string;
  cast?: string[];
  dialogues?: Array<{ from: number; to: number; speaker: string; text: string; }>;

  // Camp-scene Timeline & Captions (Director 3.0)
  timeline?: Array<{
    t: number;
    actor: string;
    action: string;
    dur: number;
    slot?: number | string;
    target?: number | string;
    [key: string]: any;
  }>;
  captions?: Array<{
    from: number;
    to: number;
    text: string;
    speaker?: string;
  }>;
}

