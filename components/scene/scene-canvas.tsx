"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { usePointerTracking } from "./pointer";
import { SceneContents } from "./scene-contents";

export function SceneCanvas() {
  usePointerTracking();

  return (
    <div className="fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 3, 5]} intensity={1} />
        <Suspense fallback={null}>
          <SceneContents />
        </Suspense>
      </Canvas>
    </div>
  );
}
