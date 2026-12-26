import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  GENERATED_MEDIA,
  type PerformanceMode,
  type PipelineStage,
} from '../../data/portfolioData';
import { detectSoftwareWebGL, getRenderBudget, supportsWebGL } from '../../utils/portfolioLogic';

interface RedmiStudioCanvasProps {
  activeStage: PipelineStage;
  performanceMode: PerformanceMode;
  reducedMotion: boolean;
  resetTrigger: number;
}

function drawPhoneScreen(canvas: HTMLCanvasElement, stage: PipelineStage) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;

  // Deep slate screen gradient
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#090b12');
  grad.addColorStop(0.55, '#0f1426');
  grad.addColorStop(1, '#110f1f');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Top status strip
  ctx.fillStyle = 'rgba(244,244,246,0.65)';
  ctx.font = '600 18px "JetBrains Mono", monospace';
  ctx.fillText('REDMI 12', 30, 44);
  ctx.textAlign = 'right';
  ctx.fillText('ANDROID 13', w - 30, 44);
  ctx.textAlign = 'left';

  // Camera punch-hole bezel hint
  ctx.fillStyle = '#030305';
  ctx.beginPath();
  ctx.arc(w / 2, 38, 10, 0, Math.PI * 2);
  ctx.fill();

  // Divider line
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(30, 72);
  ctx.lineTo(w - 30, 72);
  ctx.stroke();

  // Step number & label
  ctx.fillStyle = '#60A5FA';
  ctx.font = '500 22px "JetBrains Mono", monospace';
  ctx.fillText(`STAGE ${stage.step} / 08`, 30, 128);

  ctx.fillStyle = '#F4F4F6';
  ctx.font = '700 58px "Archivo", sans-serif';
  ctx.fillText(stage.label, 30, 200);

  // Tool name
  ctx.fillStyle = '#A78BFA';
  ctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(stage.mobileTool, 30, 248);

  // Terminal / build card inside phone display
  ctx.fillStyle = 'rgba(255,255,255,0.05)';
  ctx.strokeStyle = 'rgba(59,130,246,0.45)';
  ctx.lineWidth = 2;
  roundRect(ctx, 28, 296, w - 56, 210, 18);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#93C5FD';
  ctx.font = '500 18px "JetBrains Mono", monospace';
  ctx.fillText(stage.screenLine1, 46, 354, w - 92);

  ctx.fillStyle = '#E4E4EA';
  ctx.font = '400 18px "JetBrains Mono", monospace';
  ctx.fillText(stage.screenLine2, 46, 412, w - 92);

  ctx.fillStyle = '#A1A1B5';
  ctx.font = '400 16px "JetBrains Mono", monospace';
  ctx.fillText(stage.screenLine3, 46, 462, w - 92);

  // Progress bar across bottom
  const stepNum = parseInt(stage.step, 10) || 1;
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  roundRect(ctx, 30, 560, w - 60, 10, 5);
  ctx.fill();

  const pGrad = ctx.createLinearGradient(30, 0, w - 30, 0);
  pGrad.addColorStop(0, '#3B82F6');
  pGrad.addColorStop(1, '#8B5CF6');
  ctx.fillStyle = pGrad;
  roundRect(ctx, 30, 560, ((w - 60) * stepNum) / 8, 10, 5);
  ctx.fill();

  // Footer motto
  ctx.fillStyle = 'rgba(244,244,246,0.55)';
  ctx.font = '500 18px "JetBrains Mono", monospace';
  ctx.fillText('MODEL 23077RABDC', 30, h - 78);
  ctx.fillStyle = '#F4F4F6';
  ctx.font = '600 22px "Archivo", sans-serif';
  ctx.fillText('THINK = DO.', 30, h - 42);
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function createRoundedPhoneShape(width: number, height: number, radius: number): THREE.Shape {
  const s = new THREE.Shape();
  const hw = width / 2;
  const hh = height / 2;
  s.moveTo(-hw + radius, -hh);
  s.lineTo(hw - radius, -hh);
  s.quadraticCurveTo(hw, -hh, hw, -hh + radius);
  s.lineTo(hw, hh - radius);
  s.quadraticCurveTo(hw, hh, hw - radius, hh);
  s.lineTo(-hw + radius, hh);
  s.quadraticCurveTo(-hw, hh, -hw, hh - radius);
  s.lineTo(-hw, -hh + radius);
  s.quadraticCurveTo(-hw, -hh, -hw + radius, -hh);
  return s;
}

