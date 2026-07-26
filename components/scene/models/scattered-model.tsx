"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { Box3, Group } from "three";
import { useGLTF } from "@react-three/drei";
import { useLookAtCursor } from "../hooks/use-look-at-cursor";
import { TARGET_HEIGHT } from "../positions";

/**
 * Generic ambient background model: loads a .glb, normalizes its scale to
 * a consistent visual height (native export scales are unknown and vary
 * per model), pivots rotation around its vertical center rather than its
 * raw exported origin, and turns to face the cursor like the ghost does.
 */
export function ScatteredModel({
  path,
  position,
}: {
  path: string;
  position: [number, number, number];
}) {
  const { scene } = useGLTF(path);
  const groupRef = useRef<Group>(null);

  const { pivotY, scale } = useMemo(() => {
    const box = new Box3().setFromObject(scene);
    const height = box.max.y - box.min.y || 1;
    return {
      pivotY: (box.min.y + box.max.y) / 2,
      scale: TARGET_HEIGHT / height,
    };
  }, [scene]);

  useLayoutEffect(() => {
    scene.rotation.y = Math.PI;
    scene.scale.setScalar(scale);
    // pivotY was measured before scaling, so scale it too to keep the
    // pivot aligned with the mesh's (now scaled) vertical center.
    scene.position.y = -pivotY * scale;
  }, [scene, pivotY, scale]);

  useLookAtCursor(groupRef);

  return (
    <group ref={groupRef} position={position}>
      <primitive object={scene} />
    </group>
  );
}
