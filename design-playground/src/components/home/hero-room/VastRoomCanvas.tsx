import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  SPATIAL_FRAMES,
  type RoomSyncState,
} from './spatialFrames';
import {
  AMPHI_CENTER_Z_M,
  AMPHI_RADIUS_M,
  STUDIO_FLOOR_Y,
} from './storyScenes';

interface VastRoomCanvasProps {
  syncRef: React.MutableRefObject<RoomSyncState>;
}

function createRadialTexture(
  innerColor: string,
  midColor: string,
  outerColor: string,
  size = 256
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const half = size / 2;
    const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, innerColor);
    grad.addColorStop(0.45, midColor);
    grad.addColorStop(1, outerColor);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Vast WebGL 3D Architectural Gallery Room dedicated strictly to the Home Hero background.
 * Uses Three.js perspective camera, exponential atmospheric fog, colonnade bays,
 * overhead skylight coffers, multi-scale floor grid, floating 3D dust motes, and
 * real-time synchronized card floor shadows.
 */
export function VastRoomCanvas({ syncRef }: VastRoomCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      // Graceful fallback if WebGL is unavailable in the host environment
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const getSize = () => ({
      width: Math.max(host.clientWidth || window.innerWidth, 1),
      height: Math.max(host.clientHeight || 600, 1),
    });

    const { width: initW, height: initH } = getSize();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initW, initH);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.pointerEvents = 'none';
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const BG_HEX = 0xfcfcfc;
    scene.background = new THREE.Color(BG_HEX);
    // Exponential fog dissolves far walls & floor into vast architectural depth
    scene.fog = new THREE.FogExp2(BG_HEX, 0.022);

    const camera = new THREE.PerspectiveCamera(48, initW / initH, 0.1, 140);
    camera.position.set(0, 1.38, 10.2);

    // 1. STUDIO LIGHTING ARCHITECTURE (Balanced so walls & pillars show real 3D shading)
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.05);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xc9ccd6, 0.85);
    hemiLight.position.set(0, 14, 0);
    scene.add(hemiLight);

    const keyDirLight = new THREE.DirectionalLight(0xffffff, 0.85);
    keyDirLight.position.set(6, 12, 8);
    scene.add(keyDirLight);

    // Subtle signature Royal Violet (#684AFF) & Warm Amber studio pool lights inside the gallery bay
    const violetPoolLight = new THREE.PointLight(0x684aff, 6.0, 32, 1.45);
    violetPoolLight.position.set(-2.0, 1.8, -2.5);
    scene.add(violetPoolLight);

    const amberPoolLight = new THREE.PointLight(0xff8a3d, 3.2, 26, 1.6);
    amberPoolLight.position.set(4.5, 1.4, -4.5);
    scene.add(amberPoolLight);

    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    const FLOOR_Y = STUDIO_FLOOR_Y;

    // 2. VAST ARCHITECTURAL FLOOR + MULTI-SCALE PERSPECTIVE GRID
    const floorGeo = track(new THREE.PlaneGeometry(140, 140));
    const floorMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xfcfcfc,
        roughness: 0.94,
        metalness: 0.02,
      })
    );
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = FLOOR_Y;
    scene.add(floorMesh);

    // Fine 1.25m spatial floor grid
    const fineGrid = new THREE.GridHelper(96, 76, 0xbec2ce, 0xd5d8e2);
    fineGrid.position.set(0, FLOOR_Y + 0.004, -18);
    const fineMats = Array.isArray(fineGrid.material)
      ? fineGrid.material
      : [fineGrid.material];
    fineMats.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.48;
      track(m);
    });
    track(fineGrid.geometry);
    scene.add(fineGrid);

    // Major 5m architectural structural floor grid
    const majorGrid = new THREE.GridHelper(100, 20, 0x9fa5b8, 0xb8bdcc);
    majorGrid.position.set(0, FLOOR_Y + 0.008, -18);
    const majorMats = Array.isArray(majorGrid.material)
      ? majorGrid.material
      : [majorGrid.material];
    majorMats.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.58;
      track(m);
    });
    track(majorGrid.geometry);
    scene.add(majorGrid);

    // Soft studio ambient skylight pool on floor
    const floorPoolTex = track(
      createRadialTexture(
        'rgba(104, 74, 255, 0.22)',
        'rgba(104, 74, 255, 0.08)',
        'rgba(104, 74, 255, 0)',
        512
      )
    );
    const floorPoolGeo = track(new THREE.PlaneGeometry(26, 20));
    const floorPoolMat = track(
      new THREE.MeshBasicMaterial({
        map: floorPoolTex,
        transparent: true,
        depthWrite: false,
      })
    );
    const floorPoolMesh = new THREE.Mesh(floorPoolGeo, floorPoolMat);
    floorPoolMesh.rotation.x = -Math.PI / 2;
    floorPoolMesh.position.set(0, FLOOR_Y + 0.012, -2.0);
    scene.add(floorPoolMesh);

    // Architectural concentric floor stage datum arc anchored directly under the 3D card amphitheater
    const stageRingGeo = track(
      new THREE.RingGeometry(AMPHI_RADIUS_M - 0.025, AMPHI_RADIUS_M + 0.015, 128)
    );
    const stageRingMat = track(
      new THREE.MeshBasicMaterial({
        color: 0x684aff,
        transparent: true,
        opacity: 0.26,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    const stageRing = new THREE.Mesh(stageRingGeo, stageRingMat);
    stageRing.rotation.x = -Math.PI / 2;
    stageRing.position.set(0, FLOOR_Y + 0.014, AMPHI_CENTER_Z_M);
    scene.add(stageRing);

    // Dual living ambient studio light washes on the mid & far gallery bays
    const violetWashTex = track(
      createRadialTexture(
        'rgba(104, 74, 255, 0.22)',
        'rgba(104, 74, 255, 0.08)',
        'rgba(104, 74, 255, 0)',
        512
      )
    );
    const amberWashTex = track(
      createRadialTexture(
        'rgba(255, 138, 61, 0.16)',
        'rgba(255, 138, 61, 0.055)',
        'rgba(255, 138, 61, 0)',
        512
      )
    );
    const horizonMistTex = track(
      createRadialTexture(
        'rgba(124, 98, 255, 0.14)',
        'rgba(255, 138, 61, 0.045)',
        'rgba(252, 252, 252, 0)',
        512
      )
    );
    const washGeo = track(new THREE.PlaneGeometry(24, 15));
    const violetWashMat = track(
      new THREE.MeshBasicMaterial({
        map: violetWashTex,
        transparent: true,
        depthWrite: false,
      })
    );
    const amberWashMat = track(
      new THREE.MeshBasicMaterial({
        map: amberWashTex,
        transparent: true,
        depthWrite: false,
      })
    );
    const horizonMistMat = track(
      new THREE.MeshBasicMaterial({
        map: horizonMistTex,
        transparent: true,
        depthWrite: false,
      })
    );
    const violetWash = new THREE.Mesh(washGeo, violetWashMat);
    violetWash.position.set(-5.4, 1.35, -12.5);
    scene.add(violetWash);

    const amberWash = new THREE.Mesh(washGeo, amberWashMat);
    amberWash.position.set(5.8, 0.9, -14.5);
    scene.add(amberWash);

    const horizonMist = new THREE.Mesh(track(new THREE.PlaneGeometry(28, 12)), horizonMistMat);
    horizonMist.position.set(0, -0.35, -8.5);
    scene.add(horizonMist);

    // Subtle upper daylight diffuser plane behind hero header band so dark ink typography reads crisply
    const headerVeilTex = track(
      createRadialTexture(
        'rgba(252, 252, 252, 0.92)',
        'rgba(252, 252, 252, 0.55)',
        'rgba(252, 252, 252, 0)',
        256
      )
    );
    const headerVeilMat = track(
      new THREE.MeshBasicMaterial({
        map: headerVeilTex,
        transparent: true,
        depthWrite: false,
      })
    );
    const headerVeil = new THREE.Mesh(track(new THREE.PlaneGeometry(22, 6.2)), headerVeilMat);
    headerVeil.position.set(0, 3.35, -2.5);
    scene.add(headerVeil);

    // 3. VAST ROOM ENCLOSURE: ARCHITECTURAL SIDE WALLS, COLONNADE PILASTERS & CEILING RIBS
    const ROOM_HALF_W = 12.2;
    const CEILING_Y = 6.2;
    const ROOM_HEIGHT = CEILING_Y - FLOOR_Y;
    const ROOM_CENTER_Y = (CEILING_Y + FLOOR_Y) / 2;

    const wallMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xf1f2f6,
        roughness: 0.9,
        metalness: 0.02,
      })
    );
    const pillarMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.78,
        metalness: 0.04,
      })
    );
    const edgeLineMat = track(
      new THREE.LineBasicMaterial({
        color: 0xc8cddb,
        transparent: true,
        opacity: 0.44,
      })
    );
    const trimMat = track(
      new THREE.MeshBasicMaterial({
        color: 0x684aff,
        transparent: true,
        opacity: 0.24,
      })
    );

    // Side gallery walls extending from behind camera (+20) deep into -Z (-52)
    const sideWallGeo = track(new THREE.PlaneGeometry(76, ROOM_HEIGHT));
    const leftWall = new THREE.Mesh(sideWallGeo, wallMat);
    leftWall.rotation.y = Math.PI / 2;
    leftWall.position.set(-ROOM_HALF_W, ROOM_CENTER_Y, -14);
    scene.add(leftWall);

    const rightWall = new THREE.Mesh(sideWallGeo, wallMat);
    rightWall.rotation.y = -Math.PI / 2;
    rightWall.position.set(ROOM_HALF_W, ROOM_CENTER_Y, -14);
    scene.add(rightWall);

    // Curved back cyclorama wall at far depth (-44)
    const backArcGeo = track(
      new THREE.CylinderGeometry(28, 28, ROOM_HEIGHT + 2, 48, 1, true, Math.PI * 0.72, Math.PI * 0.56)
    );
    const backArcMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xefeff4,
        roughness: 0.92,
        side: THREE.BackSide,
      })
    );
    const backArc = new THREE.Mesh(backArcGeo, backArcMat);
    backArc.position.set(0, ROOM_CENTER_Y, -18);
    scene.add(backArc);

    // Architectural pilasters / columns & skylight ribs repeating down the hall
    const pillarGeo = track(new THREE.BoxGeometry(0.55, ROOM_HEIGHT, 0.9));
    const pillarEdgesGeo = track(new THREE.EdgesGeometry(pillarGeo));
    const ceilingBeamGeo = track(new THREE.BoxGeometry(ROOM_HALF_W * 2, 0.36, 0.55));
    const ceilingBeamEdgesGeo = track(new THREE.EdgesGeometry(ceilingBeamGeo));
    const skylightGeo = track(new THREE.PlaneGeometry(ROOM_HALF_W * 1.45, 2.2));
    const skylightMat = track(
      new THREE.MeshBasicMaterial({
        color: 0xfafbfc,
        transparent: true,
        opacity: 0.72,
        side: THREE.DoubleSide,
      })
    );
    const slotTickGeo = track(new THREE.BoxGeometry(0.05, 1.4, 0.05));
    const slotTickMat = track(
      new THREE.MeshBasicMaterial({
        color: 0x684aff,
        transparent: true,
        opacity: 0.52,
      })
    );

    const BAY_Z_POSITIONS = [15.5, 9.5, 3.5, -2.5, -8.5, -14.5, -20.5, -26.5, -32.5, -38.5];
    BAY_Z_POSITIONS.forEach((zPos, bayIdx) => {
      [-1, 1].forEach((side) => {
        const pillar = new THREE.Mesh(pillarGeo, pillarMat);
        pillar.position.set(side * (ROOM_HALF_W - 0.25), ROOM_CENTER_Y, zPos);
        scene.add(pillar);

        const edges = new THREE.LineSegments(pillarEdgesGeo, edgeLineMat);
        edges.position.copy(pillar.position);
        scene.add(edges);

        // Subtle violet architectural datum tick on alternate pilasters
        if (bayIdx % 2 === 1) {
          const tick = new THREE.Mesh(slotTickGeo, slotTickMat);
          tick.position.set(side * (ROOM_HALF_W - 0.55), 0.35, zPos + 0.46);
          scene.add(tick);
        }
      });

      // Overhead ceiling architectural beam
      const beam = new THREE.Mesh(ceilingBeamGeo, pillarMat);
      beam.position.set(0, CEILING_Y - 0.18, zPos);
      scene.add(beam);

      const beamEdges = new THREE.LineSegments(ceilingBeamEdgesGeo, edgeLineMat);
      beamEdges.position.copy(beam.position);
      scene.add(beamEdges);

      // Soft skylight coffer panel between beams
      if (bayIdx < BAY_Z_POSITIONS.length - 1) {
        const skylight = new THREE.Mesh(skylightGeo, skylightMat);
        skylight.rotation.x = Math.PI / 2;
        skylight.position.set(0, CEILING_Y + 0.05, zPos - 3.0);
        scene.add(skylight);
      }
    });

    // Subtle dark architectural baseboard trim along left & right walls
    const baseboardGeo = track(new THREE.BoxGeometry(0.08, 0.07, 56));
    [-1, 1].forEach((side) => {
      const trim = new THREE.Mesh(baseboardGeo, trimMat);
      trim.position.set(side * (ROOM_HALF_W - 0.05), FLOOR_Y + 0.04, -18);
      scene.add(trim);
    });

    // 4. SYNCHRONIZED DUAL-LAYER 3D FLOOR CONTACT SHADOWS & HOVER BOUNCE AURA
    const umbraTex = track(
      createRadialTexture(
        'rgba(10, 10, 10, 0.24)',
        'rgba(10, 10, 10, 0.08)',
        'rgba(10, 10, 10, 0)',
        128
      )
    );
    const penumbraTex = track(
      createRadialTexture(
        'rgba(10, 10, 10, 0.11)',
        'rgba(10, 10, 10, 0.035)',
        'rgba(10, 10, 10, 0)',
        128
      )
    );
    const hoverAuraTex = track(
      createRadialTexture(
        'rgba(104, 74, 255, 0.26)',
        'rgba(104, 74, 255, 0.08)',
        'rgba(104, 74, 255, 0)',
        128
      )
    );
    const unitPlaneGeo = track(new THREE.PlaneGeometry(1, 1));

    const cardShadows = SPATIAL_FRAMES.map(() => {
      const group = new THREE.Group();
      group.position.y = FLOOR_Y + 0.016;
      scene.add(group);

      const pMat = track(
        new THREE.MeshBasicMaterial({
          map: penumbraTex,
          transparent: true,
          depthWrite: false,
          opacity: 0.8,
        })
      );
      const penumbra = new THREE.Mesh(unitPlaneGeo, pMat);
      penumbra.rotation.x = -Math.PI / 2;
      penumbra.position.set(-0.08, 0, -0.14);
      group.add(penumbra);

      const uMat = track(
        new THREE.MeshBasicMaterial({
          map: umbraTex,
          transparent: true,
          depthWrite: false,
          opacity: 0.9,
        })
      );
      const umbra = new THREE.Mesh(unitPlaneGeo, uMat);
      umbra.rotation.x = -Math.PI / 2;
      umbra.position.set(-0.04, 0.002, -0.06);
      group.add(umbra);

      const hMat = track(
        new THREE.MeshBasicMaterial({
          map: hoverAuraTex,
          transparent: true,
          depthWrite: false,
          opacity: 0,
        })
      );
      const aura = new THREE.Mesh(unitPlaneGeo, hMat);
      aura.rotation.x = -Math.PI / 2;
      aura.position.set(0, 0.004, 0);
      group.add(aura);

      return { group, penumbra, pMat, umbra, uMat, aura, hMat };
    });

    // Subtle suspended architectural depth rings along far gallery bays
    const haloRingGeo = track(new THREE.RingGeometry(3.2, 3.24, 96));
    const haloRingMat = track(
      new THREE.MeshBasicMaterial({
        color: 0x684aff,
        transparent: true,
        opacity: 0.16,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    const haloRings = [-7.5, -15.0, -23.0].map((zDepth, idx) => {
      const ring = new THREE.Mesh(haloRingGeo, haloRingMat);
      ring.position.set(idx === 1 ? 1.2 : idx === 2 ? -0.9 : 0, 0.55 + idx * 0.35, zDepth);
      ring.scale.setScalar(1 + idx * 0.35);
      scene.add(ring);
      return { ring, baseY: ring.position.y, phase: idx * 1.4 };
    });

    // 5. MULTI-DEPTH FLOATING 3D ATMOSPHERIC DUST MOTES
    const PARTICLE_COUNT = 128;
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);
    const baseData: Array<{
      x: number;
      y: number;
      z: number;
      speed: number;
      phase: number;
    }> = [];

    const colInk = new THREE.Color(0x0a0a0a);
    const colViolet = new THREE.Color(0x684aff);
    const colAmber = new THREE.Color(0xff8a3d);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // Deterministic pseudo-random spread across the vast 3D gallery volume
      const rx = Math.sin(i * 12.9898) * 43758.5453;
      const ry = Math.sin(i * 78.233) * 24634.6345;
      const rz = Math.sin(i * 39.425) * 18392.9123;
      const fx = rx - Math.floor(rx);
      const fy = ry - Math.floor(ry);
      const fz = rz - Math.floor(rz);

      const px = (fx - 0.5) * 22;
      const py = FLOOR_Y + 0.4 + fy * 6.4;
      const pz = 5.5 - fz * 38;

      positions[i * 3] = px;
      positions[i * 3 + 1] = py;
      positions[i * 3 + 2] = pz;

      const c = i % 5 === 0 ? colAmber : i % 2 === 0 ? colViolet : colInk;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;

      baseData.push({
        x: px,
        y: py,
        z: pz,
        speed: 0.25 + (i % 5) * 0.12,
        phase: i * 1.17,
      });
    }

    const particleGeo = track(new THREE.BufferGeometry());
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleTex = track(
      createRadialTexture(
        'rgba(255, 255, 255, 0.95)',
        'rgba(255, 255, 255, 0.4)',
        'rgba(255, 255, 255, 0)',
        64
      )
    );
    const particleMat = track(
      new THREE.PointsMaterial({
        size: 0.24,
        map: particleTex,
        vertexColors: true,
        transparent: true,
        opacity: 0.62,
        depthWrite: false,
        sizeAttenuation: true,
      })
    );
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 6. RESIZE HANDLER
    const handleResize = () => {
      const { width, height } = getSize();
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(host);

    // 7. HARDWARE-ACCELERATED RENDER LOOP (1:1 Lockstep with DOM 3D Cards)
    let rafId = 0;
    let time = 0;
    const N = SPATIAL_FRAMES.length;

    const renderFrame = () => {
      if (!prefersReducedMotion) {
        time += 0.012;
      }

      const sync = syncRef.current;
      const cam = sync.camera;

      if (Math.abs(camera.fov - cam.fov) > 0.01) {
        camera.fov = cam.fov;
        camera.updateProjectionMatrix();
      }

      camera.position.set(cam.camX, cam.camY, cam.camZ);
      camera.lookAt(cam.lookX, cam.lookY, cam.lookZ);
      camera.rotation.z += cam.roll;

      // Update living ambient studio light pools & depth rings gently
      violetPoolLight.position.x = cam.camX * 0.45 + Math.sin(time * 0.5) * 0.8;
      amberPoolLight.position.x = 4.5 - cam.camX * 0.3 + Math.cos(time * 0.42) * 0.6;
      violetWash.position.x = -5.4 + Math.sin(time * 0.48) * 1.35 - cam.camX * 0.28;
      violetWash.position.y = 1.35 + Math.cos(time * 0.38) * 0.6;
      amberWash.position.x = 5.8 + Math.cos(time * 0.44) * 1.35 - cam.camX * 0.28;
      amberWash.position.y = 0.9 + Math.sin(time * 0.34) * 0.55;
      horizonMist.position.x = Math.sin(time * 0.3) * 1.8 - cam.camX * 0.2;
      horizonMist.position.y = -0.35 + Math.cos(time * 0.25) * 0.35;

      // Fade subtle Act 0 headline daylight veil quickly on scroll so Acts 1-5 room opens cleanly
      headerVeilMat.opacity = Math.max(0, 1 - sync.scrollProgress * 6.5);

      if (!prefersReducedMotion) {
        haloRings.forEach((h) => {
          h.ring.position.y = h.baseY + Math.sin(time * 0.55 + h.phase) * 0.16;
        });
      }

      // Keep amphitheater floor track crisp in Act 0 and gently attenuate in Acts 1-5
      const ringActFade = Math.max(0.06, 1 - sync.scrollProgress * 4.5);
      stageRingMat.opacity = (0.24 + Math.sin(time * 0.9) * 0.05) * ringActFade;

      // Sync floor contact shadows directly beneath each card's 3D world position, yaw & elevation
      for (let i = 0; i < N; i++) {
        const { group, penumbra, pMat, umbra, uMat, aura, hMat } = cardShadows[i];
        const card = sync.cards[i];
        if (!card || card.opacity <= 0.03) {
          group.visible = false;
          continue;
        }

        const bottomY = card.wy - card.heightM * 0.5;
        const clearance = Math.max(0.05, bottomY - FLOOR_Y);
        const heightAtten = 1 / (1 + clearance * 0.52);
        const spread = 1 + clearance * 0.24;
        const isHovered = sync.hoveredIndex === i;
        const fade = card.opacity * heightAtten;

        group.visible = true;
        group.position.x = card.wx;
        group.position.z = card.wz;
        group.rotation.y = THREE.MathUtils.degToRad(card.rotY);

        const baseW = Math.max(0.65, card.widthM * card.scale);
        const hoverMult = isHovered ? 1.08 : 1.0;

        // Crisp core contact umbra directly beneath panel foot
        umbra.scale.set(baseW * 1.15 * hoverMult, (0.46 + clearance * 0.14) * hoverMult, 1);
        uMat.opacity = 0.88 * fade * (isHovered ? 0.82 : 1);

        // Soft ambient studio penumbra spread
        penumbra.scale.set(
          baseW * 1.62 * spread * hoverMult,
          (0.95 + clearance * 0.32) * hoverMult,
          1
        );
        pMat.opacity = 0.72 * fade;

        // Violet studio bounce on hover
        aura.scale.set(baseW * 1.45, 0.92 + clearance * 0.18, 1);
        const targetAura = isHovered ? 0.95 * card.opacity : 0;
        hMat.opacity += (targetAura - hMat.opacity) * 0.16;
      }

      // Gently drift 3D dust motes through the gallery air
      if (!prefersReducedMotion) {
        const posAttr = particleGeo.getAttribute('position') as THREE.BufferAttribute;
        for (let i = 0; i < PARTICLE_COUNT; i++) {
          const b = baseData[i];
          posAttr.setXYZ(
            i,
            b.x + Math.sin(time * b.speed + b.phase) * 0.32,
            b.y + Math.cos(time * b.speed * 0.8 + b.phase) * 0.2,
            b.z + Math.sin(time * b.speed * 0.5 + b.phase) * 0.25
          );
        }
        posAttr.needsUpdate = true;
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [syncRef]);

  return (
    <div
      ref={hostRef}
      className="absolute inset-0 h-full w-full pointer-events-none"
      aria-hidden="true"
    />
  );
}
