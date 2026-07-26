export type ScatteredModelConfig = {
  slug: string;
  path: string;
  position: [number, number, number];
};

export const TARGET_HEIGHT = 1;

// Scattered across the viewport's open background gutters, deliberately
// kept clear of the centered max-w-3xl content column so nothing sits
// behind the readable text (and so cubes stay clickable later without
// blocking links). Vertical spacing (1.5 apart, with each model normalized
// to 1 unit tall) leaves a clear 0.5-unit gap so adjacent models never
// visually overlap; x varies per item so the layout doesn't read as two
// rigid straight columns.
//
// Pineapple isn't here — its independent spin behavior means it's a
// bespoke component (see models/pineapple-model.tsx), not part of this
// generic look-at-cursor list. Its position is defined there directly.
export const scatteredModels: ScatteredModelConfig[] = [
  { slug: "shopping-bag", path: "/models/shopping_bag.glb", position: [-3.0, 0.75, 0] },
  { slug: "flowers", path: "/models/flowers.glb", position: [-2.2, -0.75, 0] },
  { slug: "cube-8", path: "/models/cube_8.glb", position: [-2.9, -2.25, 0] },
  { slug: "rusty-barrel", path: "/models/rusty_barrel.glb", position: [2.3, 2.25, 0] },
  { slug: "pork-curvy", path: "/models/pork_curvy.glb", position: [3.0, 0.75, 0] },
  { slug: "truck", path: "/models/truck.glb", position: [2.2, -0.75, 0] },
  { slug: "cube-16", path: "/models/cube_16.glb", position: [2.9, -2.25, 0] },
];
