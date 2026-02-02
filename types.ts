
export enum LayerType {
  VIDEO = 'video',
  IMAGE = 'image',
  TEXT = 'text',
  AUDIO = 'audio'
}

export interface BaseLayer {
  id: string;
  type: LayerType;
  startTime: number; // in seconds
  duration: number; // in seconds
  zIndex: number;
  name: string;
}

export interface VisualLayer extends BaseLayer {
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  scale: number;
  opacity: number;
}

export interface TextLayer extends VisualLayer {
  content: string;
  fontFamily: string;
  fontSize: number;
  color: string;
  textAlign: 'left' | 'center' | 'right';
  fontWeight: string;
  italic: boolean;
  letterSpacing: number;
  lineHeight: number;
}

export interface MediaLayer extends VisualLayer {
  url: string;
  originalDuration?: number;
  playbackRate: number;
  volume: number;
  muted: boolean;
  trimStart: number;
  trimEnd: number;
}

export interface AudioLayer extends BaseLayer {
  url: string;
  volume: number;
  playbackRate: number;
  trimStart: number;
}

export type Layer = TextLayer | MediaLayer | AudioLayer;

export interface Project {
  id: string;
  name: string;
  layers: Layer[];
  duration: number;
  aspectRatio: '9:16' | '16:9' | '1:1';
}
