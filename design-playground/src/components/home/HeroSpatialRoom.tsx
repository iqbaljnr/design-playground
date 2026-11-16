import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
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

// 11 Curved Cylindrical Frames replicating the panoramic amphitheater curve
export const SPATIAL_FRAMES: SpatialFrame[] = [
  // k = -5 (Far Left Wing)
  {
    id: 'frame-01',
    wing: 'visual',
    tag: '01 · Art Direction',
    title: 'Floral & Human Form',
    subtitle: 'Expressive Visual Thinking',
    route: '/learn/chapter-01',
    width: 175,
    height: 255,
    x: -785,
    y: 0,
    z: 190,
    rotY: 36,
    imageSrc: imgEx1,
    bgTone: '#1E293B',
  },
  // k = -4 (Mid Left Wing)
  {
    id: 'frame-02',
    wing: 'visual',
    tag: '01 · Form & Sculpture',
    title: 'Emerald Aesthetic Chair',
    subtitle: 'Form Following Emotion',
    route: '/learn/chapter-01',
    width: 165,
    height: 245,
    x: -655,
    y: 0,
    z: 105,
    rotY: 30,
    imageSrc: imgChairAesthetic,
    bgTone: '#E2E8F0',
  },
  // k = -3 (Inner Left Wing)
  {
    id: 'frame-03',
    wing: 'visual',
    tag: '01 · Purpose & Utility',
    title: 'Architectural Chair Design',
    subtitle: 'Ergonomic Function',
    route: '/learn/chapter-01',
    width: 160,
    height: 240,
    x: -520,
    y: 0,
    z: 20,
    rotY: 24,
    imageSrc: imgChairDesign,
    bgTone: '#450A0A',
  },
  // k = -2 (Left Center Wing)
  {
    id: 'frame-04',
    wing: 'color',
    tag: '03 · Fluid Sculpture',
    title: 'Liquid Chrome Topography',
    subtitle: 'Fluid Canvas Depths',
    route: '/design-guide',
    width: 160,
    height: 240,
    x: -375,
    y: 0,
    z: -65,
    rotY: 17,
    imageSrc: imgBg2,
    bgTone: '#14161A',
  },
  // k = -1 (Near Center Left)
  {
    id: 'frame-05',
    wing: 'color',
    tag: '03 · Color Harmonies',
    title: 'Tactile Pastel Waves',
    subtitle: 'Soft Environmental Tones',
    route: '/design-guide',
    width: 155,
    height: 235,
    x: -215,
    y: 0,
    z: -135,
    rotY: 9,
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
  // k = 0 (Apex Centerpiece — Panoramic Filmstrip)
  {
    id: 'frame-06',
    wing: 'center',
    tag: 'Ecosystem',
    title: 'Multi-Screen Digital Filmstrip',
    subtitle: 'Design System & UI Components',
    route: '/design-guide',
    width: 240,
    height: 165,
    x: 0,
    y: 0,
    z: -180,
    rotY: 0,
    imageSrc: imgEx2,
    bgTone: '#0A0A0A',
  },
  // k = +1 (Near Center Right)
  {
    id: 'frame-07',
    wing: 'color',
    tag: '03 · Contrast Ratio',
    title: '60-30-10 Rule',
    subtitle: 'WCAG 4.5:1 Accessible Flow',
    route: '/design-guide',
    width: 155,
    height: 235,
    x: 215,
    y: 0,
    z: -135,
    rotY: -9,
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
  // k = +2 (Right Center Wing)
  {
    id: 'frame-08',
    wing: 'typography',
    tag: '04 · Modular Scale',
    title: 'Stories in Motion',
    subtitle: 'Swiss Editorial Hierarchy',
    route: '/design-guide',
    width: 155,
    height: 235,
    x: 375,
    y: 0,
    z: -65,
    rotY: -17,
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
  // k = +3 (Inner Right Wing)
  {
    id: 'frame-09',
    wing: 'typography',
    tag: '05 · Spatial Grid',
    title: 'Prismatic Refraction',
    subtitle: '8pt Cadence & Light Spectrum',
    route: '/design-guide',
    width: 160,
    height: 240,
    x: 520,
    y: 0,
    z: 20,
    rotY: -24,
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
  // k = +4 (Mid Right Wing)
  {
    id: 'frame-10',
    wing: 'figma',
    tag: '06 · Modern Lifestyle',
    title: 'AURA 3D Character Studio',
    subtitle: 'Micro-interactions & Spatial Flow',
    route: '/learn/chapter-02',
    width: 165,
    height: 245,
    x: 655,
    y: 0,
    z: 105,
    rotY: -30,
    imageSrc: imgSlideAura,
    bgTone: '#F5F5F4',
  },
  // k = +5 (Far Right Wing)
  {
    id: 'frame-11',
    wing: 'figma',
    tag: '07 · Studio & Form',
    title: 'Dark Automotive Studio',
    subtitle: 'Industrial Precision',
    route: '/figma',
    width: 175,
    height: 255,
    x: 785,
    y: 0,
    z: 190,
    rotY: -36,
    imageSrc: imgBg1,
    bgTone: '#121214',
  },
];

const PROMPT_PLACEHOLDERS = [
  'Explore the 3D studio, 8pt spatial grid & auto layout...',
  'Inspect 60-30-10 color rules & WCAG contrast math...',
  'Navigate to typography modular scales & Swiss hierarchies...',
  'Construct auto layout button components in Figma...',
  'Step into the creative room and test interactive sandboxes...',
];

const ZONE_PRESETS = [
  { label: 'All Studio', wing: 'all', xOffset: 0, zOffset: 0, rotYOffset: 0 },
  { label: 'Visual Arts', wing: 'visual', xOffset: 480, zOffset: 30, rotYOffset: -18 },
  { label: 'Color Harmony', wing: 'color', xOffset: 215, zOffset: 15, rotYOffset: -8 },
  { label: 'Typography', wing: 'typography', xOffset: -215, zOffset: 15, rotYOffset: 8 },
  { label: 'Figma Hub', wing: 'figma', xOffset: -480, zOffset: 30, rotYOffset: 18 },
];

export function HeroSpatialRoom() {
  const navigate = useNavigate();
  const roomRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [activeFrameId, setActiveFrameId] = useState<string | null>(null);
  const [selectedZone, setSelectedZone] = useState<string>('all');
  const [isDragging, setIsDragging] = useState(false);
  const [promptText, setPromptText] = useState('');
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  // Mouse tilt offsets
  const [mouseTilt, setMouseTilt] = useState<{ x: number; y: number; panX: number }>({ x: 0, y: 0, panX: 0 });

  // Camera Spatial Coordinates
  const cameraX = useMotionValue(0);
  const cameraZ = useMotionValue(0);
  const cameraRotY = useMotionValue(0);

  const smoothCameraX = useSpring(cameraX, { stiffness: 160, damping: 24, mass: 0.8 });
  const smoothCameraZ = useSpring(cameraZ, { stiffness: 160, damping: 24, mass: 0.8 });
  const smoothCameraRotY = useSpring(cameraRotY, { stiffness: 160, damping: 24, mass: 0.8 });

  // Rotating placeholder
  useEffect(() => {
    const timer = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % PROMPT_PLACEHOLDERS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Floor Perspective Grid Canvas Renderer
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
      const vpX = w / 2 + mouseTilt.panX * 0.35; // Vanishing point reacts to camera pan

      // Draw subtle receding floor grid lines
      ctx.lineWidth = 1;
      const numLines = 26;
      const maxSpread = w * 1.5;

      for (let i = 0; i <= numLines; i++) {
        const spreadFactor = (i / numLines) * 2 - 1; // -1 to 1
        const groundX = w / 2 + spreadFactor * maxSpread;

        ctx.strokeStyle = 'rgba(23, 23, 23, 0.055)';
        ctx.beginPath();
        ctx.moveTo(vpX, horizonY);
        ctx.lineTo(groundX, h);
        ctx.stroke();
      }

      // Horizontal depth rings on the floor
      const numRings = 7;
      for (let j = 1; j <= numRings; j++) {
        const t = (j / numRings);
        const y = horizonY + (h - horizonY) * Math.pow(t, 2.2);
        ctx.strokeStyle = `rgba(23, 23, 23, ${0.025 + t * 0.045})`;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Ambient studio dust / light particles floating in 3D perspective
      ctx.fillStyle = 'rgba(194, 24, 91, 0.22)';
      const particleCount = 20;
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

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [mouseTilt.panX]);

  // Mouse Parallax
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!roomRef.current) return;
    const rect = roomRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const normX = (e.clientX - centerX) / (rect.width / 2);
    const normY = (e.clientY - centerY) / (rect.height / 2);

    setMouseTilt({
      x: Math.max(-1, Math.min(1, normX)) * 5,
      y: Math.max(-1, Math.min(1, normY)) * -3,
      panX: normX * 45,
    });
  };

  const handleMouseLeave = () => {
    setMouseTilt({ x: 0, y: 0, panX: 0 });
    setActiveFrameId(null);
  };

  // Drag to pan camera through 3D room
  const dragStartRef = useRef<{ clientX: number; startX: number } | null>(null);

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    dragStartRef.current = {
      clientX: e.clientX,
      startX: cameraX.get(),
    };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || !dragStartRef.current) return;
    const deltaX = e.clientX - dragStartRef.current.clientX;
    const newX = dragStartRef.current.startX + deltaX * 0.9;
    cameraX.set(Math.max(-550, Math.min(550, newX)));
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  // Spatial Wheel Scroll support
  const handleWheel = useCallback((e: React.WheelEvent<HTMLDivElement>) => {
    // If user is scrolling horizontally or holding shift
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (e.shiftKey ? e.deltaY : 0);
    if (delta !== 0) {
      e.preventDefault();
      const currentX = cameraX.get();
      const nextX = Math.max(-550, Math.min(550, currentX - delta * 0.8));
      cameraX.set(nextX);
    }
  }, [cameraX]);

  // Camera Zone preset handler
  const handleZoneSelect = (preset: typeof ZONE_PRESETS[0]) => {
    setSelectedZone(preset.wing);
    cameraX.set(preset.xOffset);
    cameraZ.set(preset.zOffset);
    cameraRotY.set(preset.rotYOffset);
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
      className="relative w-full overflow-x-clip select-none pt-2 pb-4 sm:pt-4 sm:pb-6"
    >
      {/* 1. ROOM PERSPECTIVE CANVAS BACKGROUND */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full pointer-events-none"
        aria-hidden="true"
      />

      {/* 2. EDITORIAL SERIF HEADLINE */}
      <div className="relative z-20 mx-auto max-w-4xl px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-3 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-elevated px-3 py-0.5 shadow-2xs"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-brand-magenta animate-pulse" aria-hidden="true" />
          <span className="font-display text-xs font-bold text-ink">3D Spatial Studio</span>
          <span className="hidden xs:inline text-border-strong" aria-hidden="true">/</span>
          <span className="hidden xs:inline font-mono text-xs text-muted">Creative Workshop 2026</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-editorial-serif text-[1.75rem] xs:text-[2.1rem] sm:text-6xl lg:text-[5rem] font-normal leading-[1.08] tracking-[-0.03em] text-ink"
        >
          One platform.
          <br />
          Every creative outcome.
        </motion.h1>
      </div>

      {/* 3. 3D SPATIAL GALLERY ROOM STAGE */}
      <div className="relative w-full overflow-x-clip">
        <div
          onWheel={handleWheel}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative mx-auto mt-4 sm:mt-6 h-[290px] sm:h-[340px] lg:h-[370px] w-full max-w-[1440px] cursor-grab active:cursor-grabbing perspective-[1200px]"
        >
          {/* Dynamic 3D Camera Stage */}
          <motion.div
            style={{
              x: smoothCameraX,
              z: smoothCameraZ,
              rotateY: useTransform(smoothCameraRotY, (r) => r + mouseTilt.x),
              rotateX: mouseTilt.y,
              transformStyle: 'preserve-3d',
            }}
            className="relative h-full w-full flex items-center justify-center scale-[0.52] xs:scale-[0.65] sm:scale-[0.82] lg:scale-100 origin-center transition-transform"
          >
            {SPATIAL_FRAMES.map((frame) => (
              <SpatialRoomCard
                key={frame.id}
                frame={frame}
                activeFrameId={activeFrameId}
                setActiveFrameId={setActiveFrameId}
                isDragging={isDragging}
              />
            ))}
          </motion.div>
        </div>
      </div>

      {/* 4. SPATIAL ROOM WING SELECTOR PILLS */}
      <div className="relative z-20 mx-auto mt-2 flex flex-wrap items-center justify-center gap-1 sm:gap-2 px-2 sm:px-4">
        {ZONE_PRESETS.map((preset) => {
          const isActive = selectedZone === preset.wing;
          return (
            <button
              key={preset.label}
              type="button"
              onClick={() => handleZoneSelect(preset)}
              className={`rounded-full px-2.5 py-0.5 sm:px-3 sm:py-1 font-display text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer ${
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
      <div className="relative z-20 mx-auto mt-4 sm:mt-6 max-w-2xl px-4 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="text-xs sm:text-[13.5px] leading-relaxed text-muted font-normal max-w-xs sm:max-w-xl mx-auto"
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
          className="mt-4 mx-auto max-w-[335px] sm:max-w-lg"
        >
          <div className="relative flex items-center rounded-full border border-[#2A2A2E] bg-[#171719] px-3.5 py-2 shadow-xs transition-colors duration-150 focus-within:border-brand-magenta">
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

interface SpatialRoomCardProps {
  frame: SpatialFrame;
  activeFrameId: string | null;
  setActiveFrameId: (id: string | null) => void;
  isDragging: boolean;
}

function SpatialRoomCard({
  frame,
  activeFrameId,
  setActiveFrameId,
  isDragging,
}: SpatialRoomCardProps) {
  const isHovered = activeFrameId === frame.id;

  // Lift slightly forward on hover
  const targetZ = isHovered ? frame.z + 45 : frame.z;
  const targetScale = isHovered ? 1.05 : 1;

  return (
    <motion.div
      style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        marginLeft: -frame.width / 2,
        marginTop: -frame.height / 2,
        x: frame.x,
        y: frame.y,
        z: targetZ,
        rotateY: frame.rotY,
        rotateX: frame.rotX || 0,
        width: frame.width,
        height: frame.height,
        transformStyle: 'preserve-3d',
        zIndex: isHovered ? 120 : Math.round(50 + (frame.z + 200) / 4),
      }}
      animate={{ scale: targetScale }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => !isDragging && setActiveFrameId(frame.id)}
      className="origin-center"
    >
      <Link
        to={frame.route}
        className="group relative block h-full w-full no-underline focus:outline-none"
        aria-label={`${frame.tag}: ${frame.title} - ${frame.subtitle}`}
        onClick={(e) => {
          if (isDragging) e.preventDefault();
        }}
      >
        <div
          className={`relative h-full w-full overflow-hidden rounded-2xl border border-black/10 shadow-xs transition-colors duration-200 ${
            isHovered ? 'ring-2 ring-brand-magenta' : ''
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
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : null}

          {/* Hover Spotlight Info Capsule */}
          <div
            className={`absolute inset-x-0 bottom-0 z-10 bg-black/85 p-2.5 text-white transition-opacity duration-200 ${
              isHovered ? 'opacity-100' : 'opacity-0'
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
    </motion.div>
  );
}
