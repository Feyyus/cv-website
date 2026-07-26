"use client";

import { useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { Plane, Raycaster, Vector2, Vector3 } from "three";
import { pointerState } from "./pointer";
import { cursorTarget } from "./cursor-target";
import { GhostModel } from "./models/ghost-model";
import { PineappleModel, PINEAPPLE_PATH } from "./models/pineapple-model";
import { ScatteredModel } from "./models/scattered-model";
import { scatteredModels } from "./positions";
import { useIsMobile } from "./use-is-mobile";

const groundPlane = new Plane(new Vector3(0, 0, 1), 0);
const raycaster = new Raycaster();
const pointerVector = new Vector2();

export function SceneContents() {
  const { camera } = useThree();
  const isMobile = useIsMobile();

  useEffect(() => {
    // Only preload the ambient models' GPU resources when they'll
    // actually be rendered — on mobile they're hidden entirely, so
    // fetching/decoding them anyway would waste bandwidth and GPU memory
    // for nothing, which is a real risk on weaker mobile GPUs.
    if (!isMobile) {
      scatteredModels.forEach((model) => useGLTF.preload(model.path));
      useGLTF.preload(PINEAPPLE_PATH);
    }
  }, [isMobile]);

  useFrame(() => {
    pointerVector.set(pointerState.x, pointerState.y);
    raycaster.setFromCamera(pointerVector, camera);
    raycaster.ray.intersectPlane(groundPlane, cursorTarget);
  });

  return (
    <>
      <GhostModel />
      {!isMobile && (
        <>
          <PineappleModel />
          {scatteredModels.map((model) => (
            <ScatteredModel key={model.slug} path={model.path} position={model.position} />
          ))}
        </>
      )}
    </>
  );
}
