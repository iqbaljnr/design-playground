import * as THREE from 'three';
import { safeMod } from './spatialFrames';

export interface StoryActCamera {
  camX: number;
  camY: number;
  camZ: number;
  lookX: number;
  lookY: number;
  lookZ: number;
  roll: number;
  fov: number;
}

export interface StoryActContent {
  id: string;
  index: number;
  eyebrow: string;
  shortLabel: string;
  title: string;
  resume: string;
  highlights: string[];
  ctaLabel: string;
  ctaTo: string;
  secondaryLabel?: string;
  secondaryTo?: string;
  camera: StoryActCamera;
}

/**
 * True Three.js 3D world-space pose in meters & degrees.
 * Shared 1:1 between the DOM 3D cards and Three.js VastRoomCanvas shadows.
 */
export interface CardWorldPose {
  wx: number;
  wy: number;
  wz: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  scale: number;
  opacity: number;
}

// Reference card physical height (in Three.js meters) for a 250px card at ~8.6m depth
export const CARD_REF_HEIGHT_PX = 250;
export const CARD_WORLD_HEIGHT_M = 2.15;
export const STUDIO_FLOOR_Y = -1.75;

// Act 0 Curved Amphitheater Arc in True 3D World Space (meters)
export const AMPHI_RADIUS_M = 6.2;
export const AMPHI_APEX_Z_M = 1.6;
export const AMPHI_CENTER_Z_M = AMPHI_APEX_Z_M + AMPHI_RADIUS_M; // 7.8m
export const AMPHI_STEP_DEG = 10.6;
export const AMPHI_STEP_RAD = (AMPHI_STEP_DEG * Math.PI) / 180;
export const AMPHI_BASE_Y_M = -0.22; // Bottom rests ~0.45m cleanly above STUDIO_FLOOR_Y (-1.75)

