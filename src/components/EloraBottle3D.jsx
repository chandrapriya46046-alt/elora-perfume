import * as THREE from 'three';
import { useEffect, useRef, useCallback } from 'react';

/** Subtle procedural brushed-metal roughness map for the champagne-gold cap. */
function createBrushedMetalTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#c8c8c8';
  ctx.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y += 1) {
    const v = 178 + Math.floor(Math.random() * 52);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(0, y, 256, 1);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

/** High-DPI Front Label Texture (physically mounted on front glass face). */
function createFrontLabelTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  const bg = ctx.createLinearGradient(0, 0, 1024, 1024);
  bg.addColorStop(0, '#201612');
  bg.addColorStop(0.5, '#130d0a');
  bg.addColorStop(1, '#1d1410');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 1024);

  const goldGrad = ctx.createLinearGradient(0, 0, 1024, 1024);
  goldGrad.addColorStop(0, '#F3DFC0');
  goldGrad.addColorStop(0.35, '#C5A36B');
  goldGrad.addColorStop(0.7, '#E8CEA0');
  goldGrad.addColorStop(1, '#9E7B47');

  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 14;
  ctx.strokeRect(28, 28, 968, 968);

  ctx.lineWidth = 3;
  ctx.strokeStyle = 'rgba(223, 196, 150, 0.55)';
  ctx.strokeRect(54, 54, 916, 916);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#DFC496';
  ctx.font = '500 44px Inter, Arial, sans-serif';
  ctx.fillText('M A I S O N', 512, 215);

  ctx.fillStyle = '#F8F3EA';
  ctx.font = '400 184px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('ELORA', 512, 468);

  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(310, 535);
  ctx.lineTo(714, 535);
  ctx.stroke();

  ctx.fillStyle = '#EDE2D1';
  ctx.font = '400 42px Inter, Arial, sans-serif';
  ctx.fillText('E X T R A I T   D E   P A R F U M', 512, 635);

  ctx.fillStyle = '#C5A36B';
  ctx.font = '500 34px Inter, Arial, sans-serif';
  ctx.fillText('E D I T I O N   N °   0 1', 512, 745);

  ctx.fillStyle = '#A48554';
  ctx.font = '400 30px Inter, Arial, sans-serif';
  ctx.fillText('P A R I S   ·   1 0 0   M L', 512, 845);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** Larger, refined Rectangular Rear Information Label Texture (mounted on rear face). */
function createBackLabelTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1180;
  const ctx = canvas.getContext('2d');

  const bg = ctx.createLinearGradient(0, 0, 1024, 1180);
  bg.addColorStop(0, '#1e1511');
  bg.addColorStop(0.5, '#130d0a');
  bg.addColorStop(1, '#1b130f');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 1180);

  const goldGrad = ctx.createLinearGradient(0, 0, 1024, 1180);
  goldGrad.addColorStop(0, '#F3DFC0');
  goldGrad.addColorStop(0.45, '#C5A36B');
  goldGrad.addColorStop(1, '#DFC496');

  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 12;
  ctx.strokeRect(28, 28, 968, 1124);

  ctx.strokeStyle = 'rgba(223, 196, 150, 0.45)';
  ctx.lineWidth = 3;
  ctx.strokeRect(52, 52, 920, 1076);

  ctx.textAlign = 'center';

  ctx.fillStyle = '#DFC496';
  ctx.font = '500 30px Inter, Arial, sans-serif';
  ctx.fillText('M A I S O N   D E   H A U T E   P A R F U M E R I E', 512, 140);

  ctx.fillStyle = '#F8F3EA';
  ctx.font = '400 132px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('ELORA', 512, 280);

  ctx.fillStyle = '#C5A36B';
  ctx.font = '500 32px Inter, Arial, sans-serif';
  ctx.fillText('E X T R A I T   D E   P A R F U M', 512, 352);

  ctx.strokeStyle = 'rgba(197, 163, 107, 0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(260, 405);
  ctx.lineTo(764, 405);
  ctx.stroke();

  ctx.fillStyle = '#EDE2D1';
  ctx.font = '500 30px Inter, Arial, sans-serif';
  ctx.fillText('ELORA SIGNATURE COLLECTION', 512, 480);

  ctx.fillStyle = '#D8C5AE';
  ctx.font = '400 26px Inter, Arial, sans-serif';
  ctx.fillText('TOP NOTES:  BERGAMOT · LEMON', 512, 560);
  ctx.fillText('HEART NOTES:  ROSE · JASMINE', 512, 612);
  ctx.fillText('BASE NOTES:  SANDALWOOD · AMBER', 512, 664);

  ctx.strokeStyle = 'rgba(197, 163, 107, 0.35)';
  ctx.beginPath();
  ctx.moveTo(310, 725);
  ctx.lineTo(714, 725);
  ctx.stroke();

  ctx.fillStyle = '#DFC496';
  ctx.font = '500 34px Inter, Arial, sans-serif';
  ctx.fillText('100 ML   ·   3.4 FL. OZ.', 512, 800);

  ctx.fillStyle = '#C5A36B';
  ctx.font = '400 26px Inter, Arial, sans-serif';
  ctx.fillText('EDITION N° 01   ·   BATCH N° 014', 512, 865);

  ctx.fillStyle = '#A48554';
  ctx.font = '400 22px Inter, Arial, sans-serif';
  ctx.fillText('FOR EXTERNAL USE ONLY  ·  KEEP AWAY FROM HEAT', 512, 970);
  ctx.fillText('PRESENTED IN LUXURY GIFT PACKAGING', 512, 1020);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** Engraved "E" top plate for the champagne-gold cap. */
function createCapTopTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#d6b47a';
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = 'rgba(92, 68, 34, 0.48)';
  ctx.lineWidth = 8;
  ctx.strokeRect(48, 48, 416, 416);

  ctx.fillStyle = 'rgba(68, 48, 22, 0.72)';
  ctx.font = '400 210px "Cormorant Garamond", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('E', 256, 266);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function roundedRectShape(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

/** Computes camera Z distance so the full bottle + cap + pedestal always fit with comfortable margin. */
function fitCameraToBottle(camera, width, height) {
  const aspect = Math.max(width / Math.max(height, 1), 0.35);
  camera.aspect = aspect;
  const vFovRad = THREE.MathUtils.degToRad(camera.fov);
  const tanHalf = Math.tan(vFovRad / 2);

  // Bottle + cap + pedestal span ~3.75 units vertically and ~1.95 units diagonally;
  // use 4.65 vertical & 2.70 horizontal target span for generous top/bottom breathing room.
  const distVertical = (4.65 / 2) / tanHalf;
  const distHorizontal = (2.7 / 2) / (tanHalf * aspect);
  camera.position.set(0, 0.04, Math.max(distVertical, distHorizontal));
  camera.lookAt(0, 0.04, 0);
  camera.updateProjectionMatrix();
}

