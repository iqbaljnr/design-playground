import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import {
  SPATIAL_FRAMES,
  DRAG_SENSITIVITY,
  getCardCircularTransform,
  type RoomSyncState,
} from './spatialFrames';
import { VastRoomCanvas } from './VastRoomCanvas';
import { STORY_ACTS, getBlendedCardPose } from './storyScenes';

export function HeroSpatialRoom() {
  const roomRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const heroTopRef = useRef<HTMLDivElement>(null);
  const heroBottomRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>(
    new Array(SPATIAL_FRAMES.length).fill(null)
  );

  const [activeFrameId, setActiveFrameId] = useState<string | null>(null);
  const [activeActIdx, setActiveActIdx] = useState<number>(0);

  // High-performance animation refs (zero React re-renders during drag/scroll RAF)
  const positionRef = useRef(5);
  const targetPositionRef = useRef(5);
  const velocityRef = useRef(0);
  const isPointerDownRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartRef = useRef<{
    clientX: number;
    startPos: number;
    lastTime: number;
    lastX: number;
  } | null>(null);
  const dragDistanceRef = useRef(0);
  const hoveredIdRef = useRef<string | null>(null);
  const targetTiltRef = useRef({ x: 0, y: 0, panX: 0 });
  const currentTiltRef = useRef({ x: 0, y: 0, panX: 0 });
  const smoothScrollRef = useRef(0);
  const activeActRef = useRef(0);

  // Shared 3D state ref read by the WebGL Three.js VastRoomCanvas every frame
  const roomSyncRef = useRef<RoomSyncState>({
    position: 5,
    velocity: 0,
    hoveredIndex: null,
    tiltX: 0,
    tiltY: 0,
    panX: 0,
    scrollProgress: 0,
    cardWorldOffsets: SPATIAL_FRAMES.map((f) => ({ x: f.x, z: f.z, opacity: 1 })),
  });

  // Main 60-120fps Hardware-Accelerated RAF Physics + Directed Scroll Choreography Loop
  useEffect(() => {
    let animId: number;
    let lastTime = performance.now();
    const maxActIdx = STORY_ACTS.length - 1;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      // 1. Continuous Scroll Progress across the 540dvh runway
      const scrollEl = document.documentElement;
      const totalScrollable = Math.max(
        scrollEl.scrollHeight - window.innerHeight,
        window.innerHeight * 0.75
      );
      const rawScrollP = Math.max(0, Math.min(1, window.scrollY / totalScrollable));
      smoothScrollRef.current += (rawScrollP - smoothScrollRef.current) * 0.1;
      const s = smoothScrollRef.current;

      // Determine discrete active Story Act (0..5) with clean threshold
      const nextActIdx = Math.min(maxActIdx, Math.max(0, Math.round(s * maxActIdx)));
      if (nextActIdx !== activeActRef.current) {
        activeActRef.current = nextActIdx;
        setActiveActIdx(nextActIdx);
      }

      // 2. Smoothly fade Act 0 Hero Headline & Bottom CTAs out as user scrolls into Act 1+
      const heroVisibility = Math.max(0, Math.min(1, 1 - s * 7.5));
      if (heroTopRef.current) {
        heroTopRef.current.style.opacity = heroVisibility.toFixed(3);
        heroTopRef.current.style.transform = `translate3d(0, ${(-s * 140).toFixed(1)}px, 0)`;
      }
      if (heroBottomRef.current) {
        heroBottomRef.current.style.opacity = heroVisibility.toFixed(3);
        heroBottomRef.current.style.transform = `translate3d(0, ${(s * 110).toFixed(1)}px, 0)`;
        heroBottomRef.current.style.pointerEvents = heroVisibility > 0.25 ? 'auto' : 'none';
      }

      // 3. Mouse Tilt & Room Parallax smoothing
      currentTiltRef.current.x +=
        (targetTiltRef.current.x - currentTiltRef.current.x) * 0.08;
      currentTiltRef.current.y +=
        (targetTiltRef.current.y - currentTiltRef.current.y) * 0.08;
      currentTiltRef.current.panX +=
        (targetTiltRef.current.panX - currentTiltRef.current.panX) * 0.08;

      const dragBank = Math.max(-2.5, Math.min(2.5, velocityRef.current * 18));
      if (stageRef.current) {
        stageRef.current.style.transform = `rotateY(${(
          currentTiltRef.current.x + dragBank
        ).toFixed(2)}deg) rotateX(${currentTiltRef.current.y.toFixed(2)}deg)`;
      }

      // 4. Continuous Carousel Physics (for Act 0 amphitheater)
      if (!isPointerDownRef.current) {
        if (Math.abs(velocityRef.current) > 0.003) {
          positionRef.current += velocityRef.current;
          velocityRef.current *= Math.pow(0.88, dt * 60);
          targetPositionRef.current = positionRef.current;
        } else {
          velocityRef.current = 0;
          const diff = targetPositionRef.current - positionRef.current;
          if (Math.abs(diff) > 0.0005) {
            positionRef.current += diff * (1 - Math.pow(0.005, dt));
          } else {
            positionRef.current = targetPositionRef.current;
          }
        }
      }

      const currentP = positionRef.current;
      const N = SPATIAL_FRAMES.length;
      const isCompact = window.innerWidth < 1024;
      let hoveredIdx: number | null = null;

      // 5. Directed 3D Card Choreography across all 6 scenes
      for (let i = 0; i < N; i++) {
        const el = cardsRef.current[i];
        if (!el) continue;

        const frame = SPATIAL_FRAMES[i];
        const pose = getBlendedCardPose(i, N, s, currentP, isCompact);

        if (pose.opacity <= 0.015) {
          if (el.style.display !== 'none') {
            el.style.display = 'none';
          }
          roomSyncRef.current.cardWorldOffsets[i] = { x: pose.x, z: pose.z, opacity: 0 };
          continue;
        }

        if (el.style.display === 'none') {
          el.style.display = 'block';
        }

        const isHovered = hoveredIdRef.current === frame.id;
        if (isHovered) {
          hoveredIdx = i;
        }
        const liftZ = isHovered ? pose.z + 45 : pose.z;
        const finalScale = isHovered ? pose.scale * 1.06 : pose.scale;
        const zIndex = isHovered ? 220 : Math.round(60 + (pose.z + 320) / 4);

        el.style.transform = `translate3d(${pose.x.toFixed(1)}px, ${pose.y.toFixed(
          1
        )}px, ${liftZ.toFixed(1)}px) rotateX(${pose.rotX.toFixed(1)}deg) rotateY(${pose.rotY.toFixed(
          1
        )}deg) rotateZ(${pose.rotZ.toFixed(1)}deg) scale(${finalScale.toFixed(3)})`;
        el.style.opacity = pose.opacity.toFixed(3);
        el.style.zIndex = String(zIndex);

        roomSyncRef.current.cardWorldOffsets[i] = {
          x: pose.x,
          z: pose.z,
          opacity: pose.opacity,
        };
      }

      // 6. Push synced physics + scroll state to Three.js VastRoomCanvas
      roomSyncRef.current.position = currentP;
      roomSyncRef.current.velocity = velocityRef.current;
      roomSyncRef.current.hoveredIndex = hoveredIdx;
      roomSyncRef.current.tiltX = currentTiltRef.current.x;
      roomSyncRef.current.tiltY = currentTiltRef.current.y;
      roomSyncRef.current.panX = currentTiltRef.current.panX;
      roomSyncRef.current.scrollProgress = s;

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, []);

  // Mouse Parallax across the entire Hero Room background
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
      panX: Math.max(-1.2, Math.min(1.2, normX)) * 45,
    };
  };

  const handleMouseLeave = () => {
    targetTiltRef.current = { x: 0, y: 0, panX: 0 };
    hoveredIdRef.current = null;
    setActiveFrameId(null);
  };

  // Pointer Drag handling across the interactive room background
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const target = e.target as HTMLElement | null;
    if (target?.closest('[data-hero-interactive]')) return;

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

  // Horizontal Wheel Scroll support for carousel
  const handleWheel = useCallback((e: React.WheelEvent<HTMLDivElement>) => {
    const delta =
      Math.abs(e.deltaX) > Math.abs(e.deltaY)
        ? e.deltaX
        : e.shiftKey
        ? e.deltaY
        : 0;
    if (delta !== 0) {
      e.preventDefault();
      velocityRef.current = 0;
      const wheelStep = delta * 0.0035;
      targetPositionRef.current += wheelStep;
      positionRef.current += wheelStep;
    }
  }, []);

  const jumpToAct = (actIdx: number) => {
    const scrollEl = document.documentElement;
    const totalScrollable = Math.max(
      scrollEl.scrollHeight - window.innerHeight,
      window.innerHeight * 0.75
    );
    const targetY = (actIdx / (STORY_ACTS.length - 1)) * totalScrollable;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const currentAct = STORY_ACTS[activeActIdx] ?? STORY_ACTS[0];
  const isStoryAct = activeActIdx >= 1;

  return (
    <div
      ref={roomRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onWheel={handleWheel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="relative w-full h-dvh flex flex-col justify-center overflow-hidden select-none cursor-grab active:cursor-grabbing touch-pan-y"
    >
      {/* 1. VAST WEBGL 3D ARCHITECTURAL STUDIO ROOM BACKGROUND (THREE.JS) */}
      <VastRoomCanvas syncRef={roomSyncRef} />

      {/* 2. ACT 0 HERO HEADLINE (Fades smoothly on scroll into Acts 1–5) */}
      <div
        ref={heroTopRef}
        className="relative z-20 mx-auto max-w-4xl px-6 text-center pointer-events-none will-change-transform"
      >
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="font-poppins text-[1.75rem] xs:text-[2.15rem] sm:text-[2.75rem] lg:text-[3.15rem] font-bold leading-[1.09] tracking-[-0.032em] text-ink"
        >
          Design is not just what you see.
          <br />
          It’s how you think.
        </motion.h1>
      </div>

      {/* 3. INTERACTIVE 3D CARD STAGE (Morphs seamlessly across all 6 Acts) */}
      <div className="relative z-10 w-full overflow-visible">
        <div
          ref={containerRef}
          className="relative mx-auto mt-2 sm:mt-4 h-[230px] xs:h-[245px] sm:h-[265px] lg:h-[280px] w-full perspective-[1200px] select-none"
        >
          <div
            ref={stageRef}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative h-full w-full flex items-center justify-center scale-[0.60] xs:scale-[0.72] sm:scale-[0.88] lg:scale-100 origin-center transition-transform"
          >
            {SPATIAL_FRAMES.map((frame, index) => {
              const initCoords = getCardCircularTransform(index - 5);
              const initZIndex = Math.round(60 + (initCoords.z + 320) / 4);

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
                    transform: `translate3d(${initCoords.x}px, ${frame.y}px, ${initCoords.z}px) rotateY(${initCoords.rotY}deg) scale(1)`,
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

      {/* 4. ACT 0 BOTTOM SUBHEADLINE & ENTRY DOORS */}
      <div
        ref={heroBottomRef}
        className="relative z-20 mx-auto mt-8 sm:mt-11 lg:mt-12 max-w-2xl px-6 text-center will-change-transform"
      >
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-xs sm:text-[0.98rem] font-medium tracking-tight text-ink/80 leading-relaxed pointer-events-none"
        >
          A space to understand visual principles, explore ideas, and turn design thinking into digital experiences.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          data-hero-interactive
          className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 cursor-default"
        >
          <Link
            to="/playground"
            className="inline-flex items-center gap-2 rounded-full bg-dark px-6 py-2.5 sm:px-7 sm:py-2.5 font-display text-xs sm:text-sm font-semibold text-white transition-colors duration-150 hover:bg-brand-magenta group"
          >
            <span>Explore the Playground</span>
            <ArrowRight
              size={14}
              className="transition-transform duration-150 group-hover:translate-x-0.5"
            />
          </Link>
          <Link
            to="/hub"
            className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-elevated px-6 py-2.5 sm:px-7 sm:py-2.5 font-display text-xs sm:text-sm font-semibold text-ink transition-colors duration-150 hover:border-dark hover:bg-surface group"
          >
            <span>Start Learning</span>
            <ArrowRight
              size={14}
              className="transition-transform duration-150 group-hover:translate-x-0.5"
            />
          </Link>
        </motion.div>

        <button
          type="button"
          data-hero-interactive
          onClick={() => jumpToAct(1)}
          className="mt-6 inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold text-ink/45 hover:text-brand-magenta transition-colors cursor-pointer"
        >
          <span>Scroll to tour the studio</span>
          <ArrowDown size={11} className="animate-bounce" aria-hidden="true" />
        </button>
      </div>

      {/* 5. ACTS 1–5 EDITORIAL RESUME OVERLAY (Left Side, Clear Narrative Sequence) */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-1/2 z-30 -translate-y-1/2 px-4 sm:px-8 lg:px-14 transition-opacity duration-300 ${
          isStoryAct ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="mx-auto max-w-7xl">
          <AnimatePresence mode="wait">
            {isStoryAct && (
              <motion.div
                key={currentAct.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                data-hero-interactive
                className="pointer-events-auto max-w-lg rounded-3xl border border-white/75 ring-1 ring-black/[0.06] bg-white/70 p-6 sm:p-8 backdrop-blur-md backdrop-saturate-150 shadow-[0_16px_48px_rgba(10,10,10,0.07)] cursor-default"
              >
                <span className="font-mono text-[11px] font-bold text-brand-magenta block">
                  {currentAct.eyebrow}
                </span>

                <h2 className="mt-2 font-poppins text-2xl sm:text-3xl lg:text-[2.1rem] font-bold leading-[1.12] tracking-[-0.03em] text-ink">
                  {currentAct.title}
                </h2>

                <p className="mt-3 font-sans text-xs sm:text-sm leading-[1.68] text-muted-surface">
                  {currentAct.resume}
                </p>

                {currentAct.highlights.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {currentAct.highlights.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-black/[0.08] bg-white/80 px-2.5 py-1 font-mono text-[10px] font-semibold text-ink"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-6 flex flex-wrap items-center gap-2.5">
                  <Link
                    to={currentAct.ctaTo}
                    className="inline-flex items-center gap-2 rounded-full bg-dark px-5 py-2.5 font-display text-xs sm:text-sm font-semibold text-white no-underline hover:bg-brand-magenta transition-colors group"
                  >
                    <span>{currentAct.ctaLabel}</span>
                    <ArrowRight
                      size={13}
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </Link>
                  {currentAct.secondaryLabel && currentAct.secondaryTo && (
                    currentAct.secondaryTo === '/' ? (
                      <button
                        type="button"
                        onClick={() => jumpToAct(0)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-white/85 px-4 py-2.5 font-display text-xs font-semibold text-ink hover:border-dark transition-colors cursor-pointer"
                      >
                        <span>{currentAct.secondaryLabel}</span>
                      </button>
                    ) : (
                      <Link
                        to={currentAct.secondaryTo}
                        className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-white/85 px-4 py-2.5 font-display text-xs font-semibold text-ink no-underline hover:border-dark transition-colors"
                      >
                        <span>{currentAct.secondaryLabel}</span>
                      </Link>
                    )
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
