import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';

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

const PROMPT_PLACEHOLDERS = [
  'Explore the 3D studio, 8pt spatial grid & auto layout...',
  'Inspect 60-30-10 color rules & WCAG contrast math...',
  'Navigate to typography modular scales & Swiss hierarchies...',
  'Construct auto layout button components in Figma...',
  'Step into the creative room and test interactive sandboxes...',
];

const ZONE_PRESETS = [
  { label: 'All Studio', wing: 'all', targetIndex: 5 },
  { label: 'Visual Arts', wing: 'visual', targetIndex: 1 },
  { label: 'Color Harmony', wing: 'color', targetIndex: 4 },
  { label: 'Typography', wing: 'typography', targetIndex: 7 },
  { label: 'Figma Hub', wing: 'figma', targetIndex: 9 },
];

function safeMod(val: number, n: number): number {
  return ((val % n) + n) % n;
}

function getShortestPathDelta(currentPos: number, targetIndex: number, n: number = 11): number {
  const currentMod = safeMod(currentPos, n);
  let diff = targetIndex - currentMod;
  if (diff > n / 2) diff -= n;
  if (diff < -n / 2) diff += n;
  return diff;
}


export function HeroSpatialRoom() {
  const navigate = useNavigate();
  const roomRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>(new Array(11).fill(null));

  const [activeFrameId, setActiveFrameId] = useState<string | null>(null);
  const [selectedZone, setSelectedZone] = useState<string>('all');
  const [promptText, setPromptText] = useState('');
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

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
  const lastActiveWingRef = useRef<string>('all');

  // Rotating placeholder
  useEffect(() => {
    const timer = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % PROMPT_PLACEHOLDERS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Floor Perspective Grid Canvas Renderer (Runs on hardware canvas with zero react overhead)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let time = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      time += 0.015;
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;

      ctx.clearRect(0, 0, w, h);

      // Studio Room floor horizon line
      const horizonY = h * 0.58;
      const vpX = w / 2 + currentTiltRef.current.panX * 0.35;

      // Draw subtle receding floor grid lines
      ctx.lineWidth = 1;
      const numLines = 28;
      const maxSpread = w * 1.6;

      for (let i = 0; i <= numLines; i++) {
        const spreadFactor = (i / numLines) * 2 - 1;
        const groundX = w / 2 + spreadFactor * maxSpread;

        ctx.strokeStyle = 'rgba(10, 10, 10, 0.05)';
        ctx.beginPath();
        ctx.moveTo(vpX, horizonY);
        ctx.lineTo(groundX, h);
        ctx.stroke();
      }

      // Horizontal depth rings on the floor
      const numRings = 7;
      for (let j = 1; j <= numRings; j++) {
        const t = j / numRings;
        const y = horizonY + (h - horizonY) * Math.pow(t, 2.2);
        ctx.strokeStyle = `rgba(10, 10, 10, ${0.02 + t * 0.04})`;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Ambient studio dust / light particles floating in 3D perspective
      ctx.fillStyle = 'rgba(104, 74, 255, 0.25)';
      const particleCount = 22;
      for (let p = 0; p < particleCount; p++) {
        const px = (Math.sin(p * 99 + time * 0.4) * 0.5 + 0.5) * w;
        const py = (Math.cos(p * 37 + time * 0.3) * 0.5 + 0.5) * (h * 0.85);
        const pSize = Math.sin(p + time) * 1 + 1.8;
        ctx.beginPath();
        ctx.arc(px, py, pSize, 0, Math.PI * 2);
        ctx.fill();
      }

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

      // 4. Sync active zone selector pill when center card shifts
      const centerIndex = safeMod(Math.round(currentP), N);
      const centerWing = SPATIAL_FRAMES[centerIndex].wing;
      const activeWingKey = centerWing === 'center' ? 'all' : centerWing;

      if (activeWingKey !== lastActiveWingRef.current) {
        lastActiveWingRef.current = activeWingKey;
        setSelectedZone(activeWingKey);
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

  // Camera Zone preset handler via shortest circular path
  const handleZoneSelect = (preset: typeof ZONE_PRESETS[0]) => {
    setSelectedZone(preset.wing);
    velocityRef.current = 0;
    const delta = getShortestPathDelta(positionRef.current, preset.targetIndex);
    targetPositionRef.current = positionRef.current + delta;
  };

  const handlePromptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = promptText.trim().toLowerCase();
    if (!query) {
      navigate('/hub');
      return;
    }
    if (query.includes('color') || query.includes('60-30-10')) {
      navigate('/design-guide');
    } else if (query.includes('typo') || query.includes('font') || query.includes('scale')) {
      navigate('/design-guide');
    } else if (query.includes('grid') || query.includes('8pt') || query.includes('layout')) {
      navigate('/design-guide');
    } else if (query.includes('figma') || query.includes('auto layout')) {
      navigate('/figma');
    } else if (query.includes('lab')) {
      navigate('/lab');
    } else {
      navigate('/hub');
    }
  };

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

      {/* 4. SPATIAL ROOM WING SELECTOR PILLS */}
      <div className="relative z-20 mx-auto mt-2 sm:mt-2.5 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-4">
        {ZONE_PRESETS.map((preset) => {
          const isActive = selectedZone === preset.wing;
          return (
            <button
              key={preset.label}
              type="button"
              onClick={() => handleZoneSelect(preset)}
              className={`rounded-full px-2.5 py-0.5 sm:px-3 sm:py-0.5 font-display text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer ${
                isActive
                  ? 'bg-dark text-white'
                  : 'bg-elevated border border-border-subtle text-muted hover:text-ink hover:border-border-strong'
              }`}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      {/* 5. EDITORIAL SUBTITLE & CAPTION */}
      <div className="relative z-20 mx-auto mt-2.5 sm:mt-3 max-w-2xl px-4 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-xs sm:text-[13.5px] leading-relaxed text-ink/75 font-normal max-w-xs sm:max-w-xl mx-auto"
        >
          Be the creative director. Step into a 3D spatial studio gathering visual thinking,
          <br className="hidden sm:inline" />
          color harmonies, typography, and Figma workflows in one shared gallery room.
        </motion.p>

        {/* 6. SLEEK FLOATING PROMPT CAPSULE */}
        <motion.form
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          onSubmit={handlePromptSubmit}
          className="mt-2.5 sm:mt-3 mx-auto max-w-[340px] sm:max-w-lg"
        >
          <div className="relative flex items-center rounded-full border border-[#2A2A2E] bg-[#171719] px-3.5 py-1.5 sm:py-2 shadow-xs transition-colors duration-150 focus-within:border-brand-magenta">
            {/* Left Glyph icon */}
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-white" aria-hidden="true">
              <Sparkles size={13} />
            </div>

            {/* Input field */}
            <input
              type="text"
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              placeholder={PROMPT_PLACEHOLDERS[placeholderIndex]}
              aria-label="Search or explore creative design modules"
              className="w-full bg-transparent px-3 text-xs sm:text-sm text-white placeholder:text-neutral-400 focus:outline-none transition-colors"
            />

            {/* Action Submit button */}
            <button
              type="submit"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[#171719] transition-colors hover:bg-brand-magenta hover:text-white cursor-pointer"
              aria-label="Explore topic"
            >
              <ArrowRight size={13} />
            </button>
          </div>
        </motion.form>
      </div>
    </div>
  );
}
