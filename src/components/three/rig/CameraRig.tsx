"use client";

import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import { damp } from "@/lib/utils";

/** Fixed aim point: the stage never re-frames itself while the page scrolls. */
const LOOK_AT = new THREE.Vector3(0, 0, 0);

/**
 * Moves the camera itself rather than the objects. Because every layer sits at
 * a different depth, one damped camera pan produces true parallax across the
 * whole stage — background, rays, glyphs and the hero object all separate.
 *
 * Scroll deliberately does not feed the rig. A scroll-driven dolly changed the
 * hero object's apparent size on the way down, and on phones the address bar
 * resizing the viewport made that size jump back and forth. The camera now only
 * answers to the pointer, so the scales hold one size in one place.
 */
export function CameraRig({
  base = [0, 0.15, 9] as [number, number, number],
  sway = 1,
}) {
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const camera = state.camera;

    camera.position.x = damp(camera.position.x, base[0] + state.pointer.x * 0.9 * sway, 0.0016, dt);
    camera.position.y = damp(camera.position.y, base[1] + state.pointer.y * 0.45 * sway, 0.0016, dt);
    camera.position.z = base[2];

    camera.lookAt(LOOK_AT);
  });

  return null;
}
