"use client";

import { useRef } from "react";
import { Group } from "three";
import { useLookAtCursor } from "../hooks/use-look-at-cursor";
import { useNormalizedModel } from "../hooks/use-normalized-model";

/** Generic ambient background model: normalized size/pivot, faces the cursor. */
export function ScatteredModel({
  path,
  position,
}: {
  path: string;
  position: [number, number, number];
}) {
  const scene = useNormalizedModel(path);
  const groupRef = useRef<Group>(null);

  useLookAtCursor(groupRef);

  return (
    <group ref={groupRef} position={position}>
      <primitive object={scene} />
    </group>
  );
}
