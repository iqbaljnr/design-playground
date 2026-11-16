import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

import imgBg1 from '../../assets/figma_assets/backgrounnd/1.jpeg';
import imgBg2 from '../../assets/figma_assets/backgrounnd/2.jpeg';
import imgEx1 from '../../assets/figma_assets/examples/1.jpeg';
import imgEx2 from '../../assets/figma_assets/examples/2.png';
import imgChairAesthetic from '../../assets/chair_aesthetic.png';
import imgChairDesign from '../../assets/chair_design.png';
import imgSlideAura from '../../assets/3.png';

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
    route: '/design-guide',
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
    route: '/design-guide',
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
    route: '/design-guide',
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
    route: '/design-guide',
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
    route: '/design-guide',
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
    route: '/design-guide',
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

// Pure 3D Circular Amphitheater Cylinder Geometry (rotasi melingkar sempurna)
const CYLINDER_RADIUS = 880;
const Z_APEX = -180;
const Z_CENTER = Z_APEX + CYLINDER_RADIUS; // 700px (center of cylinder)
const ANGLE_STEP_DEG = 11.4; // 11.4 deg per card slot
const ANGLE_STEP_RAD = (ANGLE_STEP_DEG * Math.PI) / 180;
const DRAG_SENSITIVITY = 1 / 160;

export function getCardCircularTransform(k: number) {
  const thetaRad = k * ANGLE_STEP_RAD;
  const x = CYLINDER_RADIUS * Math.sin(thetaRad);
  const z = Z_CENTER - CYLINDER_RADIUS * Math.cos(thetaRad);
  const rotY = -k * ANGLE_STEP_DEG;
  return { x, z, rotY };
}

function safeMod(val: number, n: number): number {
  return ((val % n) + n) % n;
}