export const STORY_ACTS: StoryActContent[] = [
  {
    id: 'act-hero',
    index: 0,
    eyebrow: 'DISCOVER HOME',
    shortLabel: 'Studio',
    title: 'Learn visual craft by shaping it.',
    resume:
      'Visual principles, live labs, and real UI craft. Inspect curated references, test grids and color contrast live, then build complete interfaces in Figma.',
    highlights: [],
    ctaLabel: 'Enter Playground',
    ctaTo: '/playground',
    secondaryLabel: 'Start Learning',
    secondaryTo: '/hub',
    camera: {
      camX: 0,
      camY: 1.38,
      camZ: 10.2,
      lookX: 0,
      lookY: 0.45,
      lookZ: -6.0,
      roll: 0,
      fov: 48,
    },
  },
  {
    id: 'act-explore',
    index: 1,
    eyebrow: '01 / 05 · EXPLORE',
    shortLabel: 'Explore',
    title: 'Curiosity starts with seeing why great work works.',
    resume:
      'Not just a gallery of images. Inside Explore, click any poster, typography specimen, color palette, or UI layout to trigger Grid, Hierarchy, and Color X-Rays—and jump straight into testing the rule.',
    highlights: ['16 Curated Studies', 'Grid & Hierarchy X-Ray', 'Color Map Proportions'],
    ctaLabel: 'Open Explore Archive',
    ctaTo: '/explore',
    secondaryLabel: 'Try Playground',
    secondaryTo: '/playground',
    camera: {
      camX: 1.8,
      camY: 1.48,
      camZ: 11.4,
      lookX: 0.5,
      lookY: 0.35,
      lookZ: -5.5,
      roll: -0.014,
      fov: 50,
    },
  },
  {
    id: 'act-learn',
    index: 2,
    eyebrow: '02 / 05 · LEARN',
    shortLabel: 'Learn',
    title: 'A progressive Learning Path, not a static syllabus.',
    resume:
      'Seven connected milestones guide beginners through two clear domains: first master Visual Foundations (M01–M05), then transition into Interface Engineering inside Figma (M06–M07).',
    highlights: ['Visual Foundations (M01–M05)', 'Interface Engineering (M06–M07)', 'Connected Checks'],
    ctaLabel: 'Enter Learning Path',
    ctaTo: '/hub',
    secondaryLabel: 'Start Module 01',
    secondaryTo: '/learn/chapter-01',
    camera: {
      camX: 3.1,
      camY: 1.82,
      camZ: 12.6,
      lookX: 0.65,
      lookY: 0.42,
      lookZ: -5.0,
      roll: -0.02,
      fov: 51,
    },
  },
  {
    id: 'act-principles',
    index: 3,
    eyebrow: '03 / 05 · PRINCIPLES LIBRARY',
    shortLabel: 'Principles',
    title: 'System rules connected directly to lessons & labs.',
    resume:
      'The Principles Library distills Color Theory (60-30-10 & WCAG 4.5:1), Modular Typography Scales, and 8pt Spatial Grids into clear rules—each directly linked back to its Learn module and Playground lab.',
    highlights: ['60-30-10 & WCAG Math', 'Modular Type Scales', '12-Col & 8pt Cadence'],
    ctaLabel: 'Open Principles Library',
    ctaTo: '/principles',
    secondaryLabel: 'Test Rules Live',
    secondaryTo: '/playground',
    camera: {
      camX: 1.25,
      camY: 1.52,
      camZ: 12.2,
      lookX: 0.35,
      lookY: 0.4,
      lookZ: -5.5,
      roll: 0.008,
      fov: 50,
    },
  },
  {
    id: 'act-playground',
    index: 4,
    eyebrow: '04 / 05 · PLAYGROUND',
    shortLabel: 'Playground',
    title: 'Touch design decisions live without opening Figma.',
    resume:
      'Experiment with four tactile labs: slide headline scale and tracking, verify live WCAG color pairs, toggle dense vs. airy grid spacing, and drag objects directly on canvas to feel visual balance.',
    highlights: ['Type Playground', 'Color 60-30-10 Lab', 'Grid Dense/Airy', 'Draggable Composition'],
    ctaLabel: 'Launch Playground',
    ctaTo: '/playground',
    secondaryLabel: 'Explore References',
    secondaryTo: '/explore',
    camera: {
      camX: 3.55,
      camY: 1.98,
      camZ: 13.4,
      lookX: 0.45,
      lookY: 0.38,
      lookZ: -5.0,
      roll: -0.022,
      fov: 53,
    },
  },
  {
    id: 'act-workshop',
    index: 5,
    eyebrow: '05 / 05 · WORKSHOP',
    shortLabel: 'Workshop',
    title: 'Construct real deliverables from a blank canvas.',
    resume:
      'Move from understanding into production. Master Frames, Constraints, Auto Layout, Components, and Design Systems—then build Guided Projects complete with starter SVG wireframes, briefs, and checkpoints.',
    highlights: ['Frames & Auto Layout', 'Components & Variants', 'Guided Projects + SVGs'],
    ctaLabel: 'Enter Workshop Studio',
    ctaTo: '/workshop',
    secondaryLabel: 'Back to Top',
    secondaryTo: '/',
    camera: {
      camX: 2.25,
      camY: 2.1,
      camZ: 13.8,
      lookX: 0.35,
      lookY: 0.46,
      lookZ: -5.5,
      roll: -0.012,
      fov: 53,
    },
  },
];

interface FrustumSlot {
  /** Normalized horizontal screen offset (-1..+1 relative to screen center; right wing ~ +0.28..+0.68) */
  uX: number;
  /** Normalized vertical screen offset (-1..+1 relative to screen center; safe band ~ -0.26..+0.30) */
  uY: number;
  /** Camera-space depth in meters along forward axis */
  depth: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  scale: number;
}

/**
 * Curated 3-4 cards per section Act (matching section topic cleanly),
 * placed dynamically in staggered front-of-screen frustum slots so they ALWAYS fit inside any viewport.
 *
 * Card Indices Reference:
 *  0: 01 Art Direction (Floral)        1: 01 Form & Sculpture (Chair)     2: 01 Purpose & Utility (Chair)
 *  3: 03 Fluid Sculpture (Chrome)      4: 03 Color Harmonies (Pastel)     5: Ecosystem (Multi-Screen Filmstrip)
 *  6: 03 Contrast Ratio (60-30-10)     7: 04 Modular Scale (Typography)   8: 05 Spatial Grid (8pt Rhythm)
 *  9: 06 Modern Lifestyle (AURA UI)   10: 07 Studio & Form (Automotive UI)
 */
