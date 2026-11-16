import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';

import imgBg1 from '../../assets/figma_assets/backgrounnd/1.jpeg';
import imgBg2 from '../../assets/figma_assets/backgrounnd/2.jpeg';
import imgBg3 from '../../assets/figma_assets/backgrounnd/3.jpeg';
import imgEx1 from '../../assets/figma_assets/examples/1.jpeg';
import imgEx2 from '../../assets/figma_assets/examples/2.png';
import imgChairAesthetic from '../../assets/chair_aesthetic.png';
import imgChairDesign from '../../assets/chair_design.png';

export interface RibbonCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  route: string;
  aspect: 'tall' | 'wide' | 'square' | 'standard';
  imageSrc?: string;
  bgTone: string;
  customVisual?: () => React.ReactNode;
}

export const RIBBON_CARDS: RibbonCard[] = [
  {
    id: 'card-01',
    tag: 'Art Direction',
    title: 'Floral & Human Form',
    subtitle: 'Expressive Visual Thinking',
    route: '/learn/chapter-01',
    aspect: 'tall',
    imageSrc: imgEx1,
    bgTone: '#1E293B',
  },
  {
    id: 'card-02',
    tag: 'Form & Sculpture',
    title: 'Emerald Glass Form',
    subtitle: 'Design vs Aesthetics · Purpose',
    route: '/learn/chapter-01',
    aspect: 'tall',
    imageSrc: imgChairAesthetic,
    bgTone: '#E2E8F0',
  },
  {
    id: 'card-03',
    tag: '3D Surfaces',
    title: 'Reflective Chrome Flow',
    subtitle: 'Material & Spatial Depth',
    route: '/learn/chapter-02',
    aspect: 'standard',
    imageSrc: imgBg3,
    bgTone: '#0F172A',
  },
  {
    id: 'card-04',
    tag: 'Color Harmony',
    title: 'Topographic Waves',
    subtitle: 'Palette & Tactile Flow',
    route: '/design-guide',
    aspect: 'square',
    bgTone: '#1C1917',
    customVisual: () => (
      <svg viewBox="0 0 200 200" className="h-full w-full object-cover" fill="none" aria-hidden="true">
        <rect width="200" height="200" fill="#1C1917" />
        <path d="M-20 60 Q 40 120 100 70 T 220 90 L 220 220 L -20 220 Z" fill="#E0E7FF" opacity="0.85" />
        <path d="M-20 90 Q 60 160 120 100 T 220 130 L 220 220 L -20 220 Z" fill="#FCE7F3" opacity="0.9" />
        <path d="M-20 120 Q 50 190 130 130 T 220 160 L 220 220 L -20 220 Z" fill="#FEF3C7" opacity="0.95" />
        <path d="M-20 150 Q 70 200 140 160 T 220 190 L 220 220 L -20 220 Z" fill="#CCFBF1" />
      </svg>
    ),
  },
  {
    id: 'card-05',
    tag: 'Digital Showcase',
    title: 'Multi-frame Filmstrip',
    subtitle: 'Stories in Motion · UI Systems',
    route: '/design-guide',
    aspect: 'wide',
    imageSrc: imgEx2,
    bgTone: '#0A0A0A',
  },
  {
    id: 'card-06',
    tag: 'Structure & Purpose',
    title: 'Crimson Chair Architecture',
    subtitle: 'Functional Form & Utility',
    route: '/learn/chapter-01',
    aspect: 'square',
    imageSrc: imgChairDesign,
    bgTone: '#450A0A',
  },
  {
    id: 'card-07',
    tag: 'Spectral Light',
    title: 'Prismatic Refraction',
    subtitle: 'Visual Hierarchy & Balance',
    route: '/design-guide',
    aspect: 'standard',
    bgTone: '#18181B',
    customVisual: () => (
      <svg viewBox="0 0 200 260" className="h-full w-full object-cover" fill="none" aria-hidden="true">
        <rect width="200" height="260" fill="#18181B" />
        <path d="M-40 240 L160 -20 L190 -20 L-10 240 Z" fill="#3B82F6" opacity="0.9" />
        <path d="M-10 240 L190 -20 L215 -20 L15 240 Z" fill="#10B981" opacity="0.95" />
        <path d="M15 240 L215 -20 L235 -20 L35 240 Z" fill="#F59E0B" opacity="0.9" />
        <path d="M35 240 L235 -20 L255 -20 L55 240 Z" fill="#EF4444" opacity="0.85" />
        <path d="M55 240 L255 -20 L275 -20 L75 240 Z" fill="#8B5CF6" opacity="0.8" />
      </svg>
    ),
  },
  {
    id: 'card-08',
    tag: '3D Organic Nodes',
    title: 'Glossy Fluid Sculpture',
    subtitle: 'Micro-interactions & Flow',
    route: '/learn/chapter-02',
    aspect: 'tall',
    imageSrc: imgBg2,
    bgTone: '#2E1065',
  },
  {
    id: 'card-09',
    tag: 'Atmospheric Tone',
    title: 'Golden Industrial Render',
    subtitle: 'Lighting & Composition Order',
    route: '/figma',
    aspect: 'tall',
    imageSrc: imgBg1,
    bgTone: '#451A03',
  },
  {
    id: 'card-10',
    tag: 'Visual Identity',
    title: 'Swiss Editorial Graphic',
    subtitle: 'Typography & Layout Rules',
    route: '/figma',
    aspect: 'tall',
    imageSrc: imgEx1,
    bgTone: '#1E293B',
  },
];

