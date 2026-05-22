export type NodeKind = 'bio' | 'project' | 'info';

export interface Anchor {
  x: number;
  y: number;
}

export interface BioNodeData {
  kind: 'bio';
  label: string;
  showCurrent?: boolean;
  titleLine1: string;
  titleLine2: string;
  titleLine2Muted?: boolean;
  body: string;
  article?: {
    imageUrl?: string;
    title: string;
  };
}

export interface ProjectNodeData {
  kind: 'project';
  code: string;
  title: string;
  subtitle: string;
  previewVariant?: 'mobile' | 'desktop' | 'wide';
  imageUrl?: string;
  showCta?: boolean;
}

export interface InfoNodeData {
  kind: 'info';
  bio: string;
  experience: Array<{
    company: string;
    role: string;
    period: string;
  }>;
  education: Array<{
    school: string;
    degree: string;
    year: string;
  }>;
}

export type NodeContent = BioNodeData | ProjectNodeData | InfoNodeData;

export interface PortfolioNode {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  content: NodeContent;
  mobileOrder: number;
}

export interface Connection {
  from: string;
  to: string;
}

export const CANVAS_WIDTH = 1440;
export const CANVAS_HEIGHT = 8938;
