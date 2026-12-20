import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Layers, RotateCcw } from 'lucide-react';
import { VETNET_ARCH_NODES } from '../data/portfolioData';

export default function VetNetArch3D({ theme = 'dark' }) {
  const mountRef = useRef(null);
  const [activeId, setActiveId] = useState('express-edge');
  const [exploded, setExploded] = useState(false);
  const [resetTick, setResetTick] = useState(0);
  const [labels, setLabels] = useState([]);

  const activeRef = useRef(activeId);
  activeRef.current = activeId;
  const explodedRef = useRef(exploded);
  explodedRef.current = exploded;
  const themeRef = useRef(theme);
  themeRef.current = theme;

  const activeNode =
    VETNET_ARCH_NODES.find((n) => n.id === activeId) || VETNET_ARCH_NODES[1];

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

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
      38,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      100
    );
    camera.position.set(5.6, 3.8, 6.9);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 4.8;
    controls.maxDistance = 12;
    controls.maxPolarAngle = Math.PI * 0.58;
    controls.minPolarAngle = Math.PI * 0.16;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.4;

    // Warm studio light setup
    scene.add(new THREE.AmbientLight(0xfff7ed, 0.42));
    const dirA = new THREE.DirectionalLight(0xfff1dc, 2.0);
    dirA.position.set(5, 8, 5);
    dirA.castShadow = true;
    dirA.shadow.mapSize.width = 1024;
    dirA.shadow.mapSize.height = 1024;
    scene.add(dirA);

    const dirB = new THREE.DirectionalLight(0x6ee7b7, 1.1);
    dirB.position.set(-6, 3, -5);
    scene.add(dirB);

    // Subtle architectural drafting grid
    const grid = new THREE.GridHelper(10, 14, 0x3b3d3a, 0x242624);
    grid.position.y = -2.3;
    grid.material.transparent = true;
    grid.material.opacity = 0.35;
    scene.add(grid);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const interactables = [];
    const nodeGroups = {};
    const nodeAnchors = {};

    const createNodeGroup = (id, basePos) => {
      const g = new THREE.Group();
      g.position.copy(basePos);
      g.userData = { nodeId: id, basePos: basePos.clone() };
      rootGroup.add(g);
      nodeGroups[id] = g;
      return g;
    };

    const registerHitMesh = (mesh, id) => {
      mesh.userData.nodeId = id;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      interactables.push(mesh);
    };

    // 1. TOP LAYER: Student & Admin PWA (VetNet emerald glass slab)
    const pwaGroup = createNodeGroup('pwa-client', new THREE.Vector3(0, 1.55, 0));
    const pwaSlab = new THREE.Mesh(
      new THREE.BoxGeometry(2.85, 0.24, 1.85),
      new THREE.MeshPhysicalMaterial({
        color: 0x34a873,
        metalness: 0.1,
        roughness: 0.14,
        transmission: 0.65,
        ior: 1.48,
        thickness: 0.6,
        clearcoat: 0.9,
      })
    );
    pwaGroup.add(pwaSlab);
    registerHitMesh(pwaSlab, 'pwa-client');

    const uiBarMat = new THREE.MeshStandardMaterial({
      color: 0xd1fae5,
      roughness: 0.35,
      metalness: 0.2,
    });
    const uiBar1 = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.055, 0.26), uiBarMat);
    uiBar1.position.set(0, 0.15, -0.5);
    pwaGroup.add(uiBar1);
    const uiCard1 = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.06, 0.72), uiBarMat);
    uiCard1.position.set(-0.62, 0.15, 0.22);
    pwaGroup.add(uiCard1);
    const uiCard2 = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.06, 0.72), uiBarMat);
    uiCard2.position.set(0.62, 0.15, 0.22);
    pwaGroup.add(uiCard2);
    nodeAnchors['pwa-client'] = new THREE.Vector3(0, 0.44, 0);

    // 2. MIDDLE LAYER: Express API (Anodized charcoal + warm brass core)
    const apiGroup = createNodeGroup('express-edge', new THREE.Vector3(0, 0.1, 0));
    const apiPlate = new THREE.Mesh(
      new THREE.BoxGeometry(3.35, 0.3, 2.15),
      new THREE.MeshStandardMaterial({
        color: 0x2b2d2b,
        metalness: 0.72,
        roughness: 0.28,
      })
    );
    apiGroup.add(apiPlate);
    registerHitMesh(apiPlate, 'express-edge');

    const apiCoreRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.68, 0.055, 18, 48),
      new THREE.MeshStandardMaterial({
        color: 0xd4a373,
        metalness: 0.88,
        roughness: 0.2,
      })
    );
    apiCoreRing.rotation.x = Math.PI / 2;
    apiCoreRing.position.y = 0.2;
    apiGroup.add(apiCoreRing);
    registerHitMesh(apiCoreRing, 'express-edge');
    nodeAnchors['express-edge'] = new THREE.Vector3(1.85, 0.28, 0);

    // 3. BOTTOM LEFT: PostgreSQL (Slate-blue ceramic stacked cylinders)
    const pgGroup = createNodeGroup('postgres-neon', new THREE.Vector3(-2.0, -1.4, 0.55));
    const pgMat = new THREE.MeshStandardMaterial({
      color: 0x5b8fb9,
      metalness: 0.28,
      roughness: 0.28,
    });
    for (let i = 0; i < 3; i++) {
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.18, 36), pgMat);
      disc.position.y = (i - 1) * 0.28;
      pgGroup.add(disc);
      registerHitMesh(disc, 'postgres-neon');
    }
    nodeAnchors['postgres-neon'] = new THREE.Vector3(-0.1, 0.62, 0);

    // 4. BOTTOM CENTER-RIGHT: PDFKit Engine (Terracotta stacked plates)
    const pdfGroup = createNodeGroup('pdfkit-engine', new THREE.Vector3(0.35, -1.4, -1.05));
    const pdfMat = new THREE.MeshStandardMaterial({
      color: 0xc97b63,
      metalness: 0.22,
      roughness: 0.34,
    });
    for (let i = 0; i < 3; i++) {
      const sheet = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.08, 1.28), pdfMat);
      sheet.position.set(i * 0.08, (i - 1) * 0.2, i * -0.06);
      sheet.rotation.y = i * 0.12;
      pdfGroup.add(sheet);
      registerHitMesh(sheet, 'pdfkit-engine');
    }
    nodeAnchors['pdfkit-engine'] = new THREE.Vector3(0, 0.52, 0);

    // 5. BOTTOM RIGHT: OTP, Web Push & Sheets (Muted plum octahedron)
    const msgGroup = createNodeGroup('messaging-bridge', new THREE.Vector3(2.1, -1.4, 0.6));
    const msgMesh = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.66, 0),
      new THREE.MeshStandardMaterial({
        color: 0x9b87b5,
        metalness: 0.3,
        roughness: 0.24,
      })
    );
    msgGroup.add(msgMesh);
    registerHitMesh(msgMesh, 'messaging-bridge');
    nodeAnchors['messaging-bridge'] = new THREE.Vector3(0, 0.78, 0);

    // Subtle brass/slate connection lines with gentle traveling beads
    const connections = [
      ['pwa-client', 'express-edge', 0x34a873],
      ['express-edge', 'postgres-neon', 0x5b8fb9],
      ['express-edge', 'pdfkit-engine', 0xc97b63],
      ['express-edge', 'messaging-bridge', 0x9b87b5],
    ];

    const pipeGroup = new THREE.Group();
    rootGroup.add(pipeGroup);

    const pulseItems = connections.map(([fromId, toId, hex], idx) => {
      const pulse = new THREE.Mesh(
        new THREE.SphereGeometry(0.065, 16, 16),
        new THREE.MeshStandardMaterial({ color: hex, roughness: 0.2, metalness: 0.4 })
      );
      pipeGroup.add(pulse);

      const lineMat = new THREE.LineBasicMaterial({
        color: hex,
        transparent: true,
        opacity: 0.55,
      });
      const lineGeo = new THREE.BufferGeometry();
      const line = new THREE.Line(lineGeo, lineMat);
      pipeGroup.add(line);

      return { fromId, toId, pulse, line, lineGeo, offset: idx * 0.27 };
    });

    const raycaster = new THREE.Raycaster();
    const pointerDownPos = { x: 0, y: 0 };

    const onPointerDown = (e) => {
      pointerDownPos.x = e.clientX;
      pointerDownPos.y = e.clientY;
    };

    const onPointerUp = (e) => {
      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (dist > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      const ndc = new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      );
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(interactables, false);
      if (hits.length > 0 && hits[0].object.userData.nodeId) {
        setActiveId(hits[0].object.userData.nodeId);
      }
    };

    const onPointerMove = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const ndc = new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      );
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(interactables, false);
      renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointermove', onPointerMove);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    container.__resetCamera = () => {
      camera.position.set(5.6, 3.8, 6.9);
      controls.target.set(0, -0.1, 0);
      controls.update();
    };

    let rafId = 0;
    const clock = new THREE.Clock();
    const tmpVec = new THREE.Vector3();
    let frameTick = 0;

    const animate = () => {
      const t = clock.getElapsedTime();
      const exp = explodedRef.current;
      const curActive = activeRef.current;
      const isLight = themeRef.current === 'light';

      grid.material.opacity = isLight ? 0.2 : 0.35;

      Object.entries(nodeGroups).forEach(([id, group]) => {
        const base = group.userData.basePos;
        let targetY = base.y;
        let targetX = base.x;
        let targetZ = base.z;
        if (exp) {
          if (id === 'pwa-client') targetY += 0.72;
          if (id === 'express-edge') targetY += 0.1;
          if (id === 'postgres-neon' || id === 'pdfkit-engine' || id === 'messaging-bridge') {
            targetY -= 0.52;
            targetX *= 1.16;
            targetZ *= 1.16;
          }
        }
        const floatY = Math.sin(t * 1.1 + base.x) * 0.035;
        group.position.x += (targetX - group.position.x) * 0.08;
        group.position.y += (targetY + floatY - group.position.y) * 0.08;
        group.position.z += (targetZ - group.position.z) * 0.08;

        const targetScale = curActive === id ? 1.07 : 0.97;
        group.scale.x += (targetScale - group.scale.x) * 0.1;
        group.scale.y += (targetScale - group.scale.y) * 0.1;
        group.scale.z += (targetScale - group.scale.z) * 0.1;
      });

      msgMesh.rotation.y = t * 0.35;
      apiCoreRing.rotation.z = t * 0.3;

      pulseItems.forEach((item) => {
        const p1 = nodeGroups[item.fromId].position;
        const p2 = nodeGroups[item.toId].position;
        const mid = p1.clone().add(p2).multiplyScalar(0.5);
        mid.y += 0.32;
        const curve = new THREE.QuadraticBezierCurve3(p1.clone(), mid, p2.clone());
        item.lineGeo.setFromPoints(curve.getPoints(20));

        const u = (t * 0.36 + item.offset) % 1;
        curve.getPointAt(u, item.pulse.position);
      });

      controls.update();
      renderer.render(scene, camera);

      frameTick++;
      if (frameTick % 2 === 0) {
        const w = container.clientWidth;
        const h = Math.max(1, container.clientHeight);
        const nextLabels = VETNET_ARCH_NODES.map((n) => {
          const g = nodeGroups[n.id];
          const anchor = nodeAnchors[n.id];
          tmpVec.copy(g.position).add(anchor);
          tmpVec.project(camera);
          return {
            id: n.id,
            short: n.short,
            color: n.color,
            x: (tmpVec.x * 0.5 + 0.5) * w,
            y: (-tmpVec.y * 0.5 + 0.5) * h,
            visible: tmpVec.z < 1,
          };
        });
        setLabels(nextLabels);
      }

      rafId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      controls.dispose();
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  useEffect(() => {
    if (resetTick > 0 && mountRef.current && mountRef.current.__resetCamera) {
      mountRef.current.__resetCamera();
    }
  }, [resetTick]);

  return (
    <div className="arch3d-shell">
      <div className="arch3d-stage-wrap">
        <div className="arch3d-toolbar">
          <span className="arch3d-hint">Drag to rotate · Click any layer</span>
          <div className="arch3d-actions">
            <button
              type="button"
              className={`chip-btn ${exploded ? 'active' : ''}`}
              onClick={() => setExploded((v) => !v)}
            >
              <Layers size={14} />
              {exploded ? 'Stack layers' : 'Separate layers'}
            </button>
            <button
              type="button"
              className="chip-btn"
              onClick={() => setResetTick((v) => v + 1)}
              aria-label="Reset camera"
            >
              <RotateCcw size={14} /> Reset
            </button>
          </div>
        </div>

        <div className="arch3d-viewport" ref={mountRef}>
          {labels.map(
            (lbl) =>
              lbl.visible && (
                <button
                  key={lbl.id}
                  type="button"
                  onClick={() => setActiveId(lbl.id)}
                  className={`arch3d-tag ${activeId === lbl.id ? 'active' : ''}`}
                  style={{
                    transform: `translate(-50%, -100%) translate3d(${lbl.x}px, ${lbl.y}px, 0)`,
                    '--tag-color': lbl.color,
                  }}
                >
                  <span className="dot" />
                  {lbl.short}
                </button>
              )
          )}
        </div>

        <div className="arch3d-node-pills">
          {VETNET_ARCH_NODES.map((node) => (
            <button
              key={node.id}
              type="button"
              onClick={() => setActiveId(node.id)}
              className={`arch3d-pill ${activeId === node.id ? 'active' : ''}`}
              style={{ '--node-color': node.color }}
            >
              <span className="dot" />
              {node.short}
            </button>
          ))}
        </div>
      </div>

      <div className="arch3d-inspector">
        <div className="inspector-meta" style={{ '--node-color': activeNode.color }}>
          <span className="inspector-dot" />
          <span>{activeNode.layer}</span>
        </div>
        <h4>{activeNode.label}</h4>
        <p className="inspector-summary">{activeNode.summary}</p>
        <div className="tech-tags">
          {activeNode.tech.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <ul className="inspector-list">
          {activeNode.details.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
