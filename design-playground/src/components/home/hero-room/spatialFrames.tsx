import React from 'react';

import imgBg1 from '../../../assets/figma_assets/backgrounnd/1.jpeg';
import imgBg2 from '../../../assets/figma_assets/backgrounnd/2.jpeg';
import imgEx1 from '../../../assets/figma_assets/examples/1.jpeg';
import imgEx2 from '../../../assets/figma_assets/examples/2.png';
import imgChairAesthetic from '../../../assets/chair_aesthetic.png';
import imgChairDesign from '../../../assets/chair_design.png';
import imgSlideAura from '../../../assets/3.png';

export interface SpatialFrame {
  id: string;
  wing: 'visual' | 'color' | 'center' | 'typography' | 'figma';
  tag: string;
  title: string;
  subtitle: string;
  route: string;
  width: number;
  height: number;
  x: number;
  y: number;
  z: number;
  rotY: number;
  rotX?: number;
  imageSrc?: string;
  bgTone: string;
  customVisual?: () => React.ReactNode;
}

export interface SyncedCameraState {
  camX: number;
  camY: number;
  camZ: number;
  lookX: number;
  lookY: number;
  lookZ: number;
  roll: number;
  fov: number;
}

export interface SyncedCardWorld {
  wx: number;
  wy: number;
  wz: number;
  rotY: number;
  widthM: number;
  heightM: number;
  scale: number;
  opacity: number;
}

export interface RoomSyncState {
  position: number;
  velocity: number;
  hoveredIndex: number | null;
  scrollProgress: number;
  camera: SyncedCameraState;
  cards: SyncedCardWorld[];
}

