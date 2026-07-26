"use client";

import { RefObject, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Euler, MathUtils, Object3D, Quaternion } from "three";
import { cursorTarget } from "../cursor-target";

const REFERENCE_DISTANCE = 2;
const MAX_YAW = MathUtils.degToRad(30);
const MAX_PITCH = MathUtils.degToRad(18);
const DAMP_LAMBDA = 6;

const offsetEuler = new Euler();
const offsetQuat = new Quaternion();
const targetQuat = new Quaternion();

/**
 * Turns toward the cursor with a bounded yaw/pitch offset from the
 * object's own resting orientation (captured on first frame).
 *
 * The offset scales the raw (dx, dy) to the cursor by a FIXED reference
 * distance rather than normalizing to a unit direction — as if the ghost
 * always perceives the cursor from a constant distance. This keeps the
 * turn proportional and smooth right up close (no division by a
 * shrinking real distance, which amplified tiny cursor jitter into wild
 * swings), and it keeps turning toward the cursor at any real distance
 * instead of fading back to a blank stare far away — just capped so it
 * never overrotates.
 *
 * Also deliberately NOT a raw lookAt() at the raycasted 3D point: since
 * that point sits on the same plane the object does, a full lookAt would
 * force large (sometimes >90°) rotations that can show the object's back,
 * and lookAt's cross-product-based basis construction has a singularity
 * exactly when the target crosses the world up-axis. A clamped angle
 * offset avoids both.
 */
export function useLookAtCursor(objectRef: RefObject<Object3D | null>) {
  const neutralQuatRef = useRef<Quaternion | null>(null);

  useFrame((_, delta) => {
    const object = objectRef.current;
    if (!object) return;

    if (!neutralQuatRef.current) {
      neutralQuatRef.current = object.quaternion.clone();
    }
    const neutralQuat = neutralQuatRef.current;

    const dx = cursorTarget.x - object.position.x;
    const dy = cursorTarget.y - object.position.y;

    const yaw = MathUtils.clamp(dx / REFERENCE_DISTANCE, -1, 1) * MAX_YAW;
    const pitch = -MathUtils.clamp(dy / REFERENCE_DISTANCE, -1, 1) * MAX_PITCH;

    offsetEuler.set(pitch, yaw, 0, "YXZ");
    offsetQuat.setFromEuler(offsetEuler);
    targetQuat.multiplyQuaternions(neutralQuat, offsetQuat);

    const dampFactor = 1 - Math.exp(-DAMP_LAMBDA * delta);
    object.quaternion.slerp(targetQuat, dampFactor);
  });
}
