import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

function createVetNetLaptopTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');

  // App background
  ctx.fillStyle = '#f6f8f6';
  ctx.fillRect(0, 0, 1024, 640);

  // Top VetNet Forest Green Header
  const grad = ctx.createLinearGradient(0, 0, 1024, 0);
  grad.addColorStop(0, '#133a2c');
  grad.addColorStop(1, '#1f5e47');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 94);

  // Logo badge
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(38, 22, 50, 50, 12);
  ctx.fill();
  ctx.fillStyle = '#133a2c';
  ctx.font = 'bold 24px Georgia, serif';
  ctx.fillText('VN', 46, 55);

  // Title
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 26px sans-serif';
  ctx.fillText('VetNet', 104, 48);
  ctx.fillStyle = '#b7e4c7';
  ctx.font = '15px sans-serif';
  ctx.fillText('Veterinary Science, Made Easier · Production PWA', 104, 71);

  // Top right pill
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.beginPath();
  ctx.roundRect(780, 28, 204, 38, 19);
  ctx.fill();
  ctx.fillStyle = '#e8f5e9';
  ctx.font = '600 14px monospace';
  ctx.fillText('vetnet-app.vercel.app', 798, 52);

  // Stat cards row
  const stats = [
    ['18', 'Subjects', 'B.V.Sc. & A.H.'],
    ['162', 'Chapters', 'Structured Notes'],
    ['741', 'Study Topics', 'PDFs & Diagrams'],
    ['2,043', 'Glossary Terms', 'Instant Lookup'],
  ];
  stats.forEach(([val, title, sub], i) => {
    const x = 38 + i * 242;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(x, 122, 222, 112, 14);
    ctx.fill();
    ctx.strokeStyle = '#dce5df';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#174e3b';
    ctx.font = 'bold 30px sans-serif';
    ctx.fillText(val, x + 20, 166);
    ctx.fillStyle = '#1e293b';
    ctx.font = '600 16px sans-serif';
    ctx.fillText(title, x + 20, 192);
    ctx.fillStyle = '#64748b';
    ctx.font = '13px sans-serif';
    ctx.fillText(sub, x + 20, 214);
  });

  // Left main study card
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(38, 258, 580, 344, 16);
  ctx.fill();
  ctx.strokeStyle = '#dce5df';
  ctx.stroke();

  ctx.fillStyle = '#174e3b';
  ctx.font = 'bold 14px monospace';
  ctx.fillText('UNIT 01 · VETERINARY ANATOMY', 64, 298);
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.fillText('Anatomical Planes & Directions', 64, 336);

  ctx.fillStyle = '#475569';
  ctx.font = '16px sans-serif';
  ctx.fillText('Structured notes, vector diagrams, and offline PDF packet ready.', 64, 368);

  // Diagram preview inside card
  ctx.fillStyle = '#edf5f0';
  ctx.beginPath();
  ctx.roundRect(64, 392, 528, 134, 12);
  ctx.fill();
  ctx.strokeStyle = '#2d6a4f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(110, 460);
  ctx.lineTo(540, 460);
  ctx.moveTo(325, 410);
  ctx.lineTo(325, 508);
  ctx.stroke();
  ctx.fillStyle = '#1b4332';
  ctx.font = '600 14px monospace';
  ctx.fillText('CRANIAL ◀──────────────┼──────────────▶ CAUDAL', 132, 450);
  ctx.fillText('DORSAL / VENTRAL AXIS', 238, 496);

  // Action pills inside card
  ctx.fillStyle = '#174e3b';
  ctx.beginPath();
  ctx.roundRect(64, 544, 180, 38, 10);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = '600 14px sans-serif';
  ctx.fillText('Open Topic PDF', 96, 568);

  ctx.fillStyle = '#e8f0eb';
  ctx.beginPath();
  ctx.roundRect(260, 544, 175, 38, 10);
  ctx.fill();
  ctx.fillStyle = '#174e3b';
  ctx.fillText('Practice 20 MCQs', 288, 568);

  // Right column: Backend & Auth status panel
  ctx.fillStyle = '#13241d';
  ctx.beginPath();
  ctx.roundRect(640, 258, 346, 344, 16);
  ctx.fill();

  ctx.fillStyle = '#86efac';
  ctx.font = 'bold 13px monospace';
  ctx.fillText('PRODUCTION STACK · NEON + EXPRESS', 666, 296);

  const rows = [
    ['Email OTP Auth', 'HMAC-SHA256 · 5m'],
    ['PostgreSQL Sync', '12 Tables · JSONB'],
    ['PDFKit + PDF.js', 'Canvas Streaming'],
    ['Offline Service Worker', 'sw.js Cached'],
    ['Search Console SEO', '762 Indexed URLs'],
    ['Automated Tests', '9 / 9 Passing'],
  ];
  rows.forEach(([k, v], idx) => {
    const y = 336 + idx * 42;
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    ctx.beginPath();
    ctx.roundRect(666, y - 22, 294, 34, 8);
    ctx.fill();
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '600 13px sans-serif';
    ctx.fillText(k, 678, y);
    ctx.fillStyle = '#6ee7b7';
    ctx.font = '12px monospace';
    ctx.fillText(v, 822, y);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function createVetNetPhoneTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#f6f8f6';
  ctx.fillRect(0, 0, 512, 1024);

  // Header
  ctx.fillStyle = '#133a2c';
  ctx.fillRect(0, 0, 512, 150);
  ctx.fillStyle = '#86efac';
  ctx.font = 'bold 18px monospace';
  ctx.fillText('OFFLINE PWA · CLINIC MODE', 42, 62);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText('VetNet Mobile', 42, 112);

  // Flashcard widget
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(34, 186, 444, 320, 26);
  ctx.fill();
  ctx.strokeStyle = '#d1ddd6';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = '#174e3b';
  ctx.font = 'bold 18px monospace';
  ctx.fillText('SPACED REPETITION · CARD 14/40', 64, 240);
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 30px Georgia, serif';
  ctx.fillText('Brachial Plexus', 64, 315);
  ctx.fillText('Nerve Supply', 64, 355);
  ctx.fillStyle = '#64748b';
  ctx.font = '20px sans-serif';
  ctx.fillText('Tap to reveal clinical origin &', 64, 415);
  ctx.fillText('forelimb innervation notes.', 64, 445);

  // Progress & Quiz cards
  const cards = [
    ['MCQ Mock Test', '40 Questions · Timed', '#174e3b'],
    ['Topic PDF Viewer', 'Cached for offline study', '#2d6a4f'],
    ['Case History Sheet', 'Clinical rotation template', '#334155'],
  ];
  cards.forEach(([title, sub, bg], i) => {
    const y = 542 + i * 140;
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.roundRect(34, y, 444, 114, 22);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText(title, 62, y + 52);
    ctx.fillStyle = 'rgba(255,255,255,0.78)';
    ctx.font = '18px sans-serif';
    ctx.fillText(sub, 62, y + 84);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export default function HeroScene3D({ theme = 'dark' }) {
  const containerRef = useRef(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();

    const camera = new THREE.PerspectiveCamera(
      34,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      100
    );
    camera.position.set(2.4, 2.15, 6.2);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.minPolarAngle = Math.PI * 0.2;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.target.set(0.15, 0.35, 0);

    // Warm studio lighting + real soft shadows
    scene.add(new THREE.AmbientLight(0xfff7ed, 0.45));

    const keyLight = new THREE.DirectionalLight(0xfff3e0, 2.1);
    keyLight.position.set(4.5, 6.5, 4.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 18;
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x6ee7b7, 1.15);
    rimLight.position.set(-5, 3, -4);
    scene.add(rimLight);

    // Matte studio pedestal / desk surface receiving shadows
    const deskGeo = new THREE.CylinderGeometry(3.15, 3.25, 0.16, 64);
    const deskMat = new THREE.MeshStandardMaterial({
      color: 0x1b1d1b,
      roughness: 0.72,
      metalness: 0.12,
    });
    const desk = new THREE.Mesh(deskGeo, deskMat);
    desk.position.set(0, -0.58, 0);
    desk.receiveShadow = true;
    scene.add(desk);

    // Subtle brass inlay ring around pedestal
    const inlayGeo = new THREE.TorusGeometry(3.12, 0.015, 16, 96);
    const inlayMat = new THREE.MeshStandardMaterial({
      color: 0xd4a373,
      metalness: 0.85,
      roughness: 0.25,
    });
    const inlay = new THREE.Mesh(inlayGeo, inlayMat);
    inlay.rotation.x = Math.PI / 2;
    inlay.position.y = -0.495;
    scene.add(inlay);

    const stage = new THREE.Group();
    scene.add(stage);

    // --- 1. SCULPTED 3D ANODIZED LAPTOP ---
    const laptop = new THREE.Group();
    laptop.position.set(-0.28, -0.45, 0.1);
    laptop.rotation.y = -0.22;
    stage.add(laptop);

    const aluminumMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      metalness: 0.84,
      roughness: 0.24,
    });
    const darkKeyMat = new THREE.MeshStandardMaterial({
      color: 0x1e2120,
      metalness: 0.35,
      roughness: 0.55,
    });

    // Base chassis
    const baseMesh = new THREE.Mesh(new THREE.BoxGeometry(2.75, 0.09, 1.85), aluminumMat);
    baseMesh.castShadow = true;
    baseMesh.receiveShadow = true;
    laptop.add(baseMesh);

    // Recessed keyboard well + trackpad
    const kbWell = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.015, 0.82), darkKeyMat);
    kbWell.position.set(0, 0.048, -0.25);
    laptop.add(kbWell);

    const trackpad = new THREE.Mesh(
      new THREE.BoxGeometry(0.86, 0.012, 0.54),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.72, roughness: 0.28 })
    );
    trackpad.position.set(0, 0.048, 0.5);
    laptop.add(trackpad);

    // Lid hinge & screen assembly
    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, 0.04, -0.9);
    lidPivot.rotation.x = -0.22; // tilted slightly open back
    laptop.add(lidPivot);

    const lidBack = new THREE.Mesh(new THREE.BoxGeometry(2.75, 1.78, 0.065), aluminumMat);
    lidBack.position.set(0, 0.89, 0);
    lidBack.castShadow = true;
    lidPivot.add(lidBack);

    const bezel = new THREE.Mesh(new THREE.BoxGeometry(2.64, 1.67, 0.02), darkKeyMat);
    bezel.position.set(0, 0.89, 0.028);
    lidPivot.add(bezel);

    const laptopTex = createVetNetLaptopTexture();
    const laptopScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(2.5, 1.56),
      new THREE.MeshStandardMaterial({
        map: laptopTex,
        emissiveMap: laptopTex,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0.38,
        roughness: 0.14,
        metalness: 0.05,
      })
    );
    laptopScreen.position.set(0, 0.89, 0.04);
    lidPivot.add(laptopScreen);

    // --- 2. SCULPTED 3D SMARTPHONE (FLOATING BESIDE LAPTOP) ---
    const phone = new THREE.Group();
    phone.position.set(1.55, 0.52, 0.65);
    phone.rotation.set(-0.14, -0.45, -0.06);
    stage.add(phone);

    const phoneBodyMat = new THREE.MeshStandardMaterial({
      color: 0x262a28,
      metalness: 0.82,
      roughness: 0.22,
    });
    const phoneBody = new THREE.Mesh(new THREE.BoxGeometry(0.76, 1.52, 0.075), phoneBodyMat);
    phoneBody.castShadow = true;
    phone.add(phoneBody);

    const phoneTex = createVetNetPhoneTexture();
    const phoneScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.68, 1.42),
      new THREE.MeshStandardMaterial({
        map: phoneTex,
        emissiveMap: phoneTex,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0.42,
        roughness: 0.12,
      })
    );
    phoneScreen.position.z = 0.04;
    phone.add(phoneScreen);

    // --- 3. TACTILE ARCHITECTURAL GLASS BLOCKS (SUBTLE 3D DEPTH) ---
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x34a873,
      metalness: 0.05,
      roughness: 0.08,
      transmission: 0.78,
      ior: 1.5,
      thickness: 0.8,
      clearcoat: 1,
    });
    const glassPrism = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.42), glassMat);
    glassPrism.position.set(-1.82, -0.18, 0.92);
    glassPrism.rotation.set(0.25, 0.6, 0.15);
    glassPrism.castShadow = true;
    stage.add(glassPrism);

    const brassSphere = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 32, 32),
      new THREE.MeshStandardMaterial({ color: 0xd4a373, metalness: 0.9, roughness: 0.18 })
    );
    brassSphere.position.set(-1.42, -0.32, 1.32);
    brassSphere.castShadow = true;
    stage.add(brassSphere);

    const syncTheme = () => {
      const isLight = themeRef.current === 'light';
      deskMat.color.setHex(isLight ? 0xe5dfd3 : 0x1b1d1b);
      renderer.toneMappingExposure = isLight ? 1.02 : 1.1;
    };
    syncTheme();

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderLoop = () => {
      const t = clock.getElapsedTime();
      syncTheme();

      if (!reduceMotion) {
        stage.rotation.y = Math.sin(t * 0.35) * 0.09;
        phone.position.y = 0.52 + Math.sin(t * 1.4) * 0.055;
        glassPrism.position.y = -0.14 + Math.cos(t * 1.1) * 0.035;
        glassPrism.rotation.y = 0.6 + t * 0.18;
      }

      controls.update();
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(renderLoop);
    };

    renderLoop();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      controls.dispose();
      laptopTex.dispose();
      phoneTex.dispose();
      deskGeo.dispose();
      deskMat.dispose();
      inlayGeo.dispose();
      inlayMat.dispose();
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="hero-stage-card">
      <div className="hero-stage-viewport" ref={containerRef} />
      <div className="hero-stage-caption">
        <span>VetNet · Live Production UI (3D Studio Render)</span>
        <span>Drag to rotate</span>
      </div>
    </div>
  );
}