function buildScene(canvas, isMobile) {
  const w = canvas.clientWidth || 460;
  const h = canvas.clientHeight || 600;
  const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.75 : 2);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(dpr);
  renderer.setSize(w, h, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, w / h, 0.1, 80);
  fitCameraToBottle(camera, w, h);

  /* ── Procedural Studio Softbox Environment ─────────────────────────────── */
  const pmremGen = new THREE.PMREMGenerator(renderer);
  pmremGen.compileEquirectangularShader();
  const envScene = new THREE.Scene();

  envScene.add(
    new THREE.Mesh(
      new THREE.SphereGeometry(14, 20, 12),
      new THREE.MeshBasicMaterial({ color: 0x221712, side: THREE.BackSide }),
    ),
  );

  const strips = [
    { pos: [4.4, 2.2, 2.8], rot: [0.15, -0.82, 0], size: [1.5, 6.0], color: 0xfbf0da },
    { pos: [-4.4, 2.0, 2.4], rot: [0.15, 0.82, 0], size: [1.3, 5.6], color: 0xf4e8d8 },
    { pos: [3.9, 1.8, -3.6], rot: [-0.1, -2.3, 0], size: [1.5, 5.4], color: 0xedd3a6 },
    { pos: [-3.9, 1.8, -3.6], rot: [-0.1, 2.3, 0], size: [1.4, 5.4], color: 0xf6ead8 },
    { pos: [0, 5.8, 0], rot: [Math.PI / 2, 0, 0], size: [4.5, 4.5], color: 0xfcf1df },
    { pos: [0, -5.4, 0], rot: [-Math.PI / 2, 0, 0], size: [5.0, 5.0], color: 0xc5a36b },
  ];

  strips.forEach(({ pos, rot, size, color }) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(size[0], size[1]),
      new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }),
    );
    m.position.set(...pos);
    m.rotation.set(...rot);
    envScene.add(m);
  });

  scene.environment = pmremGen.fromScene(envScene).texture;
  pmremGen.dispose();

  /* ── Materials ─────────────────────────────────────────────────────────── */
  const brushedTex = createBrushedMetalTexture();
  const frontLabelTex = createFrontLabelTexture();
  const backLabelTex = createBackLabelTexture();
  const capTopTex = createCapTopTexture();

  // Clear layered crystal glass shell (lets translucent liquid & dip tube show clearly)
  const glassBackMat = new THREE.MeshPhysicalMaterial({
    color: 0xf6eee2,
    metalness: 0.04,
    roughness: 0.05,
    ior: 1.52,
    reflectivity: 0.9,
    envMapIntensity: 2.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    transparent: true,
    opacity: 0.16,
    side: THREE.BackSide,
    depthWrite: false,
  });

  const glassFrontMat = new THREE.MeshPhysicalMaterial({
    color: 0xfcf7ef,
    metalness: 0.05,
    roughness: 0.035,
    ior: 1.52,
    reflectivity: 1.0,
    envMapIntensity: 2.8,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    specularIntensity: 1.0,
    specularColor: new THREE.Color(0xfff4e0),
    transparent: true,
    opacity: 0.3,
    side: THREE.FrontSide,
    depthWrite: false,
  });

  // Solid heavy crystal glass bottom base
  const glassBaseMat = new THREE.MeshPhysicalMaterial({
    color: 0xf2e4cf,
    metalness: 0.08,
    roughness: 0.06,
    ior: 1.54,
    envMapIntensity: 2.5,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    transparent: true,
    opacity: 0.52,
    depthWrite: false,
  });

  // Translucent amber perfume liquid inside
  const elixirMat = new THREE.MeshPhysicalMaterial({
    color: 0xd0892e,
    emissive: 0x5c3309,
    emissiveIntensity: 0.28,
    metalness: 0.0,
    roughness: 0.08,
    ior: 1.38,
    envMapIntensity: 2.1,
    clearcoat: 0.85,
    clearcoatRoughness: 0.06,
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
  });

  // Slightly brighter meniscus top surface of the liquid
  const meniscusMat = new THREE.MeshPhysicalMaterial({
    color: 0xe6a84c,
    emissive: 0x6e3f0d,
    emissiveIntensity: 0.32,
    metalness: 0.05,
    roughness: 0.04,
    envMapIntensity: 2.6,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    transparent: true,
    opacity: 0.86,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  const capMat = new THREE.MeshPhysicalMaterial({
    color: 0xd6b47a,
    metalness: 0.92,
    roughness: 0.2,
    roughnessMap: brushedTex,
    envMapIntensity: 2.6,
    clearcoat: 0.55,
    clearcoatRoughness: 0.12,
  });

  const capTopMat = new THREE.MeshPhysicalMaterial({
    map: capTopTex,
    metalness: 0.88,
    roughness: 0.22,
    envMapIntensity: 2.4,
  });

  const collarMat = new THREE.MeshPhysicalMaterial({
    color: 0xc8a368,
    metalness: 0.94,
    roughness: 0.14,
    envMapIntensity: 2.6,
  });

  const tubeMat = new THREE.MeshPhysicalMaterial({
    color: 0xf7ead2,
    metalness: 0.2,
    roughness: 0.12,
    transparent: true,
    opacity: 0.65,
  });

  /* ── Complete Bottle Group ─────────────────────────────────────────────── */
  const bottle = new THREE.Group();
  const seg = isMobile ? 14 : 28;
  const bev = isMobile ? 3 : 6;

  // 1. Outer Crystal Flacon (width 1.72, height 2.24, depth 1.14 + 0.06 bevel = ±0.63)
  const outerGeo = new THREE.ExtrudeGeometry(roundedRectShape(1.72, 2.24, 0.22), {
    depth: 1.14,
    bevelEnabled: true,
    bevelSize: 0.06,
    bevelThickness: 0.06,
    bevelSegments: bev,
    curveSegments: seg,
  });
  outerGeo.translate(0, 0, -0.57);

  const outerGlassBack = new THREE.Mesh(outerGeo, glassBackMat);
  outerGlassBack.renderOrder = 1;
  bottle.add(outerGlassBack);

  const outerGlassFront = new THREE.Mesh(outerGeo, glassFrontMat);
  outerGlassFront.renderOrder = 4;
  bottle.add(outerGlassFront);

  // 2. Heavy Crystal Base Block (bottom wall thickness)
  const baseGeo = new THREE.ExtrudeGeometry(roundedRectShape(1.56, 0.26, 0.14), {
    depth: 0.98,
    bevelEnabled: true,
    bevelSize: 0.03,
    bevelThickness: 0.03,
    bevelSegments: 3,
    curveSegments: seg,
  });
  baseGeo.translate(0, 0, -0.49);
  const baseBlock = new THREE.Mesh(baseGeo, glassBaseMat);
  baseBlock.position.y = -0.94;
  baseBlock.renderOrder = 2;
  bottle.add(baseBlock);

  // 3. Separate Amber Liquid Group (safely inset inside the crystal cavity for realistic sloshing)
  const liquidGroup = new THREE.Group();
  liquidGroup.position.set(0, -0.05, 0);

  const liquidBodyGeo = new THREE.ExtrudeGeometry(roundedRectShape(1.36, 1.56, 0.14), {
    depth: 0.82,
    bevelEnabled: true,
    bevelSize: 0.025,
    bevelThickness: 0.025,
    bevelSegments: Math.max(2, bev - 2),
    curveSegments: Math.max(10, seg - 6),
  });
  liquidBodyGeo.translate(0, 0, -0.41);
  const liquidBody = new THREE.Mesh(liquidBodyGeo, elixirMat);
  liquidBody.renderOrder = 2;
  liquidGroup.add(liquidBody);

  // Curved Meniscus Top Surface (subdivided plane with raised perimeter edges)
  const meniscusGeo = new THREE.PlaneGeometry(1.34, 0.8, 16, 12);
  meniscusGeo.rotateX(-Math.PI / 2);
  const posAttr = meniscusGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i += 1) {
    const px = posAttr.getX(i) / (1.34 / 2);
    const pz = posAttr.getZ(i) / (0.8 / 2);
    const edgeFactor = Math.min(1, Math.max(Math.abs(px), Math.abs(pz)));
    const dip = -0.018 * (1 - edgeFactor * edgeFactor);
    posAttr.setY(i, dip);
  }
  meniscusGeo.computeVertexNormals();

  const meniscusMesh = new THREE.Mesh(meniscusGeo, meniscusMat);
  meniscusMesh.position.y = 0.805;
  meniscusMesh.renderOrder = 3;
  liquidGroup.add(meniscusMesh);

  bottle.add(liquidGroup);

  // 4. Internal Atomizer Dip Tube
  const tube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.024, 0.024, 1.94, isMobile ? 8 : 14),
    tubeMat,
  );
  tube.position.set(0, 0.12, 0);
  tube.renderOrder = 3;
  bottle.add(tube);

  // 5. Glass Shoulder & Neck
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.34, 0.26, seg), glassFrontMat);
  neck.position.y = 1.25;
  neck.renderOrder = 4;
  bottle.add(neck);

  // 6. Stepped Champagne-Gold Atomizer Collar
  const collarBase = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 0.1, seg), collarMat);
  collarBase.position.y = 1.39;
  bottle.add(collarBase);

  const collarMid = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.31, 0.12, seg), collarMat);
  collarMid.position.y = 1.49;
  bottle.add(collarMid);

  const collarRing = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.018, 12, seg), collarMat);
  collarRing.rotation.x = Math.PI / 2;
  collarRing.position.y = 1.44;
  bottle.add(collarRing);

  // 7. Heavy Champagne-Gold Rectangular Cap + Engraved "E" Top Plate
  const capGeo = new THREE.ExtrudeGeometry(roundedRectShape(1.3, 0.86, 0.14), {
    depth: 0.82,
    bevelEnabled: true,
    bevelSize: 0.045,
    bevelThickness: 0.045,
    bevelSegments: bev,
    curveSegments: seg,
  });
  capGeo.translate(0, 0, -0.41);
  const cap = new THREE.Mesh(capGeo, capMat);
  cap.position.y = 1.96;
  bottle.add(cap);

  const capTopPlate = new THREE.Mesh(new THREE.PlaneGeometry(1.08, 0.7), capTopMat);
  capTopPlate.rotation.x = -Math.PI / 2;
  capTopPlate.position.y = 2.438;
  bottle.add(capTopPlate);

  // 8. Physically Attached Front Label Plaque (flush at z = +0.634)
  const frontPlaqueGroup = new THREE.Group();
  const frontBacking = new THREE.Mesh(new THREE.BoxGeometry(1.16, 1.2, 0.026), collarMat);
  frontPlaqueGroup.add(frontBacking);

  const frontFace = new THREE.Mesh(
    new THREE.PlaneGeometry(1.11, 1.15),
    new THREE.MeshStandardMaterial({ map: frontLabelTex, roughness: 0.42, metalness: 0.18 }),
  );
  frontFace.position.z = 0.014;
  frontPlaqueGroup.add(frontFace);
  frontPlaqueGroup.position.set(0, -0.02, 0.634);
  frontPlaqueGroup.renderOrder = 5;
  bottle.add(frontPlaqueGroup);

  // 9. Larger, Physically Attached Rear Information Label Plaque (flush at z = -0.632)
  const backPlaqueGroup = new THREE.Group();
  const backBacking = new THREE.Mesh(new THREE.BoxGeometry(1.24, 1.42, 0.024), collarMat);
  backPlaqueGroup.add(backBacking);

  const backFace = new THREE.Mesh(
    new THREE.PlaneGeometry(1.19, 1.37),
    new THREE.MeshStandardMaterial({ map: backLabelTex, roughness: 0.44, metalness: 0.16 }),
  );
  backFace.position.z = 0.013;
  backPlaqueGroup.add(backFace);
  backPlaqueGroup.position.set(0, -0.04, -0.632);
  backPlaqueGroup.rotation.y = Math.PI;
  backPlaqueGroup.renderOrder = 5;
  bottle.add(backPlaqueGroup);

  // Center entire bottle vertically (cap top ~+1.86, glass base ~-1.76)
  bottle.position.y = -0.58;
  scene.add(bottle);

  /* ── Studio Lights ─────────────────────────────────────────────────────── */
  scene.add(new THREE.AmbientLight(0xf8f3ea, 0.52));

  const keyLight = new THREE.DirectionalLight(0xfff1d8, 2.8);
  keyLight.position.set(3.6, 4.8, 3.8);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xede2d1, 1.3);
  fillLight.position.set(-4.0, 2.5, 2.6);
  scene.add(fillLight);

  const backRimLight = new THREE.DirectionalLight(0xf3dfc0, 2.0);
  backRimLight.position.set(0, 2.2, -4.5);
  scene.add(backRimLight);

  const amberGlow = new THREE.PointLight(0xd99238, 1.6, 5.5);
  amberGlow.position.set(0, -0.4, 1.6);
  scene.add(amberGlow);

  /* ── Luxury Pedestal Plinth ────────────────────────────────────────────── */
  const pedestal = new THREE.Mesh(
    new THREE.CylinderGeometry(1.16, 1.24, 0.08, isMobile ? 32 : 64),
    new THREE.MeshPhysicalMaterial({
      color: 0x2b1e18,
      metalness: 0.42,
      roughness: 0.34,
      clearcoat: 0.55,
    }),
  );
  pedestal.position.y = -1.78;
  scene.add(pedestal);

  const pedestalGoldRim = new THREE.Mesh(
    new THREE.TorusGeometry(1.16, 0.014, 12, isMobile ? 32 : 64),
    collarMat,
  );
  pedestalGoldRim.rotation.x = Math.PI / 2;
  pedestalGoldRim.position.y = -1.74;
  scene.add(pedestalGoldRim);

  return { renderer, scene, camera, bottle, liquidGroup, meniscusMesh };
}

