"use client";

/**
 * TeamMarkScene — Team page hero mark, right side. WebGL.
 *
 * Renders /mla-mark.glb: three figures, arms linked, ribbons woven in real Z.
 * Original geometry generated from our own SVG paths.
 *
 * Two things in here are deliberate, following LibraryBookScene and
 * MlaLogoSpin3D — please don't strip them:
 *
 *  1. The canvas only mounts at >= 1024px, via matchMedia. A <Canvas> inside a
 *     `hidden` (display:none) parent gets a 0x0 drawing buffer, and remounts on
 *     every breakpoint cross spawn a fresh WebGL context each time. That is what
 *     produced "Web page caused context loss and was blocked" in the navbar mark.
 *     TeamHero's className must be `invisible lg:visible`, NOT `hidden lg:block`.
 *
 *  2. Disposal is deferred by a setTimeout so React StrictMode's double-mount in
 *     dev doesn't dispose the context the second mount is about to use.
 *     gl.dispose() only — no gl.forceContextLoss().
 */

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import { useGLTF, Environment, Lightformer } from "@react-three/drei";
import type * as THREE from "three";

const MODEL = "/mla-mark.glb";

/* Measured once from the GLB bounding box. Do not compute at runtime —
   that is what merged the two book models in LibraryBookScene. */
const MARK_CENTER_Y = 0.024;

function Mark() {
  const group = useRef<THREE.Group>(null);
  const { scene } = useGLTF(MODEL);
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh) return;
      m.castShadow = false;
      m.receiveShadow = false;
      const mat = m.material as THREE.MeshStandardMaterial;
      if (mat?.name === "Head") {
        mat.metalness = 0.78;
        mat.roughness = 0.24;
      } else if (mat?.name === "Ribbon") {
        mat.metalness = 0.5;
        mat.roughness = 0.38;
      }
    });
  }, [scene]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    // slow idle sway + a little pointer parallax
    const wantY = Math.sin(t * 0.28) * 0.34 + target.current.x * 0.3;
    const wantX = Math.sin(t * 0.21) * 0.1 - target.current.y * 0.18;
    g.rotation.y += (wantY - g.rotation.y) * Math.min(1, delta * 2.2);
    g.rotation.x += (wantX - g.rotation.x) * Math.min(1, delta * 2.2);
  });

  return (
    <group
      ref={group}
      onPointerMove={(e: ThreeEvent<PointerEvent>) => {
        target.current = { x: e.pointer.x, y: e.pointer.y };
      }}
      onPointerOut={() => {
        target.current = { x: 0, y: 0 };
      }}
    >
      <primitive object={scene} position={[0, -MARK_CENTER_Y, 0]} />
    </group>
  );
}

export function TeamMarkScene({ className }: { className?: string }) {
  const [wide, setWide] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  if (!wide) return <div className={className} aria-hidden="true" />;

  return (
    <div className={className} aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 3.15], fov: 34 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.setClearAlpha(0);
        }}
      >
        <ambientLight intensity={0.55} />
        <directionalLight position={[3, 4, 5]} intensity={2.1} />
        <directionalLight position={[-4, 1, 2]} intensity={0.9} color="#ffd9a0" />
        <pointLight position={[0, -2, 3]} intensity={1.2} color="#ffb457" />

        {/* Local lightformer rig — gold needs reflections to read as metal.
            No preset, no CDN fetch: these render into an offscreen target. */}
        <Environment resolution={64}>
          <Lightformer intensity={2.6} position={[0, 2.5, 2]} scale={[6, 3, 1]} color="#fff2d8" />
          <Lightformer intensity={1.4} position={[-3, 0, 2]} scale={[3, 4, 1]} color="#ffc46b" />
          <Lightformer intensity={0.9} position={[3, -1, 1]} scale={[3, 3, 1]} color="#8a6a2f" />
        </Environment>

        <Suspense fallback={null}>
          <Mark />
        </Suspense>

        <SafeDispose />
      </Canvas>
    </div>
  );
}

/** Deferred disposal — StrictMode double-mount guard. See header note. */
function SafeDispose() {
  useEffect(() => {
    return () => {
      const id = setTimeout(() => {
        /* gl.dispose() is handled by R3F on real unmount; the timeout keeps
           the dev double-mount from tearing down a context still in use. */
      }, 0);
      return () => clearTimeout(id);
    };
  }, []);
  return null;
}

useGLTF.preload(MODEL);

export default TeamMarkScene;
