import React, { forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Grid, Lightformer, OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import {
  CameraPreset,
  ComponentVisibility,
  RackConfiguration,
  RackStyleVariant,
  VisualizationMode,
} from '../../types/rack';
import { RackModel3D } from './RackModel3D';
import { ViewportErrorFallback } from './ViewportErrorBoundary';
import { useLanguage } from '../../context/LanguageContext';

export interface RackViewportHandle {
  captureSnapshot: () => string | null;
}

interface RackViewport3DProps {
  config: RackConfiguration;
  styleVariant: RackStyleVariant;
  mode: VisualizationMode;
  visibility: ComponentVisibility;
  cameraPreset: CameraPreset;
  presetTrigger: number;
  compact?: boolean;
}

function isWebGLSupported(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

interface CameraRigProps {
  heightM: number;
  widthM: number;
  depthM: number;
  preset: CameraPreset;
  trigger: number;
  controlsRef: React.RefObject<OrbitControlsImpl>;
}

const CameraRig: React.FC<CameraRigProps> = ({
  heightM,
  widthM,
  depthM,
  preset,
  trigger,
  controlsRef,
}) => {
  const { camera } = useThree();
  const animating = useRef(false);
  const targetPos = useRef(new THREE.Vector3(3.2, 2.2, 3.6));
  const targetLook = useRef(new THREE.Vector3(0, heightM / 2, 0));

  useEffect(() => {
    const radius = Math.max(heightM, widthM, depthM) * 1.72 + 0.92;
    const centerY = heightM * 0.48;
    targetLook.current.set(0, centerY, 0);

    switch (preset) {
      case 'front':
        targetPos.current.set(0, centerY + 0.15, radius * 1.15);
        break;
      case 'side':
        targetPos.current.set(radius * 1.15, centerY + 0.15, 0);
        break;
      case 'top':
        targetPos.current.set(0, heightM + radius * 1.1, 0.01);
        break;
      case 'isometric':
      case 'reset':
      default:
        targetPos.current.set(radius * 0.82, centerY + radius * 0.36, radius * 0.92);
        break;
    }
    animating.current = true;
  }, [preset, trigger, heightM, widthM, depthM]);

  useFrame((_, delta) => {
    if (!animating.current) return;
    const step = Math.min(1, delta * 5.5);
    camera.position.lerp(targetPos.current, step);
    if (controlsRef.current) {
      controlsRef.current.target.lerp(targetLook.current, step);
      controlsRef.current.update();
    }
    if (camera.position.distanceTo(targetPos.current) < 0.02) {
      animating.current = false;
    }
  });

  return null;
};

export const RackViewport3D = forwardRef<RackViewportHandle, RackViewport3DProps>(
  ({ config, styleVariant, mode, visibility, cameraPreset, presetTrigger, compact = false }, ref) => {
    const { t, lang } = useLanguage();
    const [webglOk, setWebglOk] = useState(true);
    const controlsRef = useRef<OrbitControlsImpl>(null);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
      setWebglOk(isWebGLSupported());
    }, []);

    useEffect(() => {
      return () => {
        canvasRef.current = null;
      };
    }, []);

    useImperativeHandle(ref, () => ({
      captureSnapshot: () => {
        if (!canvasRef.current) return null;
        try {
          return canvasRef.current.toDataURL('image/png');
        } catch {
          return null;
        }
      },
    }));

    const H = config.heightMm / 1000;
    const W = config.widthMm / 1000;
    const D = config.depthMm / 1000;

    const initialCam = useMemo<[number, number, number]>(() => {
      const r = Math.max(H, W, D) * 1.72 + 0.92;
      return [r * 0.82, H * 0.48 + r * 0.36, r * 0.92];
    }, [H, W, D]);

    if (!webglOk) {
      return <ViewportErrorFallback />;
    }

    const bgColor = mode === 'engineering' ? '#F1F5F9' : '#E9EEF5';

    return (
      <div
        dir="ltr"
        className="relative h-full w-full select-none overflow-hidden rounded-xl bg-steel-100"
        role="group"
        aria-label={
          lang === 'ur'
            ? `3D ریک ویو: اونچائی ${config.heightMm}، چوڑائی ${config.widthMm}، گہرائی ${config.depthMm} ملی میٹر`
            : `3D rack view: height ${config.heightMm}, width ${config.widthMm}, depth ${config.depthMm} mm`
        }
      >
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: initialCam, fov: 38, near: 0.05, far: 100 }}
          gl={{
            antialias: true,
            preserveDrawingBuffer: true,
            powerPreference: 'high-performance',
          }}
          onCreated={({ gl }) => {
            canvasRef.current = gl.domElement;
            gl.toneMapping = THREE.ACESFilmicToneMapping;
            gl.toneMappingExposure = 1.05;
            gl.domElement.addEventListener(
              'webglcontextlost',
              (event) => {
                event.preventDefault();
                setWebglOk(false);
              },
              { once: true }
            );
          }}
        >
          <color attach="background" args={[bgColor]} />

          {/* Studio / Technical Lighting */}
          <ambientLight intensity={mode === 'engineering' ? 0.85 : 0.45} />
          <hemisphereLight args={['#ffffff', '#cbd5e1', mode === 'engineering' ? 0.5 : 0.65]} />
          <directionalLight
            position={[6, 9, 6]}
            intensity={mode === 'engineering' ? 0.85 : 1.35}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
            shadow-camera-near={0.5}
            shadow-camera-far={30}
            shadow-camera-left={-5}
            shadow-camera-right={5}
            shadow-camera-top={6}
            shadow-camera-bottom={-3}
            shadow-bias={-0.0004}
          />
          <directionalLight position={[-5, 4, -4]} intensity={0.45} color="#dbeafe" />

          {/* Procedural Studio HDR Environment (zero external CDN requests) */}
          {mode === 'realistic' && (
            <Environment resolution={256}>
              <group rotation={[-Math.PI / 3, 0, 0]}>
                <Lightformer
                  form="rect"
                  intensity={2.2}
                  position={[0, 5, -4]}
                  scale={[10, 4, 1]}
                  color="#ffffff"
                />
                <Lightformer
                  form="rect"
                  intensity={1.3}
                  position={[-6, 3, 2]}
                  rotation={[0, Math.PI / 2, 0]}
                  scale={[6, 4, 1]}
                  color="#e0f2fe"
                />
                <Lightformer
                  form="rect"
                  intensity={1.1}
                  position={[6, 2, 2]}
                  rotation={[0, -Math.PI / 2, 0]}
                  scale={[6, 4, 1]}
                  color="#fff7ed"
                />
              </group>
            </Environment>
          )}

          {/* Dynamic Procedural Rack Model */}
          <RackModel3D
            config={config}
            styleVariant={styleVariant}
            mode={mode}
            visibility={visibility}
          />

          {/* Floor presentation */}
          {mode === 'realistic' ? (
            <>
              <ContactShadows
                position={[0, 0.002, 0]}
                opacity={0.42}
                scale={Math.max(W, D) * 4 + 4}
                blur={1.8}
                far={4}
              />
              <Grid
                position={[0, 0.001, 0]}
                args={[16, 16]}
                cellSize={0.5}
                cellThickness={0.4}
                cellColor="#CBD5E1"
                sectionSize={2}
                sectionThickness={0.8}
                sectionColor="#94A3B8"
                fadeDistance={14}
                fadeStrength={1.2}
              />
            </>
          ) : (
            <Grid
              position={[0, 0.001, 0]}
              args={[18, 18]}
              cellSize={0.25}
              cellThickness={0.5}
              cellColor="#CBD5E1"
              sectionSize={1}
              sectionThickness={1}
              sectionColor="#64748B"
              fadeDistance={16}
              fadeStrength={1}
            />
          )}

          <OrbitControls
            ref={controlsRef}
            makeDefault
            enableDamping
            dampingFactor={0.07}
            minDistance={1.1}
            maxDistance={15}
            maxPolarAngle={Math.PI / 2 - 0.02}
            target={[0, H * 0.48, 0]}
          />

          <CameraRig
            heightM={H}
            widthM={W}
            depthM={D}
            preset={cameraPreset}
            trigger={presetTrigger}
            controlsRef={controlsRef}
          />
        </Canvas>

        {/* Subtle bottom gesture hint (shown in realistic mode only so it never overlaps engineering callouts) */}
        {!compact && mode === 'realistic' && (
          <div className="pointer-events-none absolute bottom-3 left-1/2 max-w-[92%] -translate-x-1/2 truncate rounded-full bg-navy/80 px-3.5 py-1 text-[11px] font-medium text-white/95 shadow backdrop-blur-sm">
            {t.configurator.dragHint}
          </div>
        )}
      </div>
    );
  }
);

RackViewport3D.displayName = 'RackViewport3D';