export const RedmiStudioCanvas: React.FC<RedmiStudioCanvasProps> = ({
  activeStage,
  performanceMode,
  reducedMotion,
  resetTrigger,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const screenCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const screenTextureRef = useRef<THREE.CanvasTexture | null>(null);
  const requestRenderRef = useRef<() => void>(() => {});
  const resetViewRef = useRef<() => void>(() => {});
  const [contextFailed, setContextFailed] = useState(false);

  const budget = getRenderBudget(performanceMode, reducedMotion);
  const canRender3D = budget.useWebGL && !contextFailed && supportsWebGL();

  // Update screen CanvasTexture whenever active stage changes (no WebGL teardown)
  useEffect(() => {
    if (screenCanvasRef.current && screenTextureRef.current) {
      drawPhoneScreen(screenCanvasRef.current, activeStage);
      screenTextureRef.current.needsUpdate = true;
      requestRenderRef.current();
    }
  }, [activeStage]);

  useEffect(() => {
    if (resetTrigger > 0) {
      resetViewRef.current();
    }
  }, [resetTrigger]);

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
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, activeBudget.maxDpr)
    );
    renderer.setSize(container.clientWidth || 520, container.clientHeight || 480);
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

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 480;
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 60);
    camera.position.set(2.1, 0.55, 7.1);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.minDistance = 4.2;
    controls.maxDistance = 10.5;
    controls.target.set(0, -0.05, 0);

    // Three-point warm/cool studio rig
    const hemi = new THREE.HemisphereLight(0xa5b4fc, 0x0f172a, 0.9);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xfff5e6, 2.3);
    key.position.set(4.5, 5, 5.5);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0x3b82f6, 2.1);
    rim.position.set(-4.5, 2.5, -4);
    scene.add(rim);

    const violetBack = new THREE.DirectionalLight(0x8b5cf6, 1.2);
    violetBack.position.set(2, -3, -4);
    scene.add(violetBack);

    // Composite Xiaomi Redmi 12 (23077RABDC) smartphone group
    const phoneGroup = new THREE.Group();
    phoneGroup.rotation.set(-0.08, -0.32, 0.04);
    scene.add(phoneGroup);

    const phoneW = 1.68;
    const phoneH = 3.46;
    const chassisShape = createRoundedPhoneShape(phoneW, phoneH, 0.16);
    const chassisGeo = new THREE.ExtrudeGeometry(chassisShape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.025,
      bevelThickness: 0.025,
    });
    chassisGeo.center();
    const chassisMat = new THREE.MeshStandardMaterial({
      color: 0x1b1e29,
      metalness: 0.85,
      roughness: 0.28,
    });
    const chassis = new THREE.Mesh(chassisGeo, chassisMat);
    phoneGroup.add(chassis);

    // Matte obsidian rear glass backplate
    const backShape = createRoundedPhoneShape(phoneW - 0.08, phoneH - 0.08, 0.13);
    const backGeo = new THREE.ShapeGeometry(backShape);
    const backMat = new THREE.MeshStandardMaterial({
      color: 0x10131b,
      roughness: 0.65,
      metalness: 0.25,
    });
    const backPlate = new THREE.Mesh(backGeo, backMat);
    backPlate.position.z = -0.097;
    backPlate.rotation.y = Math.PI;
    phoneGroup.add(backPlate);

    // Front screen texture (live stage display)
    const screenCanvas = document.createElement('canvas');
    screenCanvas.width = 384;
    screenCanvas.height = 768;
    drawPhoneScreen(screenCanvas, activeStage);
    screenCanvasRef.current = screenCanvas;

    const screenTex = new THREE.CanvasTexture(screenCanvas);
    screenTex.colorSpace = THREE.SRGBColorSpace;
    screenTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    screenTextureRef.current = screenTex;

    const screenGeo = new THREE.PlaneGeometry(phoneW - 0.14, phoneH - 0.18);
    const screenMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      map: screenTex,
      emissive: 0xffffff,
      emissiveMap: screenTex,
      emissiveIntensity: 0.55,
      roughness: 0.12,
      metalness: 0.05,
      clearcoat: 0.9,
      clearcoatRoughness: 0.08,
    });
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.z = 0.099;
    phoneGroup.add(screenMesh);

    // Triple rear camera lenses (signature Redmi 12 staggered triangular layout)
    const ringGeo = new THREE.CylinderGeometry(0.185, 0.185, 0.055, 24);
    const lensGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.06, 20);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x9ca3b8,
      metalness: 0.92,
      roughness: 0.2,
    });
    const lensMat = new THREE.MeshPhysicalMaterial({
      color: 0x050814,
      metalness: 0.1,
      roughness: 0.05,
      clearcoat: 1,
    });

    const camPositions: Array<[number, number, number]> = [
      [0.44, 1.18, 1],
      [0.44, 0.72, 1],
      [0.06, 0.95, 0.78],
    ];
    for (const [cx, cy, sc] of camPositions) {
      const bezel = new THREE.Mesh(ringGeo, ringMat);
      bezel.rotation.x = Math.PI / 2;
      bezel.position.set(cx, cy, -0.115);
      bezel.scale.setScalar(sc);
      const glass = new THREE.Mesh(lensGeo, lensMat);
      glass.rotation.x = Math.PI / 2;
      glass.position.set(cx, cy, -0.12);
      glass.scale.setScalar(sc);
      phoneGroup.add(bezel, glass);
    }

    // Flash diode
    const flashGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.04, 14);
    const flashMat = new THREE.MeshStandardMaterial({
      color: 0xfff8dc,
      emissive: 0xfef3c7,
      emissiveIntensity: 0.3,
      roughness: 0.25,
    });
    const flash = new THREE.Mesh(flashGeo, flashMat);
    flash.rotation.x = Math.PI / 2;
    flash.position.set(0.06, 1.24, -0.11);
    phoneGroup.add(flash);

    // Side power button & volume rocker
    const sideBtnGeo = new THREE.BoxGeometry(0.035, 0.28, 0.045);
    const powerBtn = new THREE.Mesh(sideBtnGeo, ringMat);
    powerBtn.position.set(phoneW / 2 + 0.03, 0.42, 0);
    const volBtnGeo = new THREE.BoxGeometry(0.035, 0.54, 0.045);
    const volBtn = new THREE.Mesh(volBtnGeo, ringMat);
    volBtn.position.set(phoneW / 2 + 0.03, 0.96, 0);
    phoneGroup.add(powerBtn, volBtn);

    // Subtle orbital stage ring around smartphone base
    const haloGeo = new THREE.TorusGeometry(2.1, 0.012, 8, 84);
    const haloMat = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.45,
      roughness: 0.25,
      metalness: 0.85,
      transparent: true,
      opacity: 0.7,
    });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    halo.rotation.x = Math.PI / 2;
    halo.position.y = -2.02;
    scene.add(halo);

    // Contact shadow disc
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 128;
    shadowCanvas.height = 128;
    const sCtx = shadowCanvas.getContext('2d');
    if (sCtx) {
      const sg = sCtx.createRadialGradient(64, 64, 4, 64, 64, 62);
      sg.addColorStop(0, 'rgba(0,0,0,0.6)');
      sg.addColorStop(1, 'rgba(0,0,0,0)');
      sCtx.fillStyle = sg;
      sCtx.fillRect(0, 0, 128, 128);
    }
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const shadowGeo = new THREE.CircleGeometry(1.9, 32);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.55,
    });
    const shadowDisc = new THREE.Mesh(shadowGeo, shadowMat);
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.y = -2.04;
    scene.add(shadowDisc);

    let disposed = false;
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let animatingReset = false;

    const targetCamPos = new THREE.Vector3(2.1, 0.55, 7.1);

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
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 100);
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
        if (animatingReset) {
          camera.position.lerp(targetCamPos, 0.14);
          controls.target.lerp(new THREE.Vector3(0, 0, 0), 0.14);
          if (camera.position.distanceTo(targetCamPos) < 0.03) {
            animatingReset = false;
          } else {
            renderDirty = true;
          }
        }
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

    requestRenderRef.current = requestRender;
    resetViewRef.current = () => {
      animatingReset = true;
      requestRender();
    };

    controls.addEventListener('start', () => {
      animatingReset = false;
    });
    controls.addEventListener('change', requestRender);

    const resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth || 520;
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

    // Render initial frame on demand
    requestRender();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);

      chassisGeo.dispose();
      chassisMat.dispose();
      backGeo.dispose();
      backMat.dispose();
      screenGeo.dispose();
      screenMat.dispose();
      screenTex.dispose();
      ringGeo.dispose();
      lensGeo.dispose();
      ringMat.dispose();
      lensMat.dispose();
      flashGeo.dispose();
      flashMat.dispose();
      sideBtnGeo.dispose();
      volBtnGeo.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
      shadowTex.dispose();
      envTarget.dispose();
      renderer.dispose();
      screenTextureRef.current = null;
      screenCanvasRef.current = null;
    };
    // Intentionally initialize renderer once per mode/capability toggle
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canRender3D, performanceMode]);

  if (!canRender3D) {
    return (
      <div
        data-testid="redmi-fallback"
        className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#0E1018] p-6"
      >
        <img
          src={GENERATED_MEDIA.redmiWorkspaceImg}
          alt="Smartphone development workspace on dark stone desk"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090B12] via-[#090B12]/70 to-transparent" />
        <div className="relative z-10 flex items-center justify-between text-xs text-[#9A9AA8]">
          <span className="font-mono-data">Xiaomi Redmi 12 · 23077RABDC</span>
          <span>2D Mode</span>
        </div>
        <div className="relative z-10 rounded-2xl border border-[#3B82F6]/30 bg-[#0B0D14]/90 p-5">
          <p className="font-mono-data text-xs text-[#60A5FA]">Stage {activeStage.step} / 08</p>
          <h4 className="mt-1 font-display text-2xl font-semibold text-white">
            {activeStage.label}
          </h4>
          <p className="mt-2 text-sm text-[#9A9AA8]">{activeStage.summary}</p>
          <p className="mt-3 font-mono-data text-xs text-[#A78BFA]">{activeStage.screenLine1}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      data-testid="redmi-3d-canvas"
      role="img"
      aria-label="Interactive 3D Xiaomi Redmi 12 smartphone model. Drag to inspect front display and rear triple camera array."
      className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
    />
  );
};
