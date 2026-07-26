"use client";

import { useEffect } from "react";

/**
 * Normalized device coordinates (-1 to 1), tracked from a global window
 * listener rather than r3f's canvas-relative pointer — the canvas sits
 * behind normal page content, so most mousemove events never reach it.
 */
export const pointerState = { x: 0, y: 0 };

export function usePointerTracking() {
  useEffect(() => {
    function handlePointerMove(event: PointerEvent) {
      pointerState.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointerState.y = -(event.clientY / window.innerHeight) * 2 + 1;
    }

    window.addEventListener("pointermove", handlePointerMove);
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);
}