export function HeroSpatialRoom() {
  const roomRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>(new Array(11).fill(null));

  const [activeFrameId, setActiveFrameId] = useState<string | null>(null);

  // High performance animation refs (Zero React re-renders during drag/RAF)
  const positionRef = useRef(5); // Starts centered on index 5 (filmstrip)
  const targetPositionRef = useRef(5);
  const velocityRef = useRef(0);
  const isPointerDownRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartRef = useRef<{ clientX: number; startPos: number; lastTime: number; lastX: number } | null>(null);
  const dragDistanceRef = useRef(0);
  const hoveredIdRef = useRef<string | null>(null);
  const targetTiltRef = useRef({ x: 0, y: 0, panX: 0 });
  const currentTiltRef = useRef({ x: 0, y: 0, panX: 0 });

  // Architectural 3D Studio Room Perspective & Atmospheric Canvas Renderer
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let time = 0;

    // Seeded multi-plane 3D spatial particles for depth atmosphere
    const PARTICLE_COUNT = 32;
    const particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
      baseX: (Math.sin(i * 12.9898) * 0.5 + 0.5),
      baseY: (Math.cos(i * 78.233) * 0.5 + 0.5),
      z: 0.9 + (i % 5) * 0.9, // Z depth from near to far
      speed: 0.2 + (i % 4) * 0.15,
      phase: i * 1.37,
      size: 1.2 + (5 - (i % 5)) * 0.45,
      isViolet: i % 3 === 0,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      time += 0.012;
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;

      ctx.clearRect(0, 0, w, h);

      // Camera & Spatial Room Geometry
      const horizonY = h * 0.52;
      const vpX = w / 2;
      const camX = currentTiltRef.current.panX * 0.6;
      const camY = currentTiltRef.current.y * 2.2;
      const floorBaseY = 160;

      // 1. SOFT STUDIO AMBIENT LIGHTING POOL (Floor & Room Center)
      const floorLight = ctx.createRadialGradient(
        vpX - camX * 0.2, horizonY + (h - horizonY) * 0.4, 20,
        vpX - camX * 0.2, horizonY + (h - horizonY) * 0.4, Math.max(w * 0.55, 600)
      );
      floorLight.addColorStop(0, 'rgba(104, 74, 255, 0.042)');
      floorLight.addColorStop(0.45, 'rgba(104, 74, 255, 0.012)');
      floorLight.addColorStop(1, 'rgba(104, 74, 255, 0)');
      ctx.fillStyle = floorLight;
      ctx.fillRect(0, horizonY - 30, w, h - horizonY + 30);

      // 2. BACK WALL CYCLORAMA SEAM & ARCHITECTURAL GRID
      // Cyclorama horizon boundary
      const seamGrad = ctx.createLinearGradient(0, 0, w, 0);
      seamGrad.addColorStop(0, 'rgba(10, 10, 10, 0)');
      seamGrad.addColorStop(0.15, 'rgba(10, 10, 10, 0.04)');
      seamGrad.addColorStop(0.85, 'rgba(10, 10, 10, 0.04)');
      seamGrad.addColorStop(1, 'rgba(10, 10, 10, 0)');
      ctx.strokeStyle = seamGrad;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, horizonY);
      ctx.lineTo(w, horizonY);
      ctx.stroke();

      // Back wall vertical panel seams (Architectural rhythm)
      const wallStep = Math.max(100, w / 12);
      for (let wx = -7; wx <= 7; wx++) {
        const wallX = vpX + wx * wallStep - camX * 0.2;
        if (wallX < 0 || wallX > w) continue;
        const distRatio = Math.abs(wx) / 7;
        const wallAlpha = Math.max(0, 0.03 * (1 - distRatio));
        const wallGrad = ctx.createLinearGradient(wallX, horizonY - 140, wallX, horizonY);
        wallGrad.addColorStop(0, 'rgba(10, 10, 10, 0)');
        wallGrad.addColorStop(1, `rgba(10, 10, 10, ${wallAlpha.toFixed(3)})`);
        ctx.strokeStyle = wallGrad;
        ctx.beginPath();
        ctx.moveTo(wallX, horizonY - 130);
        ctx.lineTo(wallX, horizonY);
        ctx.stroke();
      }

      // Studio Crosshair Precision Reference Points
      ctx.fillStyle = 'rgba(10, 10, 10, 0.12)';
      ctx.font = '10px monospace';
      const crosshairs = [-4, -2, 2, 4];
      crosshairs.forEach((col) => {
        const cx = vpX + col * wallStep - camX * 0.2;
        const cy = horizonY - 45;
        if (cx > 20 && cx < w - 20) {
          ctx.beginPath();
          ctx.moveTo(cx - 3, cy);
          ctx.lineTo(cx + 3, cy);
          ctx.moveTo(cx, cy - 3);
          ctx.lineTo(cx, cy + 3);
          ctx.strokeStyle = 'rgba(10, 10, 10, 0.08)';
          ctx.stroke();
        }
      });

      // 3. ROOM SIDE PERSPECTIVE BOUNDARIES (Room corners)
      const roomBackHalfW = Math.min(w * 0.44, 620);
      const leftCornerX = vpX - roomBackHalfW - camX * 0.25;
      const rightCornerX = vpX + roomBackHalfW - camX * 0.25;

      const cornerGradL = ctx.createLinearGradient(0, h, leftCornerX, horizonY);
      cornerGradL.addColorStop(0, 'rgba(10, 10, 10, 0.035)');
      cornerGradL.addColorStop(1, 'rgba(10, 10, 10, 0.005)');
      ctx.strokeStyle = cornerGradL;
      ctx.beginPath();
      ctx.moveTo(-w * 0.1, h);
      ctx.lineTo(leftCornerX, horizonY);
      ctx.stroke();

      const cornerGradR = ctx.createLinearGradient(w, h, rightCornerX, horizonY);
      cornerGradR.addColorStop(0, 'rgba(10, 10, 10, 0.035)');
      cornerGradR.addColorStop(1, 'rgba(10, 10, 10, 0.005)');
      ctx.strokeStyle = cornerGradR;
      ctx.beginPath();
      ctx.moveTo(w * 1.1, h);
      ctx.lineTo(rightCornerX, horizonY);
      ctx.stroke();

      // 4. TRUE 3D FLOOR PERSPECTIVE GRID (No pointy cone, wide parallel lines in 3D)
      // Transverse (horizontal) depth rings across the floor
      const numTransverse = 13;
      for (let k = 0; k < numTransverse; k++) {
        const z = 1.0 + k * 0.36;
        const y = horizonY + (floorBaseY + camY) / z;
        if (y > h || y < horizonY + 3) continue;
        const t = 1 - k / numTransverse;
        const alpha = 0.06 * Math.pow(t, 1.3);
        ctx.strokeStyle = `rgba(10, 10, 10, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Longitudinal (depth) grid lines parallel in 3D world space
      const gridStep = Math.max(55, w / 24);
      const numLongitudinal = Math.ceil(w / gridStep) + 6;
      const zNear = 0.95;
      const zFar = 5.0;

      for (let i = -numLongitudinal / 2; i <= numLongitudinal / 2; i++) {
        const worldX = i * gridStep;
        const nearX = vpX + (worldX - camX) / zNear;
        const nearY = horizonY + (floorBaseY + camY) / zNear;
        const farX = vpX + (worldX - camX) / zFar;
        const farY = horizonY + (floorBaseY + camY) / zFar;

        const distRatio = Math.abs(i) / (numLongitudinal / 2);
        const baseAlpha = 0.065 * (1 - distRatio * 0.4);

        const lineGrad = ctx.createLinearGradient(nearX, nearY, farX, farY);
        lineGrad.addColorStop(0, `rgba(10, 10, 10, ${baseAlpha.toFixed(3)})`);
        lineGrad.addColorStop(0.65, `rgba(10, 10, 10, ${(baseAlpha * 0.35).toFixed(3)})`);
        lineGrad.addColorStop(1, 'rgba(10, 10, 10, 0)');

        ctx.strokeStyle = lineGrad;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(nearX, nearY);
        ctx.lineTo(farX, farY);
        ctx.stroke();
      }

      // 5. DYNAMIC 3D AMBIENT CARD CONTACT SHADOWS ON FLOOR
      // Project floor contact occlusion for each active card in the amphitheater
      const N = SPATIAL_FRAMES.length;
      const currentP = positionRef.current;
      for (let i = 0; i < N; i++) {
        const k = safeMod(i - currentP + N / 2, N) - N / 2;
        const absK = Math.abs(k);
        if (absK > 5.2) continue; // Peripheral culled

        const { x: cardX, z: cardZ } = getCardCircularTransform(k);
        const depthScale = 1 / (1 + (cardZ + 200) * 0.001);
        const shadowX = vpX + (cardX - camX * 0.45) * depthScale;
        const shadowY = horizonY + 70 + (cardZ + 200) * 0.16;
        const shadowW = Math.max(32, 68 * depthScale);
        const shadowH = Math.max(6, 14 * depthScale);

        const shadowAlpha = Math.max(0, 0.055 * (1 - absK / 5.5));
        const shadowGrad = ctx.createRadialGradient(
          shadowX, shadowY, 2,
          shadowX, shadowY, shadowW
        );
        shadowGrad.addColorStop(0, `rgba(10, 10, 10, ${shadowAlpha.toFixed(3)})`);
        shadowGrad.addColorStop(0.5, `rgba(10, 10, 10, ${(shadowAlpha * 0.35).toFixed(3)})`);
        shadowGrad.addColorStop(1, 'rgba(10, 10, 10, 0)');

        ctx.save();
        ctx.scale(1, shadowH / shadowW);
        ctx.fillStyle = shadowGrad;
        ctx.beginPath();
        ctx.arc(shadowX, shadowY * (shadowW / shadowH), shadowW, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 6. MULTI-LAYER 3D PARALLAX PARTICLES (Floating Studio Atmosphere)
      particles.forEach((p) => {
        // 3D parallax motion based on depth z
        const pParallaxX = -camX * (0.8 / p.z);
        const pParallaxY = -camY * (0.8 / p.z);

        const px = ((p.baseX * w + Math.sin(time * p.speed + p.phase) * 24 + pParallaxX) % w + w) % w;
        const py = ((p.baseY * h + Math.cos(time * p.speed * 0.8 + p.phase) * 18 + pParallaxY) % h + h) % h;
        const dynamicSize = p.size * (1 / Math.sqrt(p.z));

        const pAlpha = (0.28 / p.z) * (0.6 + Math.sin(time + p.phase) * 0.4);
        ctx.fillStyle = p.isViolet
          ? `rgba(104, 74, 255, ${pAlpha.toFixed(3)})`
          : `rgba(10, 10, 10, ${(pAlpha * 0.6).toFixed(3)})`;

        ctx.beginPath();
        ctx.arc(px, py, Math.max(0.8, dynamicSize), 0, Math.PI * 2);
        ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // Main 60-120fps Hardware-Accelerated RAF Physics Loop
  useEffect(() => {
    let animId: number;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      // 1. Mouse Tilt smoothing
      currentTiltRef.current.x += (targetTiltRef.current.x - currentTiltRef.current.x) * 0.08;
      currentTiltRef.current.y += (targetTiltRef.current.y - currentTiltRef.current.y) * 0.08;
      currentTiltRef.current.panX += (targetTiltRef.current.panX - currentTiltRef.current.panX) * 0.08;

      // Subtle banking tilt during rotation/drag to enhance the 3D circular feel
      const dragBank = Math.max(-2.5, Math.min(2.5, velocityRef.current * 18));
      if (stageRef.current) {
        stageRef.current.style.transform = `rotateY(${(currentTiltRef.current.x + dragBank).toFixed(2)}deg) rotateX(${currentTiltRef.current.y.toFixed(2)}deg)`;
      }

      // 2. Continuous Carousel Physics
      if (!isPointerDownRef.current) {
        if (Math.abs(velocityRef.current) > 0.003) {
          // Inertia coasting
          positionRef.current += velocityRef.current;
          velocityRef.current *= Math.pow(0.88, dt * 60);
          targetPositionRef.current = positionRef.current;
        } else {
          velocityRef.current = 0;
          // Smooth critically damped approach to target
          const diff = targetPositionRef.current - positionRef.current;
          if (Math.abs(diff) > 0.0005) {
            positionRef.current += diff * (1 - Math.pow(0.005, dt));
          } else {
            positionRef.current = targetPositionRef.current;
          }
        }
      }

      const currentP = positionRef.current;
      const N = SPATIAL_FRAMES.length; // 11

      // 3. Mutate 11 card transforms directly (Zero DOM thrashing, zero re-renders)
      for (let i = 0; i < N; i++) {
        const el = cardsRef.current[i];
        if (!el) continue;

        const frame = SPATIAL_FRAMES[i];
        // Circular modulo relative distance in [-5.5, +5.5]
        const k = safeMod(i - currentP + N / 2, N) - N / 2;
        const absK = Math.abs(k);

        // Invisible peripheral culling
        if (absK > 5.35) {
          if (el.style.display !== 'none') {
            el.style.display = 'none';
          }
          continue;
        }

        if (el.style.display === 'none') {
          el.style.display = 'block';
        }

        const { x, z, rotY } = getCardCircularTransform(k);

        let opacity = 1;
        if (absK > 4.6) {
          opacity = Math.max(0, Math.min(1, (5.35 - absK) / 0.75));
        }

        const isHovered = hoveredIdRef.current === frame.id;
        const liftZ = isHovered ? z + 45 : z;
        const scale = isHovered ? 1.05 : 1;
        const zIndex = isHovered ? 200 : Math.round(50 + (z + 200) / 4);

        el.style.transform = `translate3d(${x.toFixed(1)}px, ${frame.y}px, ${liftZ.toFixed(1)}px) rotateY(${rotY.toFixed(1)}deg) scale(${scale})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, []);

  // Mouse Parallax inside Studio Room
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!roomRef.current) return;
    const rect = roomRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const normX = (e.clientX - centerX) / (rect.width / 2);
    const normY = (e.clientY - centerY) / (rect.height / 2);

    targetTiltRef.current = {
      x: Math.max(-1, Math.min(1, normX)) * 5,
      y: Math.max(-1, Math.min(1, normY)) * -3,
      panX: normX * 45,
    };
  };

  const handleMouseLeave = () => {
    targetTiltRef.current = { x: 0, y: 0, panX: 0 };
    hoveredIdRef.current = null;
    setActiveFrameId(null);
  };

  // Pointer Drag handling with capture
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    isPointerDownRef.current = true;
    dragDistanceRef.current = 0;
    dragStartRef.current = {
      clientX: e.clientX,
      startPos: positionRef.current,
      lastTime: performance.now(),
      lastX: e.clientX,
    };
    velocityRef.current = 0;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isPointerDownRef.current || !dragStartRef.current) return;

    const totalDx = e.clientX - dragStartRef.current.clientX;
    const currentDist = Math.abs(totalDx);
    dragDistanceRef.current = Math.max(dragDistanceRef.current, currentDist);
    if (currentDist > 4) {
      isDraggingRef.current = true;
    }

    const nextPos = dragStartRef.current.startPos - totalDx * DRAG_SENSITIVITY;
    positionRef.current = nextPos;
    targetPositionRef.current = nextPos;

    const now = performance.now();
    const dt = Math.max(1, now - dragStartRef.current.lastTime);
    const stepDx = e.clientX - dragStartRef.current.lastX;
    const instVel = -(stepDx * DRAG_SENSITIVITY) / (dt / 16.67);
    velocityRef.current = velocityRef.current * 0.35 + instVel * 0.65;

    dragStartRef.current.lastTime = now;
    dragStartRef.current.lastX = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isPointerDownRef.current) return;
    isPointerDownRef.current = false;
    isDraggingRef.current = false;

    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // ignore
    }

    dragStartRef.current = null;
    velocityRef.current = Math.max(-0.4, Math.min(0.4, velocityRef.current));
  };

  // Spatial Wheel Scroll support
  const handleWheel = useCallback((e: React.WheelEvent<HTMLDivElement>) => {
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (e.shiftKey ? e.deltaY : 0);
    if (delta !== 0) {
      e.preventDefault();
      velocityRef.current = 0;
      const wheelStep = delta * 0.0035;
      targetPositionRef.current += wheelStep;
      positionRef.current += wheelStep;
    }
  }, []);

  return (
    <div
      ref={roomRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full overflow-hidden select-none py-2 sm:py-4"
    >
      {/* 1. ROOM PERSPECTIVE CANVAS BACKGROUND (FULL WIDTH) */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full pointer-events-none"
        aria-hidden="true"
      />

      {/* 2. HEADLINE (POPPINS BOLD) */}
      <div className="relative z-20 mx-auto max-w-4xl px-4 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="font-poppins text-2xl xs:text-3xl sm:text-5xl lg:text-[3.65rem] font-bold leading-[1.08] tracking-[-0.035em] text-ink"
        >
          One platform.
          <br />
          Every creative outcome.
        </motion.h1>
      </div>

      {/* 3. 3D SPATIAL GALLERY ROOM STAGE (FULL SCREEN BLEED INFINITE LOOP) */}
      <div className="relative w-full overflow-hidden">
        <div
          ref={containerRef}
          onWheel={handleWheel}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative mx-auto mt-2 sm:mt-3.5 h-[255px] xs:h-[280px] sm:h-[310px] lg:h-[335px] w-full cursor-grab active:cursor-grabbing perspective-[1200px] touch-pan-y select-none"
        >
          {/* Dynamic 3D Camera Stage */}
          <div
            ref={stageRef}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative h-full w-full flex items-center justify-center scale-[0.60] xs:scale-[0.72] sm:scale-[0.88] lg:scale-100 origin-center transition-transform"
          >
            {SPATIAL_FRAMES.map((frame, index) => {
              const initCoords = getCardCircularTransform(index - 5);
              const initX = initCoords.x;
              const initZ = initCoords.z;
              const initRotY = initCoords.rotY;
              const initZIndex = Math.round(50 + (initZ + 200) / 4);

              return (
                <div
                  key={frame.id}
                  ref={(el) => {
                    cardsRef.current[index] = el;
                  }}
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: '50%',
                    width: frame.width,
                    height: frame.height,
                    marginLeft: -frame.width / 2,
                    marginTop: -frame.height / 2,
                    transform: `translate3d(${initX}px, ${frame.y}px, ${initZ}px) rotateY(${initRotY}deg) scale(1)`,
                    zIndex: initZIndex,
                    transformStyle: 'preserve-3d',
                    willChange: 'transform, opacity',
                  }}
                  onMouseEnter={() => {
                    if (!isPointerDownRef.current && !isDraggingRef.current) {
                      hoveredIdRef.current = frame.id;
                      setActiveFrameId(frame.id);
                    }
                  }}
                  onMouseLeave={() => {
                    if (hoveredIdRef.current === frame.id) {
                      hoveredIdRef.current = null;
                      setActiveFrameId(null);
                    }
                  }}
                  className="origin-center"
                >
                  <Link
                    to={frame.route}
                    className="group relative block h-full w-full no-underline focus:outline-none"
                    aria-label={`${frame.tag}: ${frame.title} - ${frame.subtitle}`}
                    onClick={(e) => {
                      if (isDraggingRef.current || dragDistanceRef.current > 6) {
                        e.preventDefault();
                      }
                    }}
                  >
                    <div
                      className={`relative h-full w-full overflow-hidden rounded-2xl border border-black/10 shadow-xs transition-colors duration-200 ${
                        activeFrameId === frame.id ? 'ring-2 ring-brand-magenta' : ''
                      }`}
                      style={{ backgroundColor: frame.bgTone }}
                    >
                      {/* Custom Visual or Full-bleed high-res artwork */}
                      {frame.customVisual ? (
                        frame.customVisual()
                      ) : frame.imageSrc ? (
                        <img
                          src={frame.imageSrc}
                          alt={frame.title}
                          loading="lazy"
                          draggable={false}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 pointer-events-none select-none"
                        />
                      ) : null}

                      {/* Hover Spotlight Info Capsule */}
                      <div
                        className={`absolute inset-x-0 bottom-0 z-10 bg-black/85 p-2.5 text-white transition-opacity duration-200 ${
                          activeFrameId === frame.id ? 'opacity-100' : 'opacity-0'
                        }`}
                      >
                        <span className="font-mono text-[9px] font-bold text-brand-magenta">
                          {frame.tag}
                        </span>
                        <p className="mt-0.5 font-display text-xs font-bold leading-tight line-clamp-1 text-white">
                          {frame.title}
                        </p>
                      </div>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4. EDITORIAL HERO NARRATIVE: SUB-HEADLINE, BODY, AND CTA BUTTON */}
      <div className="relative z-20 mx-auto mt-4 sm:mt-6 max-w-2xl px-4 text-center">
        {/* Sub-headline */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-base sm:text-xl font-bold tracking-tight text-ink"
        >
          A curated spatial laboratory for visual thinkers and digital creators.
        </motion.h2>

        {/* Body Description */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="mt-2 text-xs sm:text-[14.5px] leading-relaxed text-ink/75 font-normal max-w-lg mx-auto"
        >
          Deconstruct 60-30-10 color contrast rules, Swiss typography hierarchies, and 8pt spatial cadences through tactile 3D modules and production Figma architectures.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 sm:mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
        >
          <Link
            to="/hub"
            className="inline-flex items-center gap-2 rounded-full bg-dark px-5 py-2 sm:px-6 sm:py-2.5 font-display text-xs sm:text-sm font-semibold text-white transition-colors duration-150 hover:bg-black group"
          >
            <span>Explore All Modules</span>
            <ArrowRight size={14} className="transition-transform duration-150 group-hover:translate-x-0.5" />
          </Link>
          <Link
            to="/design-guide"
            className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-elevated px-5 py-2 sm:px-6 sm:py-2.5 font-display text-xs sm:text-sm font-semibold text-ink transition-colors duration-150 hover:border-dark hover:bg-surface"
          >
            <span>View Design Guide</span>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