const ACT_CURATED_SHOWCASES: Record<number, Record<number, FrustumSlot>> = {
  // ACT 1 — EXPLORE: 4 visual studies spanning Art Direction, Form, Utility & Typography Hierarchy
  1: {
    0: { uX: 0.28, uY: 0.25, depth: 8.6, rotX: 4, rotY: -10, rotZ: -5, scale: 0.94 },
    1: { uX: 0.62, uY: 0.29, depth: 9.9, rotX: -3, rotY: -20, rotZ: 4, scale: 0.88 },
    7: { uX: 0.42, uY: -0.18, depth: 8.1, rotX: 2, rotY: -14, rotZ: -2, scale: 1.0 },
    2: { uX: 0.67, uY: -0.12, depth: 9.3, rotX: 5, rotY: -22, rotZ: 6, scale: 0.88 },
  },
  // ACT 2 — LEARN: 4 progressive path cards (Form -> Color -> Typography -> Interface UI)
  2: {
    1: { uX: 0.28, uY: -0.20, depth: 9.6, rotX: 4, rotY: -10, rotZ: -4, scale: 0.86 },
    4: { uX: 0.44, uY: 0.16, depth: 9.0, rotX: 2, rotY: -15, rotZ: 3, scale: 0.92 },
    7: { uX: 0.56, uY: -0.06, depth: 8.5, rotX: -2, rotY: -17, rotZ: -3, scale: 0.95 },
    9: { uX: 0.67, uY: 0.26, depth: 8.1, rotX: 3, rotY: -22, rotZ: 5, scale: 0.98 },
  },
  // ACT 3 — PRINCIPLES LIBRARY: Exact 3 core system cards (60-30-10 Contrast, Type Scale, 8pt Grid)
  3: {
    6: { uX: 0.30, uY: 0.12, depth: 8.4, rotX: 2, rotY: -9, rotZ: -4, scale: 0.96 },
    7: { uX: 0.49, uY: -0.16, depth: 8.9, rotX: -3, rotY: -15, rotZ: 3, scale: 0.98 },
    8: { uX: 0.66, uY: 0.22, depth: 9.4, rotX: 4, rotY: -20, rotZ: -2, scale: 0.92 },
  },
  // ACT 4 — PLAYGROUND: 4 tactile experiment cards (Surface, Hue Waves, WCAG Contrast, 8pt Grid)
  4: {
    4: { uX: 0.31, uY: 0.24, depth: 8.8, rotX: -5, rotY: -11, rotZ: -6, scale: 0.92 },
    6: { uX: 0.47, uY: -0.20, depth: 8.2, rotX: 5, rotY: -16, rotZ: 4, scale: 0.98 },
    3: { uX: 0.66, uY: 0.22, depth: 10.0, rotX: 4, rotY: -23, rotZ: 6, scale: 0.88 },
    8: { uX: 0.65, uY: -0.10, depth: 8.9, rotX: -4, rotY: -19, rotZ: -5, scale: 0.94 },
  },
  // ACT 5 — WORKSHOP: 4 product-build cards (Screen Filmstrip, 8pt Spec, AURA UI, Industrial Studio UI)
  5: {
    9: { uX: 0.29, uY: 0.26, depth: 9.6, rotX: 4, rotY: -8, rotZ: -5, scale: 0.86 },
    5: { uX: 0.46, uY: 0.02, depth: 8.3, rotX: 2, rotY: -14, rotZ: -2, scale: 1.04 },
    8: { uX: 0.66, uY: -0.20, depth: 9.1, rotX: -3, rotY: -21, rotZ: 4, scale: 0.89 },
    10: { uX: 0.66, uY: 0.25, depth: 8.7, rotX: 3, rotY: -19, rotZ: 3, scale: 0.92 },
  },
};

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

/**
 * Interpolates the 3D Three.js camera smoothly across the 6 directed scenes.
 */