// 11 Curved Cylindrical Frames spanning the full screen amphitheater curve
export const SPATIAL_FRAMES: SpatialFrame[] = [
  // index 0: Far Left Edge
  {
    id: 'frame-01',
    wing: 'visual',
    tag: '01 · Art Direction',
    title: 'Floral & Human Form',
    subtitle: 'Expressive Visual Thinking',
    route: '/learn/chapter-01',
    width: 165,
    height: 250,
    x: -715,
    y: 0,
    z: 155,
    rotY: 34,
    imageSrc: imgEx1,
    bgTone: '#1E293B',
  },
  // index 1: Mid Left Wing
  {
    id: 'frame-02',
    wing: 'visual',
    tag: '01 · Form & Sculpture',
    title: 'Emerald Aesthetic Chair',
    subtitle: 'Form Following Emotion',
    route: '/learn/chapter-01',
    width: 160,
    height: 245,
    x: -595,
    y: 0,
    z: 75,
    rotY: 28,
    imageSrc: imgChairAesthetic,
    bgTone: '#E2E8F0',
  },
  // index 2: Inner Left Wing
  {
    id: 'frame-03',
    wing: 'visual',
    tag: '01 · Purpose & Utility',
    title: 'Architectural Chair Design',
    subtitle: 'Ergonomic Function',
    route: '/learn/chapter-01',
    width: 155,
    height: 240,
    x: -465,
    y: 0,
    z: -5,
    rotY: 22,
    imageSrc: imgChairDesign,
    bgTone: '#450A0A',
  },
  // index 3: Left Center Wing
  {
    id: 'frame-04',
    wing: 'color',
    tag: '03 · Fluid Sculpture',
    title: 'Liquid Chrome Topography',
    subtitle: 'Fluid Canvas Depths',
    route: '/explore',
    width: 150,
    height: 235,
    x: -325,
    y: 0,
    z: -75,
    rotY: 15,
    imageSrc: imgBg2,
    bgTone: '#14161A',
  },
  // index 4: Near Center Left
  {
    id: 'frame-05',
    wing: 'color',
    tag: '03 · Color Harmonies',
    title: 'Tactile Pastel Waves',
    subtitle: 'Soft Environmental Tones',
    route: '/playground?tool=color',
    width: 150,
    height: 230,
    x: -175,
    y: 0,
    z: -135,
    rotY: 8,
    bgTone: '#1C1917',
    customVisual: () => (
      <div className="relative h-full w-full overflow-hidden flex flex-col justify-between p-3 select-none bg-[#1C1917] text-white">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[9px] font-bold text-white/80">03 · Tone</span>
          <span className="h-1.5 w-1.5 rounded-full bg-brand-magenta" />
        </div>
        <div className="my-auto h-28 w-full overflow-hidden rounded-lg">
          <svg viewBox="0 0 200 160" className="h-full w-full object-cover" fill="none" aria-hidden="true">
            <rect width="200" height="160" fill="#1C1917" />
            <path d="M-20 40 Q 40 90 100 50 T 220 70 L 220 180 L -20 180 Z" fill="#E0E7FF" opacity="0.85" />
            <path d="M-20 70 Q 60 120 120 80 T 220 100 L 220 180 L -20 180 Z" fill="#FCE7F3" opacity="0.9" />
            <path d="M-20 100 Q 50 150 130 110 T 220 130 L 220 180 L -20 180 Z" fill="#FEF3C7" opacity="0.95" />
            <path d="M-20 130 Q 70 170 140 140 T 220 160 L 220 180 L -20 180 Z" fill="#CCFBF1" />
          </svg>
        </div>
        <div className="border-t border-white/10 pt-1.5">
          <p className="font-display text-[10px] font-bold leading-tight">Pastel Waves</p>
          <p className="font-mono text-[8px] text-white/60">Color Harmony</p>
        </div>
      </div>
    ),
  },
  // index 5: Apex Centerpiece — Panoramic Filmstrip
  {
    id: 'frame-06',
    wing: 'center',
    tag: 'Ecosystem',
    title: 'Multi-Screen Digital Filmstrip',
    subtitle: 'Design System & UI Components',
    route: '/workshop',
    width: 240,
    height: 160,
    x: 0,
    y: 0,
    z: -180,
    rotY: 0,
    imageSrc: imgEx2,
    bgTone: '#0A0A0A',
  },
  // index 6: Near Center Right
  {
    id: 'frame-07',
    wing: 'color',
    tag: '03 · Contrast Ratio',
    title: '60-30-10 Rule',
    subtitle: 'WCAG 4.5:1 Accessible Flow',
    route: '/playground?tool=color',
    width: 150,
    height: 230,
    x: 175,
    y: 0,
    z: -135,
    rotY: -8,
    bgTone: '#C26707',
    customVisual: () => (
      <div className="relative h-full w-full p-3 flex flex-col justify-between text-white select-none bg-[#C26707]">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[9px] font-bold text-white/90">03 · Ratio</span>
          <span className="rounded-full bg-white/20 px-1.5 py-0.5 font-mono text-[8px] font-bold">60-30-10</span>
        </div>
        <div className="my-auto flex flex-col items-center justify-center py-2">
          <div className="relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-white/50 bg-black/10">
            <span className="font-display text-xs font-black tracking-tight">4.5:1</span>
          </div>
          <span className="mt-2 font-mono text-[8.5px] font-bold text-white/90">WCAG Standard</span>
        </div>
        <div className="border-t border-white/20 pt-1.5">
          <p className="font-display text-[10px] font-bold leading-tight">Hue &amp; Contrast</p>
          <p className="font-mono text-[8px] text-white/70">Accessible Scale</p>
        </div>
      </div>
    ),
  },
  // index 7: Right Center Wing
  {
    id: 'frame-08',
    wing: 'typography',
    tag: '04 · Modular Scale',
    title: 'Stories in Motion',
    subtitle: 'Swiss Editorial Hierarchy',
    route: '/playground?tool=typography',
    width: 150,
    height: 235,
    x: 325,
    y: 0,
    z: -75,
    rotY: -15,
    bgTone: '#FFFFFF',
    customVisual: () => (
      <div className="relative h-full w-full p-3.5 flex flex-col justify-between text-ink select-none bg-white border border-border-subtle">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[9px] font-bold text-brand-magenta">04 · Type</span>
          <span className="rounded-full bg-brand-magenta px-1.5 py-0.5 font-mono text-[8px] font-bold text-white">Scale</span>
        </div>
        <div className="my-auto space-y-2 py-1">
          <h4 className="font-display text-sm font-black tracking-tight leading-tight">Stories in Motion.</h4>
          <div className="font-mono text-[7.5px] text-muted space-y-0.5 border-l border-ink/20 pl-2 leading-tight">
            <p>H1 32 · BODY 16</p>
            <p>LINE HEIGHT 140%</p>
            <p>SWISS EDITORIAL</p>
          </div>
        </div>
        <div className="border-t border-border-subtle pt-1.5">
          <p className="font-display text-[10px] font-bold leading-tight">Visual Hierarchy</p>
          <p className="font-mono text-[8px] text-muted">Modular Ratio</p>
        </div>
      </div>
    ),
  },
  // index 8: Inner Right Wing
  {
    id: 'frame-09',
    wing: 'typography',
    tag: '05 · Spatial Grid',
    title: 'Prismatic Refraction',
    subtitle: '8pt Cadence & Light Spectrum',
    route: '/playground?tool=grid',
    width: 155,
    height: 240,
    x: 465,
    y: 0,
    z: -5,
    rotY: -22,
    bgTone: '#18181B',
    customVisual: () => (
      <div className="relative h-full w-full overflow-hidden flex flex-col justify-between p-3 select-none bg-[#18181B] text-white">
        <div className="flex items-center justify-between z-10">
          <span className="font-mono text-[9px] font-bold text-white/80">05 · Grid</span>
          <span className="rounded-full bg-white/20 px-1.5 py-0.5 font-mono text-[8px] font-bold">8pt</span>
        </div>
        <div className="absolute inset-0 z-0">
          <svg viewBox="0 0 200 260" className="h-full w-full object-cover" fill="none" aria-hidden="true">
            <rect width="200" height="260" fill="#18181B" />
            <path d="M-40 240 L160 -20 L190 -20 L-10 240 Z" fill="#3B82F6" opacity="0.9" />
            <path d="M-10 240 L190 -20 L215 -20 L15 240 Z" fill="#10B981" opacity="0.95" />
            <path d="M15 240 L215 -20 L235 -20 L35 240 Z" fill="#F59E0B" opacity="0.9" />
            <path d="M35 240 L235 -20 L255 -20 L55 240 Z" fill="#EF4444" opacity="0.85" />
            <path d="M55 240 L255 -20 L275 -20 L75 240 Z" fill="#8B5CF6" opacity="0.8" />
          </svg>
        </div>
        <div className="relative z-10 border-t border-white/20 pt-1.5 bg-black/60 -mx-3 -mb-3 p-3">
          <p className="font-display text-[10px] font-bold leading-tight">Spectral Cadence</p>
          <p className="font-mono text-[8px] text-white/70">8pt Spatial Rhythm</p>
        </div>
      </div>
    ),
  },
  // index 9: Mid Right Wing
  {
    id: 'frame-10',
    wing: 'figma',
    tag: '06 · Modern Lifestyle',
    title: 'AURA 3D Character Studio',
    subtitle: 'Micro-interactions & Spatial Flow',
    route: '/learn/chapter-02',
    width: 160,
    height: 245,
    x: 595,
    y: 0,
    z: 75,
    rotY: -28,
    imageSrc: imgSlideAura,
    bgTone: '#F5F5F4',
  },
  // index 10: Far Right Edge
  {
    id: 'frame-11',
    wing: 'figma',
    tag: '07 · Studio & Form',
    title: 'Dark Automotive Studio',
    subtitle: 'Industrial Precision',
    route: '/figma',
    width: 165,
    height: 250,
    x: 715,
    y: 0,
    z: 155,
    rotY: -34,
    imageSrc: imgBg1,
    bgTone: '#121214',
  },
];

// Pure 3D Circular Amphitheater Cylinder Geometry
export const CYLINDER_RADIUS = 880;
export const Z_APEX = -180;
export const Z_CENTER = Z_APEX + CYLINDER_RADIUS; // 700px
export const ANGLE_STEP_DEG = 11.4;
export const ANGLE_STEP_RAD = (ANGLE_STEP_DEG * Math.PI) / 180;
export const DRAG_SENSITIVITY = 1 / 160;

export function getCardCircularTransform(k: number) {
  const thetaRad = k * ANGLE_STEP_RAD;
  const x = CYLINDER_RADIUS * Math.sin(thetaRad);
  const z = Z_CENTER - CYLINDER_RADIUS * Math.cos(thetaRad);
  const rotY = -k * ANGLE_STEP_DEG;
  return { x, z, rotY };
}

export function safeMod(val: number, n: number): number {
  return ((val % n) + n) % n;
}
