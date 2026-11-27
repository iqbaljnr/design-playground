import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import * as THREE from 'three';
import { ArrowDown, ArrowRight } from 'lucide-react';
import {
  SPATIAL_FRAMES,
  DRAG_SENSITIVITY,
  type RoomSyncState,
} from './spatialFrames';
import { VastRoomCanvas } from './VastRoomCanvas';
import {
  STORY_ACTS,
  CARD_REF_HEIGHT_PX,
  CARD_WORLD_HEIGHT_M,
  applyCameraState,
  getBlendedCardWorldPose,
  getInitialCardTransform,
  getInterpolatedCamera,
  projectWorldPoseToScreen,
  type StoryActCamera,
} from './storyScenes';

export function HeroSpatialRoom() {
  const roomRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const heroHeaderRef = useRef<HTMLDivElement>(null);
  const heroCueRef = useRef<HTMLDivElement>(null);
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
  const smoothCamRef = useRef<StoryActCamera>({ ...STORY_ACTS[0].camera });
  const projCamRef = useRef<THREE.PerspectiveCamera | null>(null);

  // Shared 3D state ref read by the WebGL Three.js VastRoomCanvas in 1:1 lockstep every frame
  const roomSyncRef = useRef<RoomSyncState>({
    position: 5,
    velocity: 0,
    hoveredIndex: null,
    scrollProgress: 0,
    camera: { ...STORY_ACTS[0].camera },
    cards: SPATIAL_FRAMES.map((f) => ({
      wx: 0,
      wy: 0,
      wz: 1.6,
      rotY: f.rotY,
      widthM: (f.width / CARD_REF_HEIGHT_PX) * CARD_WORLD_HEIGHT_M,
      heightM: (f.height / CARD_REF_HEIGHT_PX) * CARD_WORLD_HEIGHT_M,
      scale: 1,
      opacity: 1,
    })),
  });

  // Main 60-120fps Hardware-Accelerated RAF Physics + Lockstep Three.js World Projection Loop
  useEffect(() => {
    let animId: number;
    let lastTime = performance.now();
    const maxActIdx = STORY_ACTS.length - 1;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!projCamRef.current) {
      projCamRef.current = new THREE.PerspectiveCamera(48, 16 / 9, 0.1, 140);
    }
    const projCam = projCamRef.current;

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
      smoothScrollRef.current +=
        (rawScrollP - smoothScrollRef.current) * (prefersReducedMotion ? 1 : 0.1);
      const s = smoothScrollRef.current;

      // Determine discrete active Story Act (0..5)
      const nextActIdx = Math.min(maxActIdx, Math.max(0, Math.round(s * maxActIdx)));
      if (nextActIdx !== activeActRef.current) {
        activeActRef.current = nextActIdx;
        setActiveActIdx(nextActIdx);
      }

      // 2. Smoothly fade Act 0 Editorial Header & Bottom Scroll Cue out as user scrolls into Act 1+
      const heroVisibility = Math.max(0, Math.min(1, 1 - s * 7.5));
      if (heroHeaderRef.current) {
        heroHeaderRef.current.style.opacity = heroVisibility.toFixed(3);
        heroHeaderRef.current.style.transform = `translate3d(0, ${(-s * 110).toFixed(1)}px, 0)`;
        heroHeaderRef.current.style.pointerEvents = heroVisibility > 0.25 ? 'auto' : 'none';
      }
      if (heroCueRef.current) {
        heroCueRef.current.style.opacity = heroVisibility.toFixed(3);
        heroCueRef.current.style.transform = `translate3d(0, ${(s * 50).toFixed(1)}px, 0)`;
        heroCueRef.current.style.pointerEvents = heroVisibility > 0.25 ? 'auto' : 'none';
      }

      // 3. Mouse Tilt & Room Parallax smoothing
      currentTiltRef.current.x +=
        (targetTiltRef.current.x - currentTiltRef.current.x) * 0.08;
      currentTiltRef.current.y +=
        (targetTiltRef.current.y - currentTiltRef.current.y) * 0.08;
      currentTiltRef.current.panX +=
        (targetTiltRef.current.panX - currentTiltRef.current.panX) * 0.08;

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

      // 5. Unified 3D Camera Rig (Shared 1:1 with VastRoomCanvas + DOM projection)
      const roomRect = roomRef.current?.getBoundingClientRect();
      const vw = Math.max(roomRect?.width || window.innerWidth, 1);
      const vh = Math.max(roomRect?.height || window.innerHeight, 1);
      const aspect = vw / vh;
      const camTarget = getInterpolatedCamera(prefersReducedMotion ? 0 : s, aspect);

      const targetCamX = camTarget.camX + currentTiltRef.current.panX * 0.028;
      const targetCamY = camTarget.camY - currentTiltRef.current.y * 0.11;
      const targetCamZ = camTarget.camZ;
      const targetLookX = camTarget.lookX - currentTiltRef.current.panX * 0.016;
      const targetLookY = camTarget.lookY + currentTiltRef.current.y * 0.09;
      const targetLookZ = camTarget.lookZ;
      const targetRoll =
        camTarget.roll + Math.max(-0.03, Math.min(0.03, -velocityRef.current * 0.14));
      const targetFov = camTarget.fov;

      const camSmooth = prefersReducedMotion ? 1 : 0.085;
      const sc = smoothCamRef.current;
      sc.camX += (targetCamX - sc.camX) * camSmooth;
      sc.camY += (targetCamY - sc.camY) * camSmooth;
      sc.camZ += (targetCamZ - sc.camZ) * camSmooth;
      sc.lookX += (targetLookX - sc.lookX) * camSmooth;
      sc.lookY += (targetLookY - sc.lookY) * camSmooth;
      sc.lookZ += (targetLookZ - sc.lookZ) * camSmooth;
      sc.roll += (targetRoll - sc.roll) * 0.1;
      sc.fov += (targetFov - sc.fov) * camSmooth;

      applyCameraState(projCam, sc, vw, vh);

      const currentP = positionRef.current;
      const N = SPATIAL_FRAMES.length;
      const isCompact = vw < 1024;
      let hoveredIdx: number | null = null;

      // Keep CSS local foreshortening perspective synchronized with the WebGL focal length
      if (containerRef.current) {
        const focalPx = vh / (2 * Math.tan(THREE.MathUtils.degToRad(sc.fov) / 2));
        containerRef.current.style.perspective = `${focalPx.toFixed(1)}px`;
      }

      // 6. Project every card's 3D World Pose through the active Three.js Camera
      for (let i = 0; i < N; i++) {
        const el = cardsRef.current[i];
        if (!el) continue;

        const frame = SPATIAL_FRAMES[i];
        const pose = getBlendedCardWorldPose(i, N, s, currentP, isCompact, aspect);

        const isHovered = hoveredIdRef.current === frame.id;
        if (isHovered) {
          hoveredIdx = i;
        }

        // Subtle physical hover lift toward camera & upward in studio room
        const effectivePose = isHovered
          ? {
              ...pose,
              wy: pose.wy + 0.08,
              wz: pose.wz + 0.24,
              scale: pose.scale * 1.04,
            }
          : pose;

        const widthM = (frame.width / CARD_REF_HEIGHT_PX) * CARD_WORLD_HEIGHT_M;
        const heightM = (frame.height / CARD_REF_HEIGHT_PX) * CARD_WORLD_HEIGHT_M;

        roomSyncRef.current.cards[i] = {
          wx: effectivePose.wx,
          wy: effectivePose.wy,
          wz: effectivePose.wz,
          rotY: effectivePose.rotY,
          widthM,
          heightM,
          scale: effectivePose.scale,
          opacity: effectivePose.opacity,
        };

        if (effectivePose.opacity <= 0.015) {
          if (el.style.display !== 'none') {
            el.style.display = 'none';
          }
          continue;
        }

        if (el.style.display === 'none') {
          el.style.display = 'block';
        }

        const proj = projectWorldPoseToScreen(projCam, effectivePose, frame.height, vw, vh);
        const zIndex = isHovered ? 240 : Math.max(10, Math.round(220 - proj.depth * 14));

        el.style.transform = `translate3d(${proj.pxX.toFixed(1)}px, ${proj.pxY.toFixed(
          1
        )}px, 0px) scale(${proj.projScale.toFixed(4)}) rotateX(${proj.localRotX.toFixed(
          2
        )}deg) rotateY(${proj.localRotY.toFixed(2)}deg) rotateZ(${proj.localRotZ.toFixed(2)}deg)`;
        el.style.opacity = effectivePose.opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
      }

      // 7. Push synced camera & state to Three.js VastRoomCanvas
      roomSyncRef.current.position = currentP;
      roomSyncRef.current.velocity = velocityRef.current;
      roomSyncRef.current.hoveredIndex = hoveredIdx;
      roomSyncRef.current.scrollProgress = s;
      roomSyncRef.current.camera = { ...sc };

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
      className="relative w-full h-dvh flex flex-col justify-between overflow-hidden select-none cursor-grab active:cursor-grabbing touch-pan-y"
    >
      {/* 1. VAST WEBGL 3D ARCHITECTURAL STUDIO ROOM BACKGROUND (THREE.JS) */}
      <VastRoomCanvas syncRef={roomSyncRef} />

      {/* 2. ACT 0 EDITORIAL GRID HEADER (Swiss 12-Col Layout: Headline Left, Subhead + Body + CTA Right) */}
      <div
        ref={heroHeaderRef}
        className="relative z-20 mx-auto w-full max-w-[1200px] px-6 sm:px-10 lg:px-12 pt-20 sm:pt-24 lg:pt-[96px] xl:pt-[108px] pointer-events-none will-change-transform"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-4 sm:gap-y-5 lg:gap-x-12 items-start">
          {/* Primary Anchor (Left Col 1–7): Dominant Display Headline */}
          <div className="lg:col-span-7">
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="font-poppins text-[2.05rem] xs:text-[2.35rem] sm:text-[3rem] lg:text-[3.35rem] xl:text-[3.65rem] font-bold leading-[1.04] tracking-[-0.036em] text-ink"
            >
              Learn visual craft
              <br />
              by shaping it.
            </motion.h1>
          </div>

          {/* Secondary Stack (Right Col 8–12): Consistent Left Edge · High-Contrast Subhead -> Body -> Single Primary CTA */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 lg:pt-1"
          >
            <h2 className="font-display text-[16px] sm:text-[18.5px] font-semibold leading-[1.32] tracking-[-0.018em] text-ink">
              Visual principles, live labs, and real UI craft.
            </h2>

            <p className="mt-2.5 font-sans text-[14.5px] sm:text-[15.5px] font-medium leading-[1.6] text-ink/85 max-w-[39ch]">
              Inspect curated references, test grids and color contrast live, then build complete interfaces in Figma.
            </p>

            <div
              data-hero-interactive
              className="pointer-events-auto mt-5 sm:mt-6 inline-flex flex-wrap items-center gap-x-6 gap-y-3 cursor-default"
            >
              <Link
                to="/playground"
                className="btn-press inline-flex items-center gap-2 rounded-full bg-dark px-6 py-2.5 sm:py-3 font-display text-[13px] sm:text-sm font-semibold text-white no-underline hover:bg-brand-magenta group"
              >
                <span>Enter Playground</span>
                <ArrowRight
                  size={14}
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Link>
              <Link
                to="/hub"
                className="inline-flex items-center gap-1.5 font-display text-[13px] sm:text-sm font-semibold text-ink/75 no-underline underline-offset-4 hover:text-brand-magenta hover:underline transition-colors group"
              >
                <span>Start Learning</span>
                <ArrowRight
                  size={14}
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* 3. INTERACTIVE 3D CARD STAGE (1:1 Three.js World-Projected Viewport Layer) */}
      <div
        ref={containerRef}
        className="pointer-events-none absolute inset-0 z-10 overflow-visible select-none"
        style={{ perspective: '960px' }}
      >
        <div
          ref={stageRef}
          style={{ transformStyle: 'preserve-3d' }}
          className="relative h-full w-full pointer-events-none"
        >
          {SPATIAL_FRAMES.map((frame, index) => {
            const initLayout = getInitialCardTransform(
              index,
              SPATIAL_FRAMES.length,
              frame.height
            );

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
                transform: initLayout.transform,
                zIndex: initLayout.zIndex,
                opacity: initLayout.opacity,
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
              className="pointer-events-auto origin-center"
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
                  className={`relative h-full w-full overflow-hidden rounded-2xl border transition-[box-shadow,border-color] duration-200 ${
                    activeFrameId === frame.id
                      ? 'border-brand-magenta/60 ring-2 ring-brand-magenta/80 shadow-[0_26px_52px_-12px_rgba(104,74,255,0.22),0_10px_24px_-6px_rgba(10,10,10,0.14)]'
                      : 'border-black/[0.08] shadow-[0_18px_38px_-12px_rgba(10,10,10,0.16),0_6px_14px_-4px_rgba(10,10,10,0.08)]'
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

                  {/* Subtle overhead skylight rim catch along top edge */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/30"
                  />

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

      {/* 4. WHISPER-QUIET BOTTOM SCROLL CUE */}
      <div
        ref={heroCueRef}
        className="pointer-events-none absolute inset-x-0 bottom-5 sm:bottom-6 z-20 flex justify-center will-change-transform"
      >
        <button
          type="button"
          data-hero-interactive
          onClick={() => jumpToAct(1)}
          className="pointer-events-auto inline-flex items-center gap-1.5 font-sans text-[12px] font-medium text-ink/45 hover:text-brand-magenta transition-colors cursor-pointer"
        >
          <span>Scroll to tour the studio</span>
          <ArrowDown size={12} aria-hidden="true" />
        </button>
      </div>

      {/* 5. ACTS 1–5 EDITORIAL RESUME OVERLAY (Left Side on Desktop, Bottom Sheet on Mobile so Showcase Cards Stay Unobstructed) */}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-5 lg:bottom-auto lg:top-1/2 z-30 lg:-translate-y-1/2 px-4 sm:px-8 lg:px-14 transition-opacity duration-300 ${
          isStoryAct ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="mx-auto max-w-[1200px]">
          <AnimatePresence mode="wait">
            {isStoryAct && (
              <motion.div
                key={currentAct.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                data-hero-interactive
                className="pointer-events-auto mx-auto lg:mx-0 max-w-md lg:max-w-[440px] xl:max-w-[490px] rounded-3xl border border-border-subtle bg-elevated p-5 sm:p-7 xl:p-8 shadow-[0_20px_56px_rgba(10,10,10,0.06)] cursor-default"
              >
                <span className="font-mono text-[11px] font-bold tracking-[0.04em] text-brand-magenta block">
                  {currentAct.eyebrow}
                </span>

                <h2 className="mt-2.5 font-poppins text-2xl sm:text-[1.95rem] font-bold leading-[1.1] tracking-[-0.03em] text-ink">
                  {currentAct.title}
                </h2>

                <p className="mt-3.5 font-sans text-[14px] sm:text-[15px] leading-[1.64] text-muted-surface max-w-[44ch]">
                  {currentAct.resume}
                </p>

                {currentAct.highlights.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {currentAct.highlights.map((item) => (
                      <span
                        key={item}
                        className="rounded-md bg-surface px-2.5 py-1 font-sans text-[11.5px] font-medium text-ink/75"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Link
                    to={currentAct.ctaTo}
                    className="btn-press inline-flex items-center gap-2 rounded-full bg-dark px-5 py-2.5 font-display text-xs sm:text-sm font-semibold text-white no-underline hover:bg-brand-magenta transition-colors group"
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
                        className="inline-flex items-center gap-1.5 font-display text-xs sm:text-sm font-semibold text-ink/75 hover:text-brand-magenta hover:underline underline-offset-4 transition-colors cursor-pointer"
                      >
                        <span>{currentAct.secondaryLabel}</span>
                      </button>
                    ) : (
                      <Link
                        to={currentAct.secondaryTo}
                        className="inline-flex items-center gap-1.5 font-display text-xs sm:text-sm font-semibold text-ink/75 no-underline hover:text-brand-magenta hover:underline underline-offset-4 transition-colors"
                      >
                        <span>{currentAct.secondaryLabel}</span>
                        <ArrowRight size={13} />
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
