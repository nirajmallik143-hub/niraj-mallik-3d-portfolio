import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { GENERATED_MEDIA, type PerformanceMode } from '../../data/portfolioData';
import { detectSoftwareWebGL, getRenderBudget, supportsWebGL } from '../../utils/portfolioLogic';

interface HeroPlanetCanvasProps {
  performanceMode: PerformanceMode;
  reducedMotion: boolean;
}

function createPlanetSurfaceTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0e1018';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle longitude/latitude grid
    ctx.strokeStyle = 'rgba(139, 156, 200, 0.14)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= 512; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 256);
      ctx.stroke();
    }
    for (let y = 0; y <= 256; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }

    // Minimalist continent-like data clusters
    const clusters = [
      { cx: 110, cy: 96, r: 44, c: 'rgba(59,130,246,0.22)' },
      { cx: 260, cy: 84, r: 58, c: 'rgba(139,92,246,0.20)' },
      { cx: 360, cy: 108, r: 48, c: 'rgba(96,165,250,0.28)' },
      { cx: 185, cy: 168, r: 34, c: 'rgba(59,130,246,0.16)' },
    ];
    for (const cl of clusters) {
      const grad = ctx.createRadialGradient(cl.cx, cl.cy, 4, cl.cx, cl.cy, cl.r);
      grad.addColorStop(0, cl.c);
      grad.addColorStop(1, 'rgba(14,16,24,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cl.cx, cl.cy, cl.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Sparse city/node dots
    for (let i = 0; i < 120; i++) {
      const px = (i * 97 + 23) % 512;
      const py = 28 + ((i * 53 + 17) % 200);
      ctx.fillStyle = i % 3 === 0 ? 'rgba(167,139,250,0.75)' : 'rgba(96,165,250,0.65)';
      ctx.fillRect(px, py, 2, 2);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

export const HeroPlanetCanvas: React.FC<HeroPlanetCanvasProps> = ({
  performanceMode,
  reducedMotion,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [contextFailed, setContextFailed] = useState(false);
  const budgetRef = useRef(getRenderBudget(performanceMode, reducedMotion));
  const modeRef = useRef({ performanceMode, reducedMotion });

  useEffect(() => {
    budgetRef.current = getRenderBudget(performanceMode, reducedMotion);
    modeRef.current = { performanceMode, reducedMotion };
  }, [performanceMode, reducedMotion]);

  const budget = getRenderBudget(performanceMode, reducedMotion);
  const canRender3D = budget.useWebGL && !contextFailed && supportsWebGL();

  useEffect(() => {
    if (!canRender3D || !mountRef.current) return;
    const container = mountRef.current;
    const isSoftwareGl = detectSoftwareWebGL();
    const initialBudget = budgetRef.current;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setContextFailed(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, initialBudget.maxDpr)
    );
    renderer.setSize(container.clientWidth || 640, container.clientHeight || 520);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextFailed(true);
    };
    const onContextRestored = () => setContextFailed(false);
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 520;
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.55, 7.6);

    // Warm/cool studio lighting contrast
    const hemi = new THREE.HemisphereLight(0x93c5fd, 0x1e1b4b, 0.85);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff4e0, 1.65);
    keyLight.position.set(6, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x8b5cf6, 1.7);
    rimLight.position.set(-6, -2, -5);
    scene.add(rimLight);

    const blueFill = new THREE.PointLight(0x3b82f6, 2.4, 20);
    blueFill.position.set(-3.5, 2.2, 4);
    scene.add(blueFill);

    // Composite digital planet assembly
    const planetGroup = new THREE.Group();
    scene.add(planetGroup);

    const surfaceTex = createPlanetSurfaceTexture();
    surfaceTex.anisotropy = renderer.capabilities.getMaxAnisotropy();

    const coreGeo = new THREE.SphereGeometry(1.42, 40, 28);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      map: surfaceTex,
      roughness: 0.62,
      metalness: 0.28,
      clearcoat: 0.14,
      clearcoatRoughness: 0.45,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    planetGroup.add(coreMesh);

    // Geodesic wireframe shell
    const cageGeo = new THREE.IcosahedronGeometry(1.52, 2);
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0x60a5fa,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    planetGroup.add(cageMesh);

    // Polar axis rod and end caps
    const axisGeo = new THREE.CylinderGeometry(0.015, 0.015, 3.6, 8);
    const metalMat = new THREE.MeshStandardMaterial({
      color: 0xd4d8e8,
      metalness: 0.9,
      roughness: 0.2,
    });
    const axisMesh = new THREE.Mesh(axisGeo, metalMat);
    planetGroup.add(axisMesh);

    const capGeo = new THREE.OctahedronGeometry(0.075, 0);
    const topCap = new THREE.Mesh(capGeo, metalMat);
    topCap.position.y = 1.84;
    const botCap = new THREE.Mesh(capGeo, metalMat);
    botCap.position.y = -1.84;
    planetGroup.add(topCap, botCap);

    // Concentric orbital rings
    const ring1Geo = new THREE.TorusGeometry(2.15, 0.018, 12, 96);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.7,
      metalness: 0.85,
      roughness: 0.22,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(Math.PI * 0.42, 0.28, 0);
    planetGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.58, 0.012, 10, 96);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      emissive: 0x5b21b6,
      emissiveIntensity: 0.55,
      metalness: 0.8,
      roughness: 0.28,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(Math.PI * 0.58, -0.45, 0.3);
    planetGroup.add(ring2);

    const ring3Geo = new THREE.TorusGeometry(1.92, 0.008, 8, 80);
    const ring3Mat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.92,
      roughness: 0.16,
      transparent: true,
      opacity: 0.55,
    });
    const ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
    ring3.rotation.set(Math.PI * 0.22, 0.9, 0.1);
    planetGroup.add(ring3);

    // Satellite nodes riding on rings
    const satGeo = new THREE.SphereGeometry(0.085, 16, 12);
    const sat1Mat = new THREE.MeshStandardMaterial({
      color: 0x93c5fd,
      emissive: 0x3b82f6,
      emissiveIntensity: 0.9,
      roughness: 0.2,
      metalness: 0.4,
    });
    const sat2Mat = new THREE.MeshStandardMaterial({
      color: 0xc4b5fd,
      emissive: 0x8b5cf6,
      emissiveIntensity: 0.85,
      roughness: 0.22,
      metalness: 0.4,
    });
    const sat1 = new THREE.Mesh(satGeo, sat1Mat);
    sat1.position.set(2.15, 0, 0);
    ring1.add(sat1);

    const sat2 = new THREE.Mesh(satGeo, sat2Mat);
    sat2.position.set(-2.58, 0, 0);
    ring2.add(sat2);

    // Technology particle halo
    const particleCount = initialBudget.particleCount;
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);
    const cBlue = new THREE.Color(0x60a5fa);
    const cViolet = new THREE.Color(0xa78bfa);
    const cWhite = new THREE.Color(0xe5e7eb);

    for (let i = 0; i < particleCount; i++) {
      const phi = Math.acos(1 - 2 * ((i * 0.6180339) % 1));
      const theta = Math.PI * 2 * ((i * 1.3247179) % 1);
      const radius = 2.75 + ((i * 37) % 100) / 40;
      pPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pPositions[i * 3 + 1] = radius * Math.cos(phi) * 0.72;
      pPositions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);

      const pick = i % 3 === 0 ? cBlue : i % 3 === 1 ? cViolet : cWhite;
      pColors[i * 3] = pick.r;
      pColors[i * 3 + 1] = pick.g;
      pColors[i * 3 + 2] = pick.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Subtle pointer tilt (zero GC helpers)
    let targetRotX = 0.14;
    let targetRotY = -0.35;
    let userDragX = 0;
    let userDragY = 0;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        userDragY += dx * 0.008;
        userDragX = THREE.MathUtils.clamp(userDragX + dy * 0.006, -0.7, 0.7);
      } else {
        const rect = container.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
        const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
        targetRotY = nx * 0.25;
        targetRotX = ny * 0.18 + 0.12;
      }
      if (!budgetRef.current.animateContinuously) {
        requestRender();
      }
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(
        isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, budgetRef.current.maxDpr)
      );
      renderer.setSize(w, h);
      if (!budgetRef.current.animateContinuously) {
        requestRender();
      }
    });
    resizeObserver.observe(container);

    let frameId = 0;
    let disposed = false;
    let prevTime = performance.now();
    let elapsed = 0;

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 90);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 120);
      }
    }

    let renderBusy = false;
    let renderDirty = false;
    function applyFrame(dt: number) {
      elapsed += dt;
      coreMesh.rotation.y += dt * 0.16;
      cageMesh.rotation.y -= dt * 0.08;
      ring1.rotation.z += dt * 0.28;
      ring2.rotation.z -= dt * 0.2;
      ring3.rotation.y += dt * 0.12;
      particles.rotation.y += dt * 0.035;

      planetGroup.rotation.x = THREE.MathUtils.damp(
        planetGroup.rotation.x,
        targetRotX + userDragX,
        4,
        Math.max(dt, 0.016)
      );
      planetGroup.rotation.y = THREE.MathUtils.damp(
        planetGroup.rotation.y,
        targetRotY + userDragY + elapsed * 0.04,
        4,
        Math.max(dt, 0.016)
      );
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = window.requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        applyFrame(0.016);
        renderer.render(scene, camera);
        const done = () => {
          renderBusy = false;
          if (renderDirty && !disposed) requestRender();
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - prevTime) / 1000, 0.1);
      prevTime = now;

      if (budgetRef.current.animateContinuously) {
        applyFrame(dt);
      }
      renderer.render(scene, camera);

      if (!budgetRef.current.animateContinuously) {
        return;
      }
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    }

    // Initial frame
    if (isSoftwareGl) {
      applyFrame(0.4);
      renderer.render(scene, camera);
      if (budgetRef.current.animateContinuously) {
        afterDraw(tick);
      }
    } else {
      tick();
    }

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      coreGeo.dispose();
      coreMat.dispose();
      surfaceTex.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      axisGeo.dispose();
      metalMat.dispose();
      capGeo.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      ring3Geo.dispose();
      ring3Mat.dispose();
      satGeo.dispose();
      sat1Mat.dispose();
      sat2Mat.dispose();
      pGeo.dispose();
      pMat.dispose();
      envTarget.dispose();
      renderer.dispose();
    };
  }, [canRender3D, performanceMode]);

  if (!canRender3D) {
    return (
      <div
        data-testid="hero-planet-fallback"
        className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-[#0B0B11]"
      >
        <img
          src={GENERATED_MEDIA.planetaryInterfaceImg}
          alt="Digital planet encircled by orbital telemetry rings"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-90"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07070A]/75 via-transparent to-transparent" />
        <p className="absolute bottom-4 left-4 text-xs text-[#9A9AA8]">
          2D fallback visual active
        </p>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      data-testid="hero-planet-canvas"
      role="img"
      aria-label="Interactive 3D digital planet with orbital rings representing Niraj Mallik's developer universe. Drag to rotate."
      className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
    />
  );
};