export function getInterpolatedCamera(
  scrollProgress: number,
  viewportAspect = 1.6
): StoryActCamera {
  const maxIdx = STORY_ACTS.length - 1;
  const scaled = Math.max(0, Math.min(maxIdx, scrollProgress * maxIdx));
  const i0 = Math.floor(scaled);
  const i1 = Math.min(maxIdx, i0 + 1);
  const t = smoothstep(scaled - i0);

  const c0 = STORY_ACTS[i0].camera;
  const c1 = STORY_ACTS[i1].camera;

  const isPortrait = viewportAspect < 0.9;
  const mobileBackZ = isPortrait ? 2.4 : viewportAspect < 1.25 ? 1.1 : 0;
  const mobileFovBoost = isPortrait ? 8 : viewportAspect < 1.25 ? 3 : 0;

  return {
    camX: lerp(c0.camX, c1.camX, t),
    camY: lerp(c0.camY, c1.camY, t),
    camZ: lerp(c0.camZ, c1.camZ, t) + mobileBackZ,
    lookX: lerp(c0.lookX, c1.lookX, t),
    lookY: lerp(c0.lookY, c1.lookY, t),
    lookZ: lerp(c0.lookZ, c1.lookZ, t),
    roll: lerp(c0.roll, c1.roll, t),
    fov: lerp(c0.fov, c1.fov, t) + mobileFovBoost,
  };
}

function getArcWorldCoords(k: number): { wx: number; wz: number; rotY: number } {
  const thetaRad = k * AMPHI_STEP_RAD;
  return {
    wx: AMPHI_RADIUS_M * Math.sin(thetaRad),
    wz: AMPHI_CENTER_Z_M - AMPHI_RADIUS_M * Math.cos(thetaRad),
    rotY: -k * AMPHI_STEP_DEG,
  };
}

const _frustCamPos = new THREE.Vector3();
const _frustLookAt = new THREE.Vector3();
const _frustForward = new THREE.Vector3();
const _frustRight = new THREE.Vector3();
const _frustUp = new THREE.Vector3();
const _worldUp = new THREE.Vector3(0, 1, 0);

/**
 * Projects a safe camera-frustum normalized showcase slot into true 3D Three.js world coordinates.
 * Guarantees curated cards NEVER overflow or clip outside viewport bounds on any screen width.
 */
function frustumSlotToWorld(
  slot: FrustumSlot,
  actIdx: number,
  viewportAspect: number,
  isCompactViewport: boolean
): CardWorldPose {
  const cam = getInterpolatedCamera(actIdx / (STORY_ACTS.length - 1), viewportAspect);
  _frustCamPos.set(cam.camX, cam.camY, cam.camZ);
  _frustLookAt.set(cam.lookX, cam.lookY, cam.lookZ);

  _frustForward.subVectors(_frustLookAt, _frustCamPos).normalize();
  _frustRight.crossVectors(_frustForward, _worldUp).normalize();
  _frustUp.crossVectors(_frustRight, _frustForward).normalize();

  const halfH = slot.depth * Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2);
  const halfW = halfH * viewportAspect;

  // On mobile/tablet (< 1024px), description card sits cleanly at the bottom,
  // so scatter the 3-4 showcase cards across the upper open viewport (uX centered, uY positive)
  let targetUX = slot.uX;
  let targetUY = slot.uY;
  let scaleAdj = slot.scale;
  if (isCompactViewport) {
    // Remap [0.28..0.68] -> [-0.46..+0.46] safely within phone width
    const normRight = (slot.uX - 0.28) / 0.4;
    targetUX = -0.44 + Math.max(0, Math.min(1, normRight)) * 0.88;
    // Remap vertical band cleanly into top open showcase zone above bottom resume sheet
    targetUY = 0.22 + ((slot.uY + 0.22) / 0.55) * 0.28;
    scaleAdj = slot.scale * 0.82;
  }

  const worldX =
    _frustCamPos.x +
    _frustForward.x * slot.depth +
    _frustRight.x * (targetUX * halfW) +
    _frustUp.x * (targetUY * halfH);
  const worldY = Math.max(
    STUDIO_FLOOR_Y + 1.25,
    _frustCamPos.y +
      _frustForward.y * slot.depth +
      _frustRight.y * (targetUX * halfW) +
      _frustUp.y * (targetUY * halfH)
  );
  const worldZ =
    _frustCamPos.z +
    _frustForward.z * slot.depth +
    _frustRight.z * (targetUX * halfW) +
    _frustUp.z * (targetUY * halfH);

  return {
    wx: worldX,
    wy: worldY,
    wz: worldZ,
    rotX: slot.rotX,
    rotY: slot.rotY,
    rotZ: slot.rotZ,
    scale: scaleAdj,
    opacity: 1,
  };
}

