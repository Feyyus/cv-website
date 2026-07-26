"use client";

import dynamic from "next/dynamic";

const SceneCanvas = dynamic(
  () => import("./scene-canvas").then((mod) => mod.SceneCanvas),
  { ssr: false },
);

export function SceneMount() {
  return <SceneCanvas />;
}
