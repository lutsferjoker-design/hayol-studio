export type JointName =
  | 'head'
  | 'neck'
  | 'leftShoulder'
  | 'rightShoulder'
  | 'leftElbow'
  | 'rightElbow'
  | 'leftHand'
  | 'rightHand'
  | 'hip'
  | 'leftKnee'
  | 'rightKnee'
  | 'leftFoot'
  | 'rightFoot';

export interface Point2D {
  x: number;
  y: number;
}

export type SkeletonJoints = Record<JointName, Point2D>;

export interface JointOffsets {
  [key: string]: Partial<Point2D>;
}

export type ExpressionType =
  | 'neutral'
  | 'happy'
  | 'laughing'
  | 'sad'
  | 'angry'
  | 'scared'
  | 'surprised'
  | 'confident';

export type StyleType = 'clean' | 'ink' | 'cartoon' | 'pencil' | 'storybook';

export type DetailLevel = 1 | 2 | 3 | 4 | 5;

export interface StyleOptions {
  name: StyleType;
  strokeWidth: number;
  strokeColor: string;
  fillColor: string;
  roughness: number;
  bowing: number;
  sketchEffect: boolean;
  fillStyle?: 'hachure' | 'solid' | 'zigzag' | 'cross-hatch';
  fillWeight?: number;
  hachureAngle?: number;
  hachureGap?: number;
}

export interface PoseDefinition {
  name: string;
  description: string;
  getJoints: (baseScale?: number) => Partial<SkeletonJoints>;
}

export interface CharacterConfig {
  id?: string;
  idPrefix?: string;
  type: 'basic' | 'king' | 'warrior' | 'scientist' | 'dragon' | 'sherlock' | 'zombie' | string;
  pose: string;
  expression: ExpressionType;
  x: number;
  y: number;
  scale: number;
  rotation: number;
  flipX?: boolean;
  detailLevel: DetailLevel;
  clothes?: string;
  prop?: string;
  headProp?: string;
  strokeColor?: string;
  fillColor?: string;
  lineWidth?: number;
  hairStyle?: string;
  hairColor?: string;
}

export interface PropConfig {
  id?: string;
  type: string;
  x: number;
  y: number;
  scale: number;
  rotation: number;
  flipX?: boolean;
  options?: Record<string, any>;
}

export interface SceneJSON {
  width: number;
  height: number;
  style: StyleType;
  background: string;
  characters: CharacterConfig[];
  props?: PropConfig[];
}

export interface DrawContext {
  svg: any; // SVG.js container or Group
  rc: any; // Rough.js canvas instance (if applicable)
  style: StyleOptions;
  detailLevel: DetailLevel;
}
