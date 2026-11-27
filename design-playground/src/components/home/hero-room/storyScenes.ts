import { getCardCircularTransform, safeMod } from './spatialFrames';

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

export interface CardPose3D {
  x: number;
  y: number;
  z: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  scale: number;
  opacity: number;
}

export const STORY_ACTS: StoryActContent[] = [
  {
    id: 'act-hero',
    index: 0,
    eyebrow: 'DISCOVER HOME',
    shortLabel: 'Studio',
    title: 'Design is not just what you see. It’s how you think.',
    resume:
      'A space to understand visual principles, explore ideas, and turn design thinking into digital experiences.',
    highlights: [],
    ctaLabel: 'Explore the Playground',
    ctaTo: '/playground',
    secondaryLabel: 'Start Learning',
    secondaryTo: '/hub',
    camera: {
      camX: 0,
      camY: 1.15,
      camZ: 9.4,
      lookX: 0,
      lookY: 0.42,
      lookZ: -10,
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
      camX: 2.8,
      camY: 1.35,
      camZ: 11.2,
      lookX: 0.8,
      lookY: 0.35,
      lookZ: -8.2,
      roll: -0.015,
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
      camX: 5.2,
      camY: 1.95,
      camZ: 12.6,
      lookX: 0.4,
      lookY: 0.55,
      lookZ: -7.0,
      roll: -0.022,
      fov: 52,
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
      camX: 2.1,
      camY: 1.55,
      camZ: 13.8,
      lookX: 0.5,
      lookY: 0.48,
      lookZ: -6.5,
      roll: 0.01,
      fov: 51,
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
      camX: 6.4,
      camY: 2.25,
      camZ: 14.8,
      lookX: 0.3,
      lookY: 0.45,
      lookZ: -6.0,
      roll: -0.025,
      fov: 54,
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
      camX: 4.2,
      camY: 2.6,
      camZ: 16.2,
      lookX: 0.2,
      lookY: 0.55,
      lookZ: -6.5,
      roll: -0.014,
      fov: 55,
    },
  },
];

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
export function getInterpolatedCamera(scrollProgress: number): StoryActCamera {
  const maxIdx = STORY_ACTS.length - 1;
  const scaled = Math.max(0, Math.min(maxIdx, scrollProgress * maxIdx));
  const i0 = Math.floor(scaled);
  const i1 = Math.min(maxIdx, i0 + 1);
  const t = smoothstep(scaled - i0);

  const c0 = STORY_ACTS[i0].camera;
  const c1 = STORY_ACTS[i1].camera;

  return {
    camX: lerp(c0.camX, c1.camX, t),
    camY: lerp(c0.camY, c1.camY, t),
    camZ: lerp(c0.camZ, c1.camZ, t),
    lookX: lerp(c0.lookX, c1.lookX, t),
    lookY: lerp(c0.lookY, c1.lookY, t),
    lookZ: lerp(c0.lookZ, c1.lookZ, t),
    roll: lerp(c0.roll, c1.roll, t),
    fov: lerp(c0.fov, c1.fov, t),
  };
}

/**
 * Computes a card's 3D pose for a specific Story Act index (0..5).
 * Act 0 keeps the exact cylindrical amphitheater; Acts 1-5 shift cards cleanly to the right/background
 * into distinct spatial formations so the left-side Editorial Resume reads effortlessly.
 */