const PROMPT_PLACEHOLDERS = [
  'Design a product launch campaign for a new sneaker drop...',
  'Explore 8pt spatial grid & responsive layout rules...',
  'Master 60-30-10 color theory & WCAG accessibility...',
  'Construct auto layout button components in Figma...',
  'Establish clear typographic modular scales & hierarchy...',
];

export function HeroCurvedRibbon() {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [promptText, setPromptText] = useState('');
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [isFocused, setIsFocused] = useState(false);
  const [tilt, setTilt] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const totalCards = RIBBON_CARDS.length;

  // Rotation offset angle in degrees
  const angleOffset = useMotionValue(0);
  const smoothAngle = useSpring(angleOffset, { stiffness: 220, damping: 28, mass: 0.8 });

  // Rotating placeholder
  useEffect(() => {
    const timer = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % PROMPT_PLACEHOLDERS.length);
    }, 4200);
    return () => clearInterval(timer);
  }, []);

  // Autoplay slow idle drift
  useEffect(() => {
    let animId: number;
    let lastTime = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      if (!isDragging && !activeCardId && !isFocused) {
        angleOffset.set(angleOffset.get() + dt * 1.3);
      }
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isDragging, activeCardId, isFocused, angleOffset]);

  // Subtle mouse 3D parallax on container
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const normX = (e.clientX - centerX) / (rect.width / 2);
    const normY = (e.clientY - centerY) / (rect.height / 2);
    setTilt({
      x: Math.max(-1, Math.min(1, normX)) * 3.5,
      y: Math.max(-1, Math.min(1, normY)) * -2,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setActiveCardId(null);
  };

  // Drag interaction handlers
  const dragStartRef = useRef<{ clientX: number; startAngle: number } | null>(null);

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    dragStartRef.current = {
      clientX: e.clientX,
      startAngle: angleOffset.get(),
    };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || !dragStartRef.current) return;
    const deltaX = e.clientX - dragStartRef.current.clientX;
    const deltaAngle = deltaX / 18;
    angleOffset.set(dragStartRef.current.startAngle - deltaAngle);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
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
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full overflow-hidden select-none pt-2 pb-6 sm:pt-4 sm:pb-8"
    >
      {/* 1. EDITORIAL SERIF HEADLINE */}
      <div className="mx-auto max-w-4xl px-4 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="font-editorial-serif text-[2.15rem] leading-[1.08] sm:text-6xl lg:text-[5rem] font-normal tracking-[-0.03em] text-ink"
        >
          One platform.
          <br />
          Every creative outcome.
        </motion.h1>
      </div>

      {/* 2. 3D CYLINDRICAL CURVED CAROUSEL RIBBON */}
      <div
        className="relative mx-auto mt-4 sm:mt-8 h-[240px] sm:h-[320px] lg:h-[350px] w-full max-w-[1440px] cursor-grab active:cursor-grabbing overflow-visible perspective-[1200px]"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          transform: `rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
          transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <div className="relative h-full w-full flex items-center justify-center preserve-3d scale-[0.56] xs:scale-[0.68] sm:scale-[0.88] lg:scale-100 origin-center">
          {RIBBON_CARDS.map((card, index) => {
            return (
              <CurvedRibbonItem
                key={card.id}
                card={card}
                index={index}
                totalCards={totalCards}
                smoothAngle={smoothAngle}
                activeCardId={activeCardId}
                setActiveCardId={setActiveCardId}
                isDragging={isDragging}
              />
            );
          })}
        </div>
      </div>

      {/* 3. EDITORIAL SUBTITLE & CAPTION */}
      <div className="relative z-10 mx-auto mt-4 sm:mt-7 max-w-2xl px-4 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="text-xs sm:text-[13.5px] leading-relaxed text-muted font-normal max-w-xs sm:max-w-xl mx-auto"
        >
          Be the creative director. Let design foundations be your team.
          <br className="hidden sm:inline" />
          Master visual hierarchy, color harmony, spatial grids, and professional
          Figma workflows until your digital interface lands exactly as envisioned.
        </motion.p>

        {/* 4. SLEEK FLOATING PROMPT CAPSULE */}
        <motion.form
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          onSubmit={handlePromptSubmit}
          className="mt-5 mx-auto max-w-[335px] sm:max-w-lg"
        >
          <div className="relative flex items-center rounded-full border border-[#2A2A2E] bg-[#171719] px-3.5 py-2 shadow-xs transition-colors duration-150 focus-within:border-brand-magenta">
            {/* Left Twin-node glyph */}
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-white" aria-hidden="true">
              <Sparkles size={13} />
            </div>

            {/* Input field */}
            <input
              type="text"
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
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

interface CurvedRibbonItemProps {
  card: RibbonCard;
  index: number;
  totalCards: number;
  smoothAngle: any;
  activeCardId: string | null;
  setActiveCardId: (id: string | null) => void;
  isDragging: boolean;
}

function CurvedRibbonItem({
  card,
  index,
  totalCards,
  smoothAngle,
  activeCardId,
  setActiveCardId,
  isDragging,
}: CurvedRibbonItemProps) {
  // Angular step per card (tightly packed curved arc)
  const stepAngle = 10.5;
  const initialTheta = (index - (totalCards - 1) / 2) * stepAngle;

  const currentAngle = useTransform(smoothAngle, (rot: number) => {
    let totalSpan = totalCards * stepAngle;
    let raw = initialTheta + (rot % totalSpan);
    while (raw > totalSpan / 2) raw -= totalSpan;
    while (raw < -totalSpan / 2) raw += totalSpan;
    return raw;
  });

  const cylinderRadius = 960; // Curved cylinder radius in pixels

  // Compute X along the curved arc
  const x = useTransform(currentAngle, (theta: number) => {
    const rad = (theta * Math.PI) / 180;
    return cylinderRadius * Math.sin(rad);
  });

  // Concave curve:
  // Center is pushed back (Z negative), outer cards curve forward toward the camera (Z positive)
  const z = useTransform(currentAngle, (theta: number) => {
    const rad = (theta * Math.PI) / 180;
    return -130 + cylinderRadius * (1 - Math.cos(rad)) * 0.95;
  });

  // rotateY: Facing inward toward the center of the cylinder
  const rotateY = useTransform(currentAngle, (theta: number) => {
    return -theta * 0.95;
  });

  // Opacity fade at outer limits
  const opacity = useTransform(currentAngle, (theta: number) => {
    const absTheta = Math.abs(theta);
    if (absTheta > 68) return 0;
    if (absTheta > 54) return 1 - (absTheta - 54) / 14;
    return 1;
  });

  // Z-index: Outer cards in front, center cards behind
  const zIndexVal = useTransform(currentAngle, (theta: number) => {
    return Math.round(50 + Math.abs(theta));
  });

  // Responsive dimensions matching the reference image rhythms
  const widthClass = card.aspect === 'wide'
    ? 'w-[250px] sm:w-[290px] lg:w-[320px]'
    : card.aspect === 'square'
    ? 'w-[155px] sm:w-[180px] lg:w-[200px]'
    : card.aspect === 'standard'
    ? 'w-[160px] sm:w-[190px] lg:w-[210px]'
    : 'w-[155px] sm:w-[185px] lg:w-[205px]';

  const heightClass = card.aspect === 'wide'
    ? 'h-[155px] sm:h-[180px] lg:h-[200px]'
    : card.aspect === 'square'
    ? 'h-[155px] sm:h-[180px] lg:h-[200px]'
    : card.aspect === 'standard'
    ? 'h-[200px] sm:h-[240px] lg:h-[265px]'
    : 'h-[235px] sm:h-[275px] lg:h-[305px]';

  const isHovered = activeCardId === card.id;

  return (
    <motion.div
      style={{
        position: 'absolute',
        x,
        z,
        rotateY,
        opacity,
        zIndex: isHovered ? 120 : zIndexVal,
        transformStyle: 'preserve-3d',
      }}
      onMouseEnter={() => !isDragging && setActiveCardId(card.id)}
      className="origin-center transition-opacity"
    >
      <Link
        to={card.route}
        className="group relative block no-underline focus:outline-none"
        aria-label={`${card.tag}: ${card.title} - ${card.subtitle}`}
        onClick={(e) => {
          if (isDragging) e.preventDefault();
        }}
      >
        <div
          className={`relative overflow-hidden rounded-2xl border border-black/10 bg-dark shadow-xs transition-colors duration-200 ${widthClass} ${heightClass} ${
            isHovered ? 'ring-2 ring-brand-magenta' : ''
          }`}
          style={{ backgroundColor: card.bgTone }}
        >
          {/* Custom Visual or Full-bleed high-res artwork */}
          {card.customVisual ? (
            card.customVisual()
          ) : card.imageSrc ? (
            <img
              src={card.imageSrc}
              alt={card.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : null}

          {/* Hover Spotlight Info Capsule */}
          <div
            className={`absolute inset-x-0 bottom-0 z-10 bg-black/80 p-2.5 text-white transition-opacity duration-200 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <span className="font-mono text-[9px] font-bold text-brand-magenta">
              {card.tag}
            </span>
            <p className="mt-0.5 font-display text-xs font-bold leading-tight line-clamp-1 text-white">
              {card.title}
            </p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
