"use client";

import { useLayoutEffect, useMemo } from "react";
import { Box3 } from "three";
import { useGLTF } from "@react-three/drei";
import { TARGET_HEIGHT } from "../positions";

/**
 * Loads a .glb and normalizes it to a consistent visual height (native
 * export scales are unknown and vary per model), pivoting rotation
 * around its vertical center rather than its raw exported origin.
 * Shared between ambient look-at models and pineapple, which reuses the
 * same sizing/pivot but drives its own independent spin instead.
 */
export function useNormalizedModel(path: string) {
  const { scene } = useGLTF(path);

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
    scene.position.y = -pivotY * scale;
  }, [scene, pivotY, scale]);

  return scene;
}
