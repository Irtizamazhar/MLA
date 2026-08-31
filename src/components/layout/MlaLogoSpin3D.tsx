"use client";

import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Center, Environment, Lightformer, useGLTF } from "@react-three/drei";

/**
 * Navbar mark.
 *   - The gold ring, scales and MLA turn back and forth rather than spinning.
 *     The shape is 12.7 units across but only 0.4 thick, so a full revolution
 *     takes it edge-on twice a turn; at that angle it collapses to roughly a
 *     pixel in a 64px canvas and reads as a blink. Swinging short of that angle
 *     keeps the movement without ever losing the mark.
 *   - Hover holds the mark where it is and slides the name in beside it.
 *     Leaving resumes from the same angle, no jump.
 */

const MODEL = "/mla-logo-3d.glb";
const SWING_LIMIT = 0.55; // radians, ~31° either side of straight on
const SWING_SPEED = 0.9; // radians per second of phase

function Logo({ hovered }: { hovered: boolean }) {
  const { scene } = useGLTF(MODEL);
  const spin = useRef<THREE.Group>(null);

  // useGLTF caches the loaded scene. Rendering its meshes with <primitive>
  // REPARENTS them out of that cached scene, so after a client-side navigation
  // the next mount finds nothing left to draw and the logo goes blank until a
  // hard refresh. Cloning gives every mount its own copy and leaves the cache
  // untouched.
  const inner = useMemo(() => {
    const copy = scene.clone(true);
    const list: THREE.Mesh[] = [];
    copy.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (mesh.isMesh && mesh.name.startsWith("inner")) list.push(mesh);
    });
    return list;
  }, [scene]);

  // Phase is accumulated rather than read off the clock, so hovering holds the
  // mark at its current angle and leaving carries on from there.
  const phase = useRef(0);

  useFrame((_, delta) => {
    const group = spin.current;
    if (!group || hovered) return;
    phase.current += delta * SWING_SPEED;
    group.rotation.y = Math.sin(phase.current) * SWING_LIMIT;
  });

  return (
    <Center>
      <group ref={spin}>
        {inner.map((m) => (
          <primitive key={m.uuid} object={m} />
        ))}
      </group>
    </Center>
  );
}

export function MlaLogoSpin3D({ className = "" }: { className?: string }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`relative ${className}`}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 30], fov: 34 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 7, 9]} intensity={2.2} />
        <directionalLight position={[-7, -3, 5]} intensity={0.7} color="#8a6d22" />

        <Logo hovered={hovered} />

        <Environment resolution={128}>
          <Lightformer intensity={3.5} position={[0, 6, -7]} scale={[14, 7, 1]} />
          <Lightformer intensity={2} position={[-7, 2, 3]} scale={[4, 10, 1]} color="#fff8e6" />
          <Lightformer intensity={1.4} position={[7, -2, 3]} scale={[4, 10, 1]} color="#c8a44d" />
        </Environment>
      </Canvas>

      {/* Name panel. Absolute, so the navbar never reflows when it appears. */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute left-full top-1/2 ml-3 -translate-y-1/2
                    whitespace-nowrap transition-all duration-300 ease-out
                    ${hovered ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"}`}
      >
        <div className="font-display text-[1.05rem] font-bold uppercase leading-tight tracking-[0.16em]">
          <span className="text-ink-strong">Mohsin</span>{" "}
          <span className="text-[var(--gold)]">Abbasi</span>
        </div>
      </div>
    </div>
  );
}

useGLTF.preload(MODEL);

export default MlaLogoSpin3D;
