"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { Box3, Group, Vector3 } from "three";
import { useGLTF } from "@react-three/drei";
import { useLookAtCursor } from "../hooks/use-look-at-cursor";

const FORWARD = new Vector3(0, 0, -1);
const ORIGIN = new Vector3(0, 0, 0);

export function GhostModel() {
  const { scene } = useGLTF("/models/ghost.glb");
  const groupRef = useRef<Group>(null);

  // The mesh's exported origin sits near its base (the tail), not eye
  // level — rotating around it made the head swing wildly around a point
  // far below the face. Wrapping it in a group pivoted at the mesh's
  // vertical center fixes that: the group rotates in place, and the mesh
  // is offset inside it to cancel out, so nothing shifts at rest.
  const pivotY = useMemo(() => {
    const box = new Box3().setFromObject(scene);
    return (box.min.y + box.max.y) / 2;
  }, [scene]);

  // Exported orientation faces local -Z away from the camera by default —
  // turn it around once so "neutral" actually faces the viewer.
  useLayoutEffect(() => {
    scene.rotation.y = Math.PI;
    scene.position.y = -pivotY;
  }, [scene, pivotY]);

  useLookAtCursor(groupRef);

  return (
    <group ref={groupRef} position={[0, pivotY, 0]}>
      <primitive object={scene}>
        {/* Debug: local -Z is what Object3D.lookAt() aims at the target */}
        <arrowHelper args={[FORWARD, ORIGIN, 1.5, 0x00ff00]} />
      </primitive>
    </group>
  );
}

useGLTF.preload("/models/ghost.glb");
