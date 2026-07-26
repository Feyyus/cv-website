import { Vector3 } from "three";

/**
 * Cursor position unprojected onto the z=0 world plane.
 * Written once per frame in scene-contents.tsx, read by every model.
 */
export const cursorTarget = new Vector3();