export default function EloraBottle3D({ rotationDeg = 0, className = '' }) {
  const canvasRef = useRef(null);
  const stateRef = useRef(null);
  const rafRef = useRef(null);
  const currentRotRef = useRef((rotationDeg * Math.PI) / 180);
  const targetRef = useRef(rotationDeg);

  useEffect(() => {
    targetRef.current = rotationDeg;
  }, [rotationDeg]);

  const resize = useCallback(() => {
    const s = stateRef.current;
    const canvas = canvasRef.current;
    if (!s || !canvas) return;
    const w = canvas.clientWidth || 460;
    const h = canvas.clientHeight || 600;
    s.renderer.setSize(w, h, false);
    fitCameraToBottle(s.camera, w, h);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const isMobile = window.innerWidth < 768;

    stateRef.current = buildScene(canvas, isMobile);
    const { renderer, scene, camera, bottle, liquidGroup, meniscusMesh } = stateRef.current;

    currentRotRef.current = (targetRef.current * Math.PI) / 180;
    bottle.rotation.y = currentRotRef.current;

    // Spring-damper state for gentle, physically plausible liquid sloshing
    let prevRot = currentRotRef.current;
    let sloshZ = 0;
    let sloshVelZ = 0;
    let sloshX = 0;
    let sloshVelX = 0;

    const render = () => {
      rafRef.current = requestAnimationFrame(render);

      const target = (targetRef.current * Math.PI) / 180;
      currentRotRef.current += (target - currentRotRef.current) * 0.1;
      bottle.rotation.y = currentRotRef.current;

      // Angular velocity drives gentle liquid inertia
      const angVel = currentRotRef.current - prevRot;
      prevRot = currentRotRef.current;

      // Inject subtle slosh impulse from rotation/drag speed, then restore with damped spring
      sloshVelZ += (-angVel * 0.45 - sloshZ * 0.055);
      sloshVelZ *= 0.86;
      sloshZ = THREE.MathUtils.clamp(sloshZ + sloshVelZ, -0.075, 0.075);

      sloshVelX += (Math.abs(angVel) * 0.16 - sloshX * 0.055);
      sloshVelX *= 0.86;
      sloshX = THREE.MathUtils.clamp(sloshX + sloshVelX, -0.05, 0.05);

      // Liquid body stays safely inside glass; meniscus tilts slightly more for realistic surface response
      liquidGroup.rotation.z = sloshZ * 0.55;
      liquidGroup.rotation.x = sloshX * 0.45;
      meniscusMesh.rotation.z = sloshZ * 0.9;
      meniscusMesh.rotation.x = sloshX * 0.7;

      renderer.render(scene, camera);
    };
    render();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      stateRef.current?.renderer?.dispose();
      stateRef.current = null;
    };
  }, [resize]);

  return (
    <canvas
      ref={canvasRef}
      className={`elora-bottle-canvas ${className}`}
      aria-label="ELORA Extrait de Parfum – Interactive 360° flacon"
    />
  );
}
