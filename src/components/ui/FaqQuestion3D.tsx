"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Center, OrbitControls, useGLTF } from "@react-three/drei";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * FAQ page visual: a white cube with a glass question mark on all four side
 * faces, circled by three gold orbits at different radii and tilts. Each orbit
 * carries one icon, and every icon is turned back toward the camera each frame
 * so it stays upright no matter where it is on its ring.
 *
 * The radii below must match the ring radii baked into the .glb, or the icons
 * float off their rings.
 */

const MODEL = "/faq-question-3d.glb";

const ORBITS = [
  { r: 7.8, tilt: [1.32, 0.0, 0.0] as const, speed: 0.4, start: 0.6, icons: ["icon_mail_body", "icon_mail_flap"] },
  { r: 10.2, tilt: [1.05, 0.55, 0.18] as const, speed: -0.3, start: 2.4, icons: ["icon_search"] },
  { r: 12.6, tilt: [1.58, -0.5, -0.16] as const, speed: 0.22, start: 4.3, icons: ["icon_bang"] },
];

/**
 * Reflections for the glass and the gold, built straight from three's own room
 * environment. drei's <Environment> renders its children through a second
 * scene portal, which throws once the page has hit the browser's WebGL context
 * limit; this needs no portal and no download.
 */
function Reflections() {
  const { gl } = useThree();

  const target = useMemo(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const built = pmrem.fromScene(new RoomEnvironment(), 0.04);
    pmrem.dispose();
    return built;
  }, [gl]);

  useEffect(() => () => target.dispose(), [target]);

  // Attached rather than assigned onto the scene, so r3f owns both setting the
  // map and putting the previous one back when this unmounts.
  return <primitive object={target.texture} attach="environment" />;
}

/**
 * Browsers cap how many live WebGL contexts a page may hold, and every
 * navigation remounts this canvas. Handing the context back on unmount keeps
 * the count flat instead of creeping up to the cap.
 */
function ReleaseContext() {
  const { gl } = useThree();
  useEffect(
    () => () => {
      gl.forceContextLoss();
      gl.dispose();
    },
    [gl],
  );
  return null;
}

function Scene() {
  const { scene } = useGLTF(MODEL);
  const cube = useRef<THREE.Group>(null);
  const spins = useRef<(THREE.Group | null)[]>([]);
  const icons = useRef<(THREE.Group | null)[]>([]);

  // Scratch objects, reused every frame rather than allocated 60 times a second.
  const camQ = useMemo(() => new THREE.Quaternion(), []);
  const parentQ = useMemo(() => new THREE.Quaternion(), []);

  // Clone per mount: <primitive> reparents meshes out of the cached scene,
  // which otherwise leaves it empty after a client-side navigation.
  const parts = useMemo(() => {
    const copy = scene.clone(true);
    const byName = new Map<string, THREE.Object3D>();

    // Glass cannot be stored in a .glb the way colour and metalness can, so the
    // question mark gets its material here. Smoked rather than clear: clear
    // glass on a white cube reads as nothing at all.
    const glass = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#3b4553"),
      metalness: 0,
      roughness: 0.05,
      transmission: 0.82,
      thickness: 2.4,
      ior: 1.5,
      clearcoat: 1,
      clearcoatRoughness: 0.03,
      envMapIntensity: 2.2,
    });

    copy.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      if (mesh.name.startsWith("q_")) mesh.material = glass;
      byName.set(mesh.name, mesh);
    });

    const cubeParts = [...byName.entries()]
      .filter(([n]) => n === "cube" || n.startsWith("q_"))
      .map(([, o]) => o);
    return { byName, cubeParts };
  }, [scene]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    if (cube.current) {
      cube.current.rotation.y += delta * 0.22;
      cube.current.rotation.x = -0.18 + Math.sin(t * 0.4) * 0.05;
      cube.current.position.y = Math.sin(t * 0.6) * 0.16;
    }

    ORBITS.forEach((o, i) => {
      const spin = spins.current[i];
      if (spin) spin.rotation.z += delta * o.speed;
    });

    // Billboard by hand. Each icon hangs under two rotating groups, so its own
    // rotation has to be the camera's orientation expressed in its parent's
    // space — otherwise it tumbles with the ring and reads upside down.
    state.camera.getWorldQuaternion(camQ);
    icons.current.forEach((icon) => {
      if (!icon?.parent) return;
      icon.parent.getWorldQuaternion(parentQ);
      icon.quaternion.copy(parentQ.invert()).multiply(camQ);
    });
  });

  return (
    <Center>
      <group>
        <group ref={cube}>
          {parts.cubeParts.map((o) => (
            <primitive key={o.uuid} object={o} />
          ))}
        </group>

        {ORBITS.map((o, i) => {
          const ring = parts.byName.get(`ring_${i}`);
          return (
            <group key={i} rotation={o.tilt}>
              <group
                ref={(el: THREE.Group) => {
                  spins.current[i] = el;
                }}
                rotation={[0, 0, o.start]}
              >
                {ring ? <primitive object={ring} /> : null}
                <group position={[o.r, 0, 0]}>
                  <group
                    ref={(el: THREE.Group) => {
                      icons.current[i] = el;
                    }}
                  >
                    {o.icons.map((n) => {
                      const m = parts.byName.get(n);
                      return m ? <primitive key={n} object={m} /> : null;
                    })}
                  </group>
                </group>
              </group>
            </group>
          );
        })}
      </group>
    </Center>
  );
}

export function FaqQuestion3D({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 44], fov: 34 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 7, 9]} intensity={2.8} />
        <directionalLight position={[-7, -3, 5]} intensity={0.9} color="#8a6d22" />
        <pointLight position={[0, 0, 14]} intensity={40} color="#fff8e6" />

        <Reflections />
        <ReleaseContext />
        <Scene />

        {/* Drag to look around. Zoom and pan stay off so the visual cannot be
            knocked out of frame and left broken. */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.06}
          rotateSpeed={0.5}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 1.5}
        />
      </Canvas>
    </div>
  );
}

useGLTF.preload(MODEL);

export default FaqQuestion3D;

