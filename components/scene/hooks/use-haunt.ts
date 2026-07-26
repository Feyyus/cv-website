"use client";

import { RefObject, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Euler, MathUtils, Object3D, Quaternion, Vector3 } from "three";
import { cursorTarget } from "../cursor-target";

const FOLLOW_LAMBDA = 1.8; // lower = laggier, dreamier catch-up
const BOB_AMPLITUDE = 0.08;
const BOB_SPEED = 1.3;

const MAX_YAW = MathUtils.degToRad(30);
const MAX_PITCH = MathUtils.degToRad(18);
const HEADING_REFERENCE_SPEED = 1; // velocity magnitude that saturates the turn
const ROTATION_DAMP_LAMBDA = 6;

const offsetEuler = new Euler();
const offsetQuat = new Quaternion();
const targetQuat = new Quaternion();
const previousPosition = new Vector3();

/**
 * Combined "haunting" behavior: drifts toward the cursor with eased
 * (non-snapping) movement and a gentle bob, while facing whichever
 * direction it's actually moving this frame — not a comparison between
 * the cursor and the object's own position, which breaks down once the
 * body is already chasing that same target (rotation loses its signal
 * right as it catches up, and reads as tethered to wherever it started
 * rather than like a real entity). Facing your own heading sidesteps
 * both: idling settles to neutral, moving left turns you left, always,
 * regardless of where on screen it happens.
 */
export function useHaunt(objectRef: RefObject<Object3D | null>) {
  const timeRef = useRef(0);
  const neutralQuatRef = useRef<Quaternion | null>(null);
  const initializedRef = useRef(false);

  useFrame((_, delta) => {
    const object = objectRef.current;
    if (!object) return;

    if (!neutralQuatRef.current) {
      neutralQuatRef.current = object.quaternion.clone();
    }
    if (!initializedRef.current) {
      previousPosition.copy(object.position);
      initializedRef.current = true;
    }

    timeRef.current += delta;
    const followDamp = 1 - Math.exp(-FOLLOW_LAMBDA * delta);
    const bob = Math.sin(timeRef.current * BOB_SPEED) * BOB_AMPLITUDE;

    previousPosition.copy(object.position);
    object.position.x = MathUtils.lerp(object.position.x, cursorTarget.x, followDamp);
    object.position.y = MathUtils.lerp(object.position.y, cursorTarget.y + bob, followDamp);

    const vx = (object.position.x - previousPosition.x) / delta;
    const vy = (object.position.y - previousPosition.y) / delta;

    const yaw = MathUtils.clamp(vx / HEADING_REFERENCE_SPEED, -1, 1) * MAX_YAW;
    const pitch = -MathUtils.clamp(vy / HEADING_REFERENCE_SPEED, -1, 1) * MAX_PITCH;

    offsetEuler.set(pitch, yaw, 0, "YXZ");
    offsetQuat.setFromEuler(offsetEuler);
    targetQuat.multiplyQuaternions(neutralQuatRef.current, offsetQuat);

    const rotationDamp = 1 - Math.exp(-ROTATION_DAMP_LAMBDA * delta);
    object.quaternion.slerp(targetQuat, rotationDamp);
  });
}
