import * as THREE from 'three';
import { useEffect, useRef, useCallback } from 'react';

/** Builds and returns the complete procedural ELORA flacon scene. */
function buildScene(canvas, isMobile) {
  /* ── Renderer ─────────────────────────────────────────────────── */
  const dpr = Math.min(window.devicePixelRatio, isMobile ? 1.75 : 2);
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: !isMobile,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(dpr);
  renderer.setSize(canvas.clientWidth || 400, canvas.clientHeight || 550);
  renderer.shadowMap.enabled = !isMobile;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  /* ── Scene & Camera ──────────────────────────────────────────── */
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    38,
    (canvas.clientWidth || 400) / (canvas.clientHeight || 550),
    0.01,
    80,
  );
  camera.position.set(0, 0.3, 4.4);

  /* ── Studio Environment (procedural) ────────────────────────── */
  const pmremGen = new THREE.PMREMGenerator(renderer);
  pmremGen.compileEquirectangularShader();
  const envScene = new THREE.Scene();

  const bgMat = new THREE.MeshBasicMaterial({ color: 0x070708, side: THREE.BackSide });
  envScene.add(new THREE.Mesh(new THREE.SphereGeometry(10, 16, 8), bgMat));

  const keyPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 0.9),
    new THREE.MeshBasicMaterial({ color: 0xf5e4c3, side: THREE.BackSide }),
  );
  keyPlane.position.set(3.5, 3.8, -2.0);
  keyPlane.rotation.set(0.3, -0.65, 0.1);
  envScene.add(keyPlane);

  const fillPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(2.4, 0.6),
    new THREE.MeshBasicMaterial({ color: 0xdde6ee, side: THREE.BackSide }),
  );
  fillPlane.position.set(-3.8, 2.6, -1.6);
  fillPlane.rotation.set(0.2, 0.7, -0.08);
  envScene.add(fillPlane);

  const bouncePlane = new THREE.Mesh(
    new THREE.PlaneGeometry(4, 1.4),
    new THREE.MeshBasicMaterial({ color: 0x9c7a49, side: THREE.BackSide }),
  );
  bouncePlane.position.set(0, -4.5, 0);
  bouncePlane.rotation.set(1.5, 0, 0);
  envScene.add(bouncePlane);

  const envTexture = pmremGen.fromScene(envScene).texture;
  scene.environment = envTexture;
  pmremGen.dispose();

  /* ── Materials ──────────────────────────────────────────────── */
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x1a1510,
    metalness: 0.0,
    roughness: 0.04,
    transmission: 0.78,
    thickness: 1.6,
    ior: 1.52,
    envMapIntensity: 2.2,
    clearcoat: 0.6,
    clearcoatRoughness: 0.08,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.92,
  });

  const elixirMat = new THREE.MeshPhysicalMaterial({
    color: 0xb8894b,
    emissive: 0x3d2a0f,
    emissiveIntensity: 0.18,
    metalness: 0.0,
    roughness: 0.12,
    transmission: 0.55,
    thickness: 1.0,
    ior: 1.38,
    transparent: true,
    opacity: 0.88,
  });

  const capMat = new THREE.MeshPhysicalMaterial({
    color: 0xc8a46a,
    metalness: 0.88,
    roughness: 0.18,
    envMapIntensity: 2.6,
    clearcoat: 0.9,
    clearcoatRoughness: 0.06,
  });

  const capEdgeMat = new THREE.MeshPhysicalMaterial({
    color: 0xebd4ad,
    metalness: 0.95,
    roughness: 0.08,
    envMapIntensity: 3.0,
  });

  const collarMat = new THREE.MeshPhysicalMaterial({
    color: 0xb89057,
    metalness: 0.82,
    roughness: 0.22,
    envMapIntensity: 2.2,
  });

  const tubeMat = new THREE.MeshPhysicalMaterial({
    color: 0xebd4ad,
    metalness: 0.6,
    roughness: 0.5,
    transparent: true,
    opacity: 0.3,
  });

  /* ── Helper: Rounded Rectangle Shape ───────────────────────── */
  function roundedRectShape(w, h, r) {
    const s = new THREE.Shape();
    const x = -w / 2, y = -h / 2;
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

  /* ── Bottle Group ──────────────────────────────────────────── */
  const bottle = new THREE.Group();
  const seg = isMobile ? 10 : 22;
  const bev = isMobile ? 2 : 5;

  // Outer glass flacon
  const outerGeo = new THREE.ExtrudeGeometry(roundedRectShape(1.6, 2.2, 0.26), {
    depth: 1.14, bevelEnabled: true, bevelSize: 0.055,
    bevelThickness: 0.055, bevelSegments: bev, curveSegments: seg,
  });
  outerGeo.translate(0, 0, -0.57);
  bottle.add(new THREE.Mesh(outerGeo, glassMat));

  // Inner amber elixir chamber
  const innerGeo = new THREE.ExtrudeGeometry(roundedRectShape(1.38, 1.9, 0.2), {
    depth: 0.9, bevelEnabled: true, bevelSize: 0.03,
    bevelThickness: 0.03, bevelSegments: Math.max(2, bev - 2), curveSegments: Math.max(8, seg - 4),
  });
  innerGeo.translate(0, -0.1, -0.45);
  const elixirMesh = new THREE.Mesh(innerGeo, elixirMat);
  elixirMesh.position.y = 0.08;
  bottle.add(elixirMesh);

  // Dip tube
  const tubeMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.028, 0.028, 1.9, isMobile ? 6 : 10),
    tubeMat,
  );
  tubeMesh.position.set(0, 0.05, 0);
  bottle.add(tubeMesh);

  // Neck
  const neck = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.32, 0.3, seg),
    glassMat,
  );
  neck.position.y = 1.25;
  bottle.add(neck);

  // Collar
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.09, seg), collarMat);
  collar.position.y = 1.42;
  bottle.add(collar);

  const collarTop = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.3, 0.06, seg), collarMat);
  collarTop.position.y = 1.5;
  bottle.add(collarTop);

  // Cap
  const capGeo = new THREE.ExtrudeGeometry(roundedRectShape(1.26, 1.26, 0.18), {
    depth: 0.78, bevelEnabled: true, bevelSize: 0.045,
    bevelThickness: 0.045, bevelSegments: bev, curveSegments: seg,
  });
  capGeo.translate(0, 0, -0.39);
  const cap = new THREE.Mesh(capGeo, capMat);
  cap.position.y = 1.9;
  bottle.add(cap);

  // Cap bevel top highlight
  const capEdge = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.03, 1.26), capEdgeMat);
  capEdge.position.y = 2.3;
  bottle.add(capEdge);

  /* ── Front Label Plaque (canvas texture) ───────────────────── */
  const labelCanvas = document.createElement('canvas');
  labelCanvas.width = 512;
  labelCanvas.height = 512;
  const ctx = labelCanvas.getContext('2d');

  ctx.fillStyle = '#09090a';
  ctx.fillRect(0, 0, 512, 512);

  const grd = ctx.createLinearGradient(0, 0, 512, 512);
  grd.addColorStop(0, '#F0D9B5');
  grd.addColorStop(0.5, '#9C7A49');
  grd.addColorStop(1, '#E5C898');
  ctx.strokeStyle = grd;
  ctx.lineWidth = 6;
  ctx.strokeRect(14, 14, 484, 484);
  ctx.lineWidth = 2;
  ctx.strokeRect(26, 26, 460, 460);

  ctx.fillStyle = '#D4B483';
  ctx.font = '500 26px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('M A I S O N', 256, 108);

  ctx.fillStyle = '#F6F1EA';
  ctx.font = '300 102px Georgia, serif';
  ctx.fillText('ELORA', 256, 240);

  ctx.strokeStyle = 'rgba(212,180,131,0.55)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(170, 268);
  ctx.lineTo(342, 268);
  ctx.stroke();

  ctx.fillStyle = '#C9BFAE';
  ctx.font = '400 24px Arial, sans-serif';
  ctx.fillText('EXTRAIT DE PARFUM', 256, 320);

  ctx.fillStyle = '#A98653';
  ctx.font = '400 22px Arial, sans-serif';
  ctx.fillText('PARIS  ·  100 ML', 256, 376);

  ctx.fillStyle = '#695232';
  ctx.font = '400 18px Arial, sans-serif';
  ctx.fillText('N° 014', 256, 430);

  const labelTex = new THREE.CanvasTexture(labelCanvas);
  labelTex.colorSpace = THREE.SRGBColorSpace;
  const label = new THREE.Mesh(
    new THREE.PlaneGeometry(1.08, 1.12),
    new THREE.MeshPhysicalMaterial({ map: labelTex, metalness: 0.1, roughness: 0.5, transparent: true, opacity: 0.95, depthWrite: false }),
  );
  label.position.set(0, -0.06, 0.584);
  label.renderOrder = 1;
  bottle.add(label);

  /* ── Back batch stamp ──────────────────────────────────────── */
  const backCanvas = document.createElement('canvas');
  backCanvas.width = 320;
  backCanvas.height = 180;
  const bctx = backCanvas.getContext('2d');
  bctx.fillStyle = '#09090a';
  bctx.fillRect(0, 0, 320, 180);
  bctx.fillStyle = '#695232';
  bctx.font = '400 22px Arial, sans-serif';
  bctx.textAlign = 'center';
  bctx.fillText('BATCH N° 014', 160, 60);
  bctx.fillStyle = '#4a3a22';
  bctx.font = '400 18px Arial, sans-serif';
  bctx.fillText('GRASSE · FRANCE', 160, 95);
  bctx.fillText('32% EXTRAIT', 160, 125);
  bctx.fillText('PHTHALATE-FREE', 160, 155);
  const backTex = new THREE.CanvasTexture(backCanvas);
  backTex.colorSpace = THREE.SRGBColorSpace;
  const backLabel = new THREE.Mesh(
    new THREE.PlaneGeometry(0.88, 0.5),
    new THREE.MeshPhysicalMaterial({ map: backTex, transparent: true, opacity: 0.75, depthWrite: false }),
  );
  backLabel.position.set(0, -0.1, -0.584);
  backLabel.rotation.y = Math.PI;
  backLabel.renderOrder = 1;
  bottle.add(backLabel);

  bottle.position.y = -0.65;
  scene.add(bottle);

  /* ── Studio Lights ─────────────────────────────────────────── */
  scene.add(new THREE.AmbientLight(0xf5e4c3, 0.28));

  const keyLight = new THREE.DirectionalLight(0xf5e4c3, 2.8);
  keyLight.position.set(3.5, 4.5, 3.0);
  if (!isMobile) { keyLight.castShadow = true; keyLight.shadow.mapSize.set(512, 512); }
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xdde6ee, 0.8);
  fillLight.position.set(-4.0, 2.5, 2.0);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(0xead2aa, 1.4);
  rimLight.position.set(0, -1.5, -4.0);
  scene.add(rimLight);

  const topLight = new THREE.PointLight(0xebd4ad, 1.2, 8);
  topLight.position.set(0.2, 4.5, 1.5);
  scene.add(topLight);

  /* ── Pedestal Disc ─────────────────────────────────────────── */
  const disc = new THREE.Mesh(
    new THREE.CircleGeometry(0.95, isMobile ? 24 : 48),
    new THREE.MeshPhysicalMaterial({ color: 0xd4b483, metalness: 0.4, roughness: 0.6, transparent: true, opacity: 0.18 }),
  );
  disc.rotation.x = -Math.PI / 2;
  disc.position.y = -1.15;
  scene.add(disc);

  return { renderer, scene, camera, bottle };
}

