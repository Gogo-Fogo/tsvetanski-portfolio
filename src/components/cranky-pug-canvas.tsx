"use client";

import { Suspense, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";

export const PUG_STAGE_COLOR = "#1a1a1a";
const MODEL_URL = "/models/cranky-pug.glb";

function PugModel({ onReady }: { onReady?: () => void }) {
  const { scene } = useGLTF(MODEL_URL);

  const offset = useMemo(() => {
    const meshBox = new THREE.Box3();

    scene.traverse((child: THREE.Object3D) => {
      if (!(child instanceof THREE.Mesh)) return;

      // Expand bounding box using mesh geometry only (excludes armature bones)
      meshBox.expandByObject(child);

      // Fix x-ray: force depth writing on all materials
      const materials = Array.isArray(child.material) ? child.material : [child.material];
      materials.forEach((material) => {
        material.depthWrite = true;
        material.depthTest = true;
        if (material.opacity <= 0) material.opacity = 1;
        if (material.opacity >= 0.95) {
          material.transparent = false;
          material.opacity = 1;
        }
        material.needsUpdate = true;
      });
    });

    const center = new THREE.Vector3();
    meshBox.getCenter(center);
    return center;
  }, [scene]);

  return (
    <group position={[-offset.x, -offset.y, -offset.z]} onUpdate={onReady}>
      <primitive object={scene} />
    </group>
  );
}

/** Loaded only after the visitor asks for the 3D view, so three.js and the 15 MB model stay off the first page load. */
export default function CrankyPugCanvas({ reducedMotion, onReady }: { reducedMotion: boolean; onReady?: () => void }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 1.9, 3.8], fov: 36 }}
      frameloop={reducedMotion ? "demand" : "always"}
      aria-label="Interactive 3D model of Cranky the pug. Drag to turn it."
    >
      <color attach="background" args={[PUG_STAGE_COLOR]} />
      <ambientLight intensity={1.8} />
      <directionalLight position={[2, 4, 4]} intensity={1.6} />
      <directionalLight position={[-2, 2, 2]} intensity={1.0} />
      <directionalLight position={[0, -1, 3]} intensity={0.6} />
      <Suspense fallback={null}>
        <PugModel onReady={onReady} />
      </Suspense>
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate={!reducedMotion}
        autoRotateSpeed={0.8}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2}
        target={[0, 0, 0]}
      />
    </Canvas>
  );
}