/**
 * Computes a card's exact Three.js World-Space pose for Act 0..5.
 * In Acts 1..5, only the 3-4 section-matched cards appear in safe staggered right-wing slots;
 * all other cards cleanly fade to opacity 0 without crossing the screen.
 */
function getWorldPoseForAct(
  cardIdx: number,
  totalCards: number,
  actIdx: number,
  amphitheaterPos: number,
  isCompactViewport: boolean,
  viewportAspect: number
): CardWorldPose {
  const k = safeMod(cardIdx - amphitheaterPos + totalCards / 2, totalCards) - totalCards / 2;
  const absK = Math.abs(k);

  // ACT 0: Full 11-Card Curved Cylindrical Gallery Amphitheater
  if (actIdx === 0) {
    const { wx, wz, rotY } = getArcWorldCoords(k);
    let opacity = 1;
    if (absK > 4.6) {
      opacity = Math.max(0, Math.min(1, (5.35 - absK) / 0.75));
    }
    return {
      wx,
      wy: AMPHI_BASE_Y_M,
      wz,
      rotX: 0,
      rotY,
      rotZ: 0,
      scale: 1,
      opacity: absK > 5.35 ? 0 : opacity,
    };
  }

  // ACTS 1-5: Strictly render ONLY the 3-4 section-relevant showcase cards
  const showcaseMap = ACT_CURATED_SHOWCASES[actIdx];
  const slot = showcaseMap?.[cardIdx];
  if (slot) {
    return frustumSlotToWorld(slot, actIdx, viewportAspect, isCompactViewport);
  }

  // Inactive cards rest gently recessed on the right bay at opacity 0
  // so fade-in/out never crosses over the left description panel
  const hiddenSlot: FrustumSlot = {
    uX: 0.48,
    uY: 0.02,
    depth: 11.4,
    rotX: 0,
    rotY: -15,
    rotZ: 0,
    scale: 0.72,
  };
  const hiddenPose = frustumSlotToWorld(hiddenSlot, actIdx, viewportAspect, isCompactViewport);
  return {
    ...hiddenPose,
    opacity: 0,
  };
}

/**
 * Smoothly blends a card's Three.js world-space pose between active and next Act.
 */
export function getBlendedCardWorldPose(
  cardIdx: number,
  totalCards: number,
  scrollProgress: number,
  amphitheaterPos: number,
  isCompactViewport: boolean,
  viewportAspect = 1.6
): CardWorldPose {
  const maxIdx = STORY_ACTS.length - 1;
  const scaled = Math.max(0, Math.min(maxIdx, scrollProgress * maxIdx));
  const i0 = Math.floor(scaled);
  const i1 = Math.min(maxIdx, i0 + 1);
  const t = smoothstep(scaled - i0);

  const p0 = getWorldPoseForAct(
    cardIdx,
    totalCards,
    i0,
    amphitheaterPos,
    isCompactViewport,
    viewportAspect
  );
  const p1 = getWorldPoseForAct(
    cardIdx,
    totalCards,
    i1,
    amphitheaterPos,
    isCompactViewport,
    viewportAspect
  );

  // If a card fades out from Act 0 (or between Acts), bias opacity fade so it exits cleanly before mid-transition
  let blendedOpacity = lerp(p0.opacity, p1.opacity, t);
  if (p0.opacity > 0.5 && p1.opacity === 0) {
    blendedOpacity = p0.opacity * Math.max(0, 1 - t * 1.45);
  } else if (p0.opacity === 0 && p1.opacity > 0.5) {
    blendedOpacity = p1.opacity * Math.max(0, (t - 0.2) / 0.8);
  }

  return {
    wx: lerp(p0.wx, p1.wx, t),
    wy: lerp(p0.wy, p1.wy, t),
    wz: lerp(p0.wz, p1.wz, t),
    rotX: lerp(p0.rotX, p1.rotX, t),
    rotY: lerp(p0.rotY, p1.rotY, t),
    rotZ: lerp(p0.rotZ, p1.rotZ, t),
    scale: lerp(p0.scale, p1.scale, t),
    opacity: Math.max(0, Math.min(1, blendedOpacity)),
  };
}