export default function EloraBottle3D({ rotationDeg = 0, className = '' }) {
  const canvasRef = useRef(null);
  const stateRef = useRef(null);
  const rafRef = useRef(null);
  const currentRotRef = useRef((rotationDeg * Math.PI) / 180);
  const targetRef = useRef(rotationDeg);

  // Keep target in sync without remounting
  useEffect(() => {
    targetRef.current = rotationDeg;
  }, [rotationDeg]);

  const resize = useCallback(() => {
    const s = stateRef.current;
    const canvas = canvasRef.current;
    if (!s || !canvas) return;
    const w = canvas.clientWidth || 400;
    const h = canvas.clientHeight || 550;
    s.renderer.setSize(w, h);
    s.camera.aspect = w / h;
    s.camera.updateProjectionMatrix();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const isMobile = window.innerWidth < 768;

    stateRef.current = buildScene(canvas, isMobile);
    const { renderer, scene, camera, bottle } = stateRef.current;

    currentRotRef.current = (targetRef.current * Math.PI) / 180;
    bottle.rotation.y = currentRotRef.current;

    const render = () => {
      rafRef.current = requestAnimationFrame(render);
      const target = (targetRef.current * Math.PI) / 180;
      const diff = target - currentRotRef.current;
      // Normalize to shortest arc around circle
      const norm = ((diff + Math.PI) % (Math.PI * 2)) - Math.PI;
      currentRotRef.current += norm * 0.07;
      bottle.rotation.y = currentRotRef.current;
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
  }, []); // mount once

  return (
    <canvas
      ref={canvasRef}
      className={`elora-bottle-canvas ${className}`}
      aria-label="ELORA Extrait de Parfum – Interactive 360° flacon"
    />
  );
}
