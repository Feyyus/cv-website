"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Group } from "three";
import { useNormalizedModel } from "../hooks/use-normalized-model";

export const PINEAPPLE_PATH = "/models/pineapple.glb";
const PINEAPPLE_POSITION: [number, number, number] = [-2.3, 2.25, 0];
const SPIN_SPEED = 0.6; // radians per second

/** Ignores the cursor entirely — just spins on its own axis. */
export function PineappleModel() {
  const scene = useNormalizedModel(PINEAPPLE_PATH);
  const groupRef = useRef<Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += SPIN_SPEED * delta;
    }
  });

  return (
    <group ref={groupRef} position={PINEAPPLE_POSITION}>
      <primitive object={scene} />
    </group>
  );
}
