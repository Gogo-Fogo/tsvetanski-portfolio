"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useAnimations, useGLTF } from "@react-three/drei";
import * as THREE from "three";

export const PATAPON_STAGE_COLOR = "#1a1a1a";

export type PataponCanvasProps = {
  modelUrl: string;
  activeClip: string;
  paused: boolean;
  reducedMotion: boolean;
  label: string;
  onReady?: () => void;
};

function AnimatedModel({
  modelUrl,
  activeClip,
  paused,
  onReady,
}: {
  modelUrl: string;
  activeClip: string;
  paused: boolean;
  onReady?: () => void;
}) {
  const group = useRef<THREE.Group>(null);
  const { scene, animations } = useGLTF(modelUrl);
  const { actions, names } = useAnimations(animations, group);

  const { scale, offset } = useMemo(() => {
    const meshBox = new THREE.Box3();
    scene.updateMatrixWorld(true);

    scene.traverse((child: THREE.Object3D) => {
      if (!(child instanceof THREE.Mesh)) return;
      meshBox.expandByObject(child);

      const materials = Array.isArray(child.material) ? child.material : [child.material];
      materials.forEach((material) => {
        if (!material) return;
        material.depthWrite = true;
        material.depthTest = true;
        if ("opacity" in material && typeof material.opacity === "number") {
          if (material.opacity <= 0) material.opacity = 1;
          if (material.opacity >= 0.95) {
            material.transparent = false;
            material.opacity = 1;
          }
        }
        material.needsUpdate = true;
      });
    });

    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    meshBox.getSize(size);
    meshBox.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z, 0.01);
    const fitScale = 2.15 / maxDim;
    return { scale: fitScale, offset: center };
  }, [scene]);

  useEffect(() => {
    onReady?.();
  }, [modelUrl, onReady]);

  useEffect(() => {
    const clipName = actions[activeClip] ? activeClip : names[0];
    if (!clipName) return;

    const action = actions[clipName];
    if (!action) return;

    action.reset().fadeIn(0.2).play();
    action.setEffectiveTimeScale(paused ? 0 : 1);

    return () => {
      action.fadeOut(0.15);
    };
  }, [actions, names, activeClip, paused]);

  useEffect(() => {
    const clipName = actions[activeClip] ? activeClip : names[0];
    const action = clipName ? actions[clipName] : undefined;
    if (action) {
      action.setEffectiveTimeScale(paused ? 0 : 1);
    }
  }, [actions, names, activeClip, paused]);

  return (
    <group ref={group} scale={scale} position={[-offset.x * scale, -offset.y * scale, -offset.z * scale]}>
      <primitive object={scene} />
    </group>
  );
}

/** Loaded only after the visitor opens the 3D view, keeping three.js and GLB assets off the initial page load. */
export default function PataponModelCanvas({
  modelUrl,
  activeClip,
  paused,
  reducedMotion,
  label,
  onReady,
}: PataponCanvasProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [2.2, 1.25, 3.2], fov: 36 }}
      frameloop={reducedMotion && paused ? "demand" : "always"}
      aria-label={`Interactive 3D model of ${label}. Drag to orbit and scroll to zoom.`}
    >
      <color attach="background" args={[PATAPON_STAGE_COLOR]} />
      <ambientLight intensity={1.7} />
      <directionalLight position={[2.5, 4.0, 4.0]} intensity={1.9} />
      <directionalLight position={[-3.0, 2.0, 1.5]} intensity={1.1} />
      <directionalLight position={[-1.0, 2.5, -3.5]} intensity={1.3} color="#ffd9a0" />
      <Suspense fallback={null}>
        <AnimatedModel
          key={modelUrl}
          modelUrl={modelUrl}
          activeClip={activeClip}
          paused={paused}
          onReady={onReady}
        />
      </Suspense>
      <OrbitControls
        enablePan={false}
        enableZoom
        minDistance={2.2}
        maxDistance={6.2}
        autoRotate={!reducedMotion}
        autoRotateSpeed={0.65}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI * 0.62}
        target={[0, 0, 0]}
      />
    </Canvas>
  );
}
