"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Center, useGLTF } from "@react-three/drei";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * Navbar mark.
 *   - The gold ring, scales and MLA spin continuously and read correctly from
 *     both sides, because each shape is mirrored onto the back.
 *   - Hover stops the spin where it is and slides the name in beside the mark.
 *     Leaving resumes from the same angle, no jump.
 */

const MODEL = "/mla-logo-3d.glb";
const SPIN_SPEED = 0.85; // radians per second

/**
 * Reflections for the gold, built straight from three's own room environment.
 * drei's <Environment> renders its children through a second scene portal,
 * which throws once the page has hit the browser's WebGL context limit; this
 * needs no portal and no download.
 */
function Reflections() {
  const { gl, scene } = useThree();
  useEffect(() => {
    // Bail out if the context is already gone (StrictMode remount, tab resume).
    if (gl.getContext()?.isContextLost?.()) return;

    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const target = pmrem.fromScene(room, 0.04);
    scene.environment = target.texture;

    return () => {
      scene.environment = null;
      target.dispose();
      pmrem.dispose();
      room.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.geometry) m.geometry.dispose();
        if (Array.isArray(m.material)) m.material.forEach((x) => x.dispose());
        else if (m.material) m.material.dispose();
      });
    };
  }, [gl, scene]);
  return null;
}

/**
 * Browsers cap how many live WebGL contexts a page may hold. The navbar
 * remounts on every navigation and the old context is not reclaimed promptly,
 * so the cap is reached and further contexts are refused. Handing it back on
 * unmount keeps the count flat.
 *
 * The release is deferred by one macrotask. React StrictMode double-invokes
 * effects in development (mount, unmount, mount) and a fast client-side
 * navigation can remount before the browser has torn anything down. In both
 * cases the remount cancels the pending release, so the context survives.
 * Without this, the second mount runs against a dead context and every shader
 * compile fails with GL_INVALID_OPERATION (1282).
 */
function ReleaseContext() {
  const { gl } = useThree();
  useEffect(() => {
    const pending = (gl as unknown as { __releaseTimer?: number }).__releaseTimer;
    if (pending) {
      clearTimeout(pending);
      (gl as unknown as { __releaseTimer?: number }).__releaseTimer = undefined;
    }

    return () => {
      const timer = window.setTimeout(() => {
        if (gl.getContext()?.isContextLost?.()) return;
        gl.forceContextLoss();
        gl.dispose();
      }, 0);
      (gl as unknown as { __releaseTimer?: number }).__releaseTimer = timer;
    };
  }, [gl]);
  return null;
}

function Logo({ hovered }: { hovered: boolean }) {
  const { scene } = useGLTF(MODEL);
  const spin = useRef<THREE.Group>(null);

  // Clone per mount: <primitive> reparents meshes out of the cached scene,
  // which otherwise leaves it empty after a client-side navigation.
  const inner = useMemo(() => {
    const copy = scene.clone(true);
    const list: THREE.Mesh[] = [];
    copy.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (mesh.isMesh && mesh.name.startsWith("inner")) list.push(mesh);
    });
    return list;
  }, [scene]);

  useFrame((_, delta) => {
    if (!hovered && spin.current) spin.current.rotation.y += delta * SPIN_SPEED;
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
        <ambientLight intensity={0.45} />
        <directionalLight position={[5, 7, 9]} intensity={2.4} />
        <directionalLight position={[-7, -3, 5]} intensity={0.8} color="#8a6d22" />

        <Reflections />
        <ReleaseContext />
        <Logo hovered={hovered} />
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