// Reusable temp vectors for allocation-free 60-120fps Three.js -> DOM projection
const _tmpWorld = new THREE.Vector3();
const _tmpCamForward = new THREE.Vector3();

/**
 * Configures a Three.js PerspectiveCamera to match the synced camera rig.
 */
export function applyCameraState(
  cam: THREE.PerspectiveCamera,
  state: StoryActCamera,
  viewportW: number,
  viewportH: number
) {
  const safeH = Math.max(viewportH, 1);
  const aspect = Math.max(viewportW, 1) / safeH;
  if (Math.abs(cam.aspect - aspect) > 0.001 || Math.abs(cam.fov - state.fov) > 0.01) {
    cam.aspect = aspect;
    cam.fov = state.fov;
    cam.updateProjectionMatrix();
  }
  cam.position.set(state.camX, state.camY, state.camZ);
  cam.lookAt(state.lookX, state.lookY, state.lookZ);
  cam.rotation.z += state.roll;
  cam.updateMatrixWorld();
}

/**
 * Projects a Three.js World-Space card pose onto exact screen pixel offsets (relative to viewport center)
 * plus local 3D orientation and exact depth-attenuated scale.
 */
export function projectWorldPoseToScreen(
  cam: THREE.PerspectiveCamera,
  pose: CardWorldPose,
  cardHeightPx: number,
  viewportW: number,
  viewportH: number
) {
  _tmpWorld.set(pose.wx, pose.wy, pose.wz).applyMatrix4(cam.matrixWorldInverse);
  const depth = Math.max(0.5, -_tmpWorld.z);

  const fovRad = THREE.MathUtils.degToRad(cam.fov);
  const focalPx = viewportH / (2 * Math.tan(fovRad / 2));

  const pxX = (_tmpWorld.x / depth) * focalPx;
  const pxY = -(_tmpWorld.y / depth) * focalPx;

  const worldMetersH = CARD_WORLD_HEIGHT_M * (cardHeightPx / CARD_REF_HEIGHT_PX) * pose.scale;
  const projScale = (worldMetersH * focalPx) / (depth * Math.max(cardHeightPx, 1));

  cam.getWorldDirection(_tmpCamForward);
  const camYawDeg = THREE.MathUtils.radToDeg(Math.atan2(-_tmpCamForward.x, -_tmpCamForward.z));
  const camPitchDeg = THREE.MathUtils.radToDeg(
    Math.asin(Math.max(-0.99, Math.min(0.99, _tmpCamForward.y)))
  );
  const camRollDeg = THREE.MathUtils.radToDeg(cam.rotation.z);

  void viewportW;

  return {
    pxX,
    pxY,
    depth,
    focalPx,
    projScale,
    localRotX: pose.rotX + camPitchDeg,
    localRotY: pose.rotY - camYawDeg,
    localRotZ: pose.rotZ - camRollDeg,
  };
}

/**
 * Deterministic SSR / first-paint transform so cards never flash stacked on mount.
 */
export function getInitialCardTransform(
  cardIdx: number,
  totalCards: number,
  cardHeightPx: number
): { transform: string; zIndex: number; opacity: number } {
  const cam = new THREE.PerspectiveCamera(48, 1440 / 860, 0.1, 140);
  applyCameraState(cam, STORY_ACTS[0].camera, 1440, 860);
  const pose = getBlendedCardWorldPose(cardIdx, totalCards, 0, 5, false, 1440 / 860);
  const proj = projectWorldPoseToScreen(cam, pose, cardHeightPx, 1440, 860);
  return {
    transform: `translate3d(${proj.pxX.toFixed(1)}px, ${proj.pxY.toFixed(
      1
    )}px, 0px) scale(${proj.projScale.toFixed(4)}) rotateX(${proj.localRotX.toFixed(
      2
    )}deg) rotateY(${proj.localRotY.toFixed(2)}deg) rotateZ(${proj.localRotZ.toFixed(2)}deg)`,
    zIndex: Math.max(10, Math.round(220 - proj.depth * 14)),
    opacity: pose.opacity,
  };
}