function getPoseForAct(
  cardIdx: number,
  totalCards: number,
  actIdx: number,
  amphitheaterPos: number,
  isCompactViewport: boolean
): CardPose3D {
  const k = safeMod(cardIdx - amphitheaterPos + totalCards / 2, totalCards) - totalCards / 2;
  const absK = Math.abs(k);
  const rightBias = isCompactViewport ? 110 : 255;

  // ACT 0: Original Curved Cylindrical Amphitheater
  if (actIdx === 0) {
    const { x, z, rotY } = getCardCircularTransform(k);
    let opacity = 1;
    if (absK > 4.6) {
      opacity = Math.max(0, Math.min(1, (5.35 - absK) / 0.75));
    }
    return {
      x,
      y: 0,
      z,
      rotX: 0,
      rotY,
      rotZ: 0,
      scale: 1,
      opacity: absK > 5.35 ? 0 : opacity,
    };
  }

  // ACT 1 — EXPLORE: Curated 3D Gallery Stack on Right Wing
  if (actIdx === 1) {
    // Showcase indices: 0, 5, 7, 10 sit prominently in front right cluster; others orbit behind
    const clusterOrder = [0, 5, 7, 10, 3].indexOf(cardIdx);
    if (clusterOrder !== -1) {
      const offsets = [
        { x: rightBias - 95, y: -32, z: -20, ry: -16, rz: -4, s: 0.92 },
        { x: rightBias + 90, y: -62, z: 35, ry: -22, rz: 3, s: 0.96 },
        { x: rightBias - 20, y: 55, z: 65, ry: -12, rz: -2, s: 0.98 },
        { x: rightBias + 175, y: 38, z: -45, ry: -28, rz: 5, s: 0.88 },
        { x: rightBias - 190, y: 24, z: -145, ry: 10, rz: -6, s: 0.78 },
      ];
      const p = offsets[clusterOrder];
      return { x: p.x, y: p.y, z: p.z, rotX: 3, rotY: p.ry, rotZ: p.rz, scale: p.s, opacity: 1 };
    }
    const { x, z, rotY } = getCardCircularTransform(k);
    return {
      x: x * 0.9 + rightBias * 0.4,
      y: (cardIdx % 2 === 0 ? -1 : 1) * 55,
      z: z - 280,
      rotX: 0,
      rotY: rotY - 12,
      rotZ: 0,
      scale: 0.62,
      opacity: 0.22,
    };
  }

  // ACT 2 — LEARN: Rising 7-Step Diagonal Learning Path Staircase
  if (actIdx === 2) {
    if (cardIdx < 7) {
      // M01..M05 Foundation -> M06..M07 Engineering ascending staircase
      const stepT = cardIdx - 3; // -3..+3
      const isEng = cardIdx >= 5;
      return {
        x: rightBias + stepT * (isCompactViewport ? 44 : 74) + (isEng ? 24 : 0),
        y: -stepT * 24 - (isEng ? 18 : 0),
        z: -Math.abs(stepT) * 35 + (isEng ? 55 : 0),
        rotX: 4,
        rotY: -18 - stepT * 2.5,
        rotZ: 0,
        scale: 0.84 - Math.abs(stepT) * 0.03,
        opacity: 0.96,
      };
    }
    return {
      x: rightBias + (cardIdx - 8) * 140,
      y: 95,
      z: -320,
      rotX: 0,
      rotY: -15,
      rotZ: 0,
      scale: 0.56,
      opacity: 0.16,
    };
  }

  // ACT 3 — PRINCIPLES LIBRARY: Upright 3-Tablet Architectural Triptych (Color, Type, Grid)
  if (actIdx === 3) {
    const tabletIdx = [6, 7, 8].indexOf(cardIdx); // 60-30-10, Typography, 8pt Grid
    if (tabletIdx !== -1) {
      const slot = tabletIdx - 1; // -1, 0, +1
      return {
        x: rightBias + slot * (isCompactViewport ? 115 : 178),
        y: -8,
        z: 60 - Math.abs(slot) * 28,
        rotX: 0,
        rotY: -12 - slot * 6,
        rotZ: 0,
        scale: 1.04 - Math.abs(slot) * 0.04,
        opacity: 1,
      };
    }
    const { x, z, rotY } = getCardCircularTransform(k);
    return {
      x: x * 0.85 + rightBias * 0.5,
      y: 25,
      z: z - 300,
      rotX: 0,
      rotY,
      rotZ: 0,
      scale: 0.58,
      opacity: 0.18,
    };
  }

  // ACT 4 — PLAYGROUND: Expressive Kinetic Fan / Interactive Orbit Cloud
  if (actIdx === 4) {
    const spread = cardIdx - 5;
    const angle = spread * 0.38;
    return {
      x: rightBias + Math.sin(angle) * (isCompactViewport ? 165 : 250),
      y: Math.cos(angle * 1.4) * 78 - 10,
      z: Math.cos(angle) * 120 - 80,
      rotX: Math.sin(cardIdx) * 10,
      rotY: -18 + spread * 7,
      rotZ: spread * 4.2,
      scale: 0.82 + (cardIdx % 3) * 0.07,
      opacity: Math.abs(spread) > 4 ? 0.45 : 0.94,
    };
  }

  // ACT 5 — WORKSHOP: Unified Constructed Figma Frame Vista
  const wsSlot = [5, 10, 4, 7].indexOf(cardIdx);
  if (wsSlot !== -1) {
    const positions = [
      { x: rightBias, y: -18, z: 70, ry: -14, s: 1.05 }, // Centerpiece Filmstrip
      { x: rightBias + 185, y: 12, z: -15, ry: -24, s: 0.88 },
      { x: rightBias - 175, y: 16, z: -10, ry: -6, s: 0.88 },
      { x: rightBias + 25, y: -92, z: -90, ry: -16, s: 0.8 },
    ];
    const p = positions[wsSlot];
    return { x: p.x, y: p.y, z: p.z, rotX: 2, rotY: p.ry, rotZ: 0, scale: p.s, opacity: 1 };
  }
  const { x, z, rotY } = getCardCircularTransform(k);
  return {
    x: x + rightBias * 0.35,
    y: 30,
    z: z - 260,
    rotX: 0,
    rotY,
    rotZ: 0,
    scale: 0.65,
    opacity: 0.25,
  };
}

/**
 * Smoothly morphs each card between the current Act and next Act as scrollProgress advances.
 */
export function getBlendedCardPose(
  cardIdx: number,
  totalCards: number,
  scrollProgress: number,
  amphitheaterPos: number,
  isCompactViewport: boolean
): CardPose3D {
  const maxIdx = STORY_ACTS.length - 1;
  const scaled = Math.max(0, Math.min(maxIdx, scrollProgress * maxIdx));
  const i0 = Math.floor(scaled);
  const i1 = Math.min(maxIdx, i0 + 1);
  const t = smoothstep(scaled - i0);

  const p0 = getPoseForAct(cardIdx, totalCards, i0, amphitheaterPos, isCompactViewport);
  const p1 = getPoseForAct(cardIdx, totalCards, i1, amphitheaterPos, isCompactViewport);

  return {
    x: lerp(p0.x, p1.x, t),
    y: lerp(p0.y, p1.y, t),
    z: lerp(p0.z, p1.z, t),
    rotX: lerp(p0.rotX, p1.rotX, t),
    rotY: lerp(p0.rotY, p1.rotY, t),
    rotZ: lerp(p0.rotZ, p1.rotZ, t),
    scale: lerp(p0.scale, p1.scale, t),
    opacity: lerp(p0.opacity, p1.opacity, t),
  };
}
