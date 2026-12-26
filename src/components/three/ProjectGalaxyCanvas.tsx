import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  type PerformanceMode,
  type ProjectItem,
} from '../../data/portfolioData';
import { detectSoftwareWebGL, getRenderBudget, supportsWebGL } from '../../utils/portfolioLogic';

interface ProjectGalaxyCanvasProps {
  projects: ProjectItem[];
  selectedProjectId: string;
  onSelectProject: (project: ProjectItem) => void;
  performanceMode: PerformanceMode;
  reducedMotion: boolean;
}

export const ProjectGalaxyCanvas: React.FC<ProjectGalaxyCanvasProps> = ({
  projects,
  selectedProjectId,
  onSelectProject,
  performanceMode,
  reducedMotion,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [contextFailed, setContextFailed] = useState(false);
  const onSelectRef = useRef(onSelectProject);
  const selectedIdRef = useRef(selectedProjectId);
  const projectsRef = useRef(projects);
  const highlightUpdaterRef = useRef<(id: string) => void>(() => {});

  useEffect(() => {
    onSelectRef.current = onSelectProject;
  }, [onSelectProject]);

  useEffect(() => {
    projectsRef.current = projects;
  }, [projects]);

  useEffect(() => {
    selectedIdRef.current = selectedProjectId;
    highlightUpdaterRef.current(selectedProjectId);
  }, [selectedProjectId]);

  const budget = getRenderBudget(performanceMode, reducedMotion);
  const canRender3D = budget.useWebGL && !contextFailed && supportsWebGL();

  useEffect(() => {
    if (!canRender3D || !mountRef.current) return;
    const container = mountRef.current;
    const isSoftwareGl = detectSoftwareWebGL();
    const activeBudget = getRenderBudget(performanceMode, reducedMotion);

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
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, activeBudget.maxDpr)
    );
    renderer.setSize(container.clientWidth || 900, container.clientHeight || 480);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextFailed(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    const width = container.clientWidth || 900;
    const height = container.clientHeight || 480;
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 120);
    camera.position.set(0, 10.6, 19.8);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 8;
    controls.maxDistance = 26;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.target.set(0, 0, 0);

    // Warm/cool orbital lighting
    scene.add(new THREE.HemisphereLight(0x93c5fd, 0x1e1b4b, 0.9));
    const key = new THREE.DirectionalLight(0xfff4e0, 2.0);
    key.position.set(10, 12, 8);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x8b5cf6, 1.5);
    rim.position.set(-10, -4, -10);
    scene.add(rim);

    // Central Mallik Group Core node
    const coreGroup = new THREE.Group();
    const coreGeo = new THREE.SphereGeometry(0.95, 32, 24);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x111827,
      emissive: 0x2563eb,
      emissiveIntensity: 0.55,
      metalness: 0.8,
      roughness: 0.25,
    });
    coreGroup.add(new THREE.Mesh(coreGeo, coreMat));

    const coreRingGeo = new THREE.TorusGeometry(1.42, 0.03, 12, 64);
    const coreRingMat = new THREE.MeshStandardMaterial({
      color: 0x60a5fa,
      metalness: 0.9,
      roughness: 0.18,
      emissive: 0x3b82f6,
      emissiveIntensity: 0.65,
    });
    const coreRing = new THREE.Mesh(coreRingGeo, coreRingMat);
    coreRing.rotation.x = Math.PI * 0.45;
    coreGroup.add(coreRing);
    scene.add(coreGroup);

    // Sparse background starfield
    const starCount = Math.min(180, Math.max(60, activeBudget.particleCount));
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 18 + ((i * 29) % 18);
      const t = i * 2.39996;
      const y = ((i % 25) - 12) * 1.1;
      starPos[i * 3] = Math.cos(t) * r;
      starPos[i * 3 + 1] = y;
      starPos[i * 3 + 2] = Math.sin(t) * r;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0x9ca3af,
      size: 0.09,
      transparent: true,
      opacity: 0.55,
    });
    scene.add(new THREE.Points(starGeo, starMat));

    // Orbit tracks and composite project planets
    const clickableMeshes: THREE.Mesh[] = [];
    const planetEntries: Array<{
      project: ProjectItem;
      group: THREE.Group;
      ring: THREE.Mesh;
      sphereMat: THREE.MeshStandardMaterial;
      orbitRingMat: THREE.MeshBasicMaterial;
      angle: number;
    }> = [];

    const disposables: Array<{ dispose: () => void }> = [
      coreGeo,
      coreMat,
      coreRingGeo,
      coreRingMat,
      starGeo,
      starMat,
    ];

    projectsRef.current.forEach((project) => {
      const trackGeo = new THREE.RingGeometry(
        project.orbitRadius - 0.025,
        project.orbitRadius + 0.025,
        72
      );
      const trackMat = new THREE.MeshBasicMaterial({
        color: 0x64748b,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.25,
      });
      const track = new THREE.Mesh(trackGeo, trackMat);
      track.rotation.x = -Math.PI / 2;
      scene.add(track);
      disposables.push(trackGeo, trackMat);

      const group = new THREE.Group();
      const sphereGeo = new THREE.SphereGeometry(project.planetSize, 24, 18);
      const sphereMat = new THREE.MeshStandardMaterial({
        color: project.accentColor,
        emissive: project.accentColor,
        emissiveIntensity: 0.35,
        metalness: 0.45,
        roughness: 0.32,
      });
      const sphere = new THREE.Mesh(sphereGeo, sphereMat);
      sphere.userData = { projectId: project.id };
      group.add(sphere);

      const ringGeo = new THREE.TorusGeometry(project.planetSize * 1.65, 0.022, 8, 48);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.35,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI * 0.42;
      group.add(ring);

      // Larger invisible hit proxy for effortless mobile tapping
      const hitGeo = new THREE.SphereGeometry(project.planetSize * 1.8, 12, 10);
      const hitMat = new THREE.MeshBasicMaterial({ visible: false });
      const hitMesh = new THREE.Mesh(hitGeo, hitMat);
      hitMesh.userData = { projectId: project.id };
      group.add(hitMesh);
      clickableMeshes.push(hitMesh);

      const x = Math.cos(project.orbitOffset) * project.orbitRadius;
      const z = Math.sin(project.orbitOffset) * project.orbitRadius;
      group.position.set(x, 0, z);
      scene.add(group);

      disposables.push(sphereGeo, sphereMat, ringGeo, ringMat, hitGeo, hitMat);
      planetEntries.push({
        project,
        group,
        ring,
        sphereMat,
        orbitRingMat: trackMat,
        angle: project.orbitOffset,
      });
    });

    function updateHighlight(activeId: string) {
      for (const entry of planetEntries) {
        const isActive = entry.project.id === activeId;
        entry.sphereMat.emissiveIntensity = isActive ? 0.95 : 0.25;
        entry.orbitRingMat.color.set(isActive ? entry.project.accentColor : '#64748b');
        entry.orbitRingMat.opacity = isActive ? 0.72 : 0.22;
        entry.ring.scale.setScalar(isActive ? 1.25 : 1);
      }
      requestRender();
    }
    highlightUpdaterRef.current = updateHighlight;

    // Raycasting on pointer up without drag jitter
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };
    const onPointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        const id = hits[0].object.userData.projectId as string;
        const found = projectsRef.current.find((p) => p.id === id);
        if (found) {
          onSelectRef.current(found);
        }
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    let disposed = false;
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let prevTime = performance.now();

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
            frameId = window.setTimeout(cb, 100);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 120);
      }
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
        controls.update();
        renderer.render(scene, camera);
        const done = () => {
          renderBusy = false;
          if (renderDirty && !disposed) requestRender();
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    controls.addEventListener('change', requestRender);

    const resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth || 900;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(
        isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, activeBudget.maxDpr)
      );
      renderer.setSize(w, h);
      requestRender();
    });
    resizeObserver.observe(container);

    updateHighlight(selectedIdRef.current);

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - prevTime) / 1000, 0.1);
      prevTime = now;

      if (activeBudget.animateContinuously) {
        coreRing.rotation.z += dt * 0.35;
        for (const entry of planetEntries) {
          entry.angle += dt * entry.project.orbitSpeed * 0.35;
          entry.group.position.x = Math.cos(entry.angle) * entry.project.orbitRadius;
          entry.group.position.z = Math.sin(entry.angle) * entry.project.orbitRadius;
          entry.ring.rotation.z += dt * 0.5;
        }
      }
      controls.update();
      renderer.render(scene, camera);
      if (isSoftwareGl) {
        afterDraw(tick);
      } else if (activeBudget.animateContinuously) {
        frameId = window.requestAnimationFrame(tick);
      }
    }

    if (activeBudget.animateContinuously) {
      if (isSoftwareGl) {
        renderer.render(scene, camera);
        afterDraw(tick);
      } else {
        tick();
      }
    } else {
      requestRender();
    }

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.dispose();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      for (const d of disposables) d.dispose();
      envTarget.dispose();
      renderer.dispose();
    };
  }, [canRender3D, performanceMode, reducedMotion]);

  if (!canRender3D) {
    return (
      <div
        data-testid="galaxy-fallback"
        className="flex h-full w-full flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#0B0D14] p-6 text-center"
      >
        <p className="font-display text-lg font-medium text-white">
          3D Galaxy paused in 2D mode
        </p>
        <p className="mt-2 max-w-md text-sm text-[#9A9AA8]">
          Select any project directly from the accessible planetary index below or switch back to Balanced / Redmi 12 Saver mode.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      data-testid="galaxy-3d-canvas"
      role="region"
      aria-label="Interactive 3D project galaxy. Click or tap an orbiting planet to inspect a project."
      className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
    />
  );
};
