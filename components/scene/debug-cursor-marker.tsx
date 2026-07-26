"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Mesh } from "three";
import { cursorTarget } from "./cursor-target";

/** Debug-only: visualizes where the cursor raycast lands on the z=0 plane. */
export function DebugCursorMarker() {
  const meshRef = useRef<Mesh>(null);

  useFrame(() => {
    meshRef.current?.position.copy(cursorTarget);
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.1, 16, 16]} />
      <meshBasicMaterial color="red" />
    </mesh>
  );
}
