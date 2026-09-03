"use client";

/**
 * GalleryGlobeScene — Gallery page, right side. WebGL.
 *
 * A dark globe wrapped in a shell of photo plates. Plates are generated
 * geometry, not texture wrapped onto the globe — the reference look is separate
 * rectangular cards floating on a sphere, which UV-mapping a ball cannot do.
 *
 * BILLBOARDING — plates orbit on the sphere shell but always turn to face the
 * camera. Strictly outward-facing plates put everything near the poles edge-on
 * to a front camera, so only an equator band was ever readable. Photographs have
 * to face the viewer. Positions still orbit, so the motion reads as a globe.
 *
 * ARMATURE — the GLB carries four meshes: `Object_4` is the ball, the others are
 * two meridian arcs and a stand. Only the ball shows by default; pass
 * `showArmature` for the gold frame. Hiding the stand also lets the sphere be
 * recentred on its own origin (y 1.943), which is why it fills the frame.
 *
 * MATERIALS — one shared material in the file, cloned per-mesh. Do not raise
 * gold metalness above ~0.7 without a real environment map: at 0.95 there is no
 * diffuse response and it renders black.
 *
 * Two guards, same as TeamMarkScene / MlaLogoSpin3D — please keep them:
 *   1. Canvas mounts only at >= 1024px via matchMedia. Never inside a `hidden`
 *      (display:none) parent: 0x0 buffer, plus a fresh WebGL context on every
 *      breakpoint cross. Use `invisible lg:visible`.
 *   2. gl.dispose() only. No gl.forceContextLoss().
 *
 * Model: "Golden Globe Decoration" by Nicholas-3D, CC-BY-4.0.
 * That licence REQUIRES visible credit somewhere on the site.
 */

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

const MODEL = "/globe.glb";
const SPHERE_NODE = "Object_4";
const SPHERE_VERTS = 2143; // fallback identifier if the node is ever renamed

/* Measured once from the GLB — do not compute at runtime. The ball is a unit
   sphere whose node sits at y 1.943, so recentring on that puts it at origin. */
const SPHERE_ORIGIN_Y = 1.943;
const MODEL_SCALE = 0.78;

const SHELL_RADIUS = 1.24 * MODEL_SCALE;
const PLATE_COUNT = 34;
const PLATE_W = 0.26;
const PLATE_H = 0.34;

/** Files live in public/plates/ — NOT public/gallery/, which collides with the
 *  /gallery app route and gets served the page instead of the image. */
export const DEFAULT_PLATE_IMAGES = Array.from(
  { length: 12 },
  (_, i) => `/plates/court-${String(i + 1).padStart(2, "0")}.jpg`,
);

export type GalleryGlobeSceneProps = {
  className?: string;
  /** Public paths, in order. Missing or 404 paths render as empty frames. */
  images?: string[];
  /** How many plates read as printed when no image is supplied for them. */
  plateCount?: number;
  /** Show the gold meridian arcs and stand. Off by default. */
  showArmature?: boolean;
};

/** Loads textures without throwing — a 404 degrades to an empty plate. */
function useSafeTextures(paths: string[]) {
  const [map, setMap] = useState<Record<string, THREE.Texture | null>>({});
  const key = paths.join("|");

  useEffect(() => {
    if (!paths.length) return;
    const loader = new THREE.TextureLoader();
    const made: THREE.Texture[] = [];
    let alive = true;

    console.info("[globe] looking for %d plate images, first: %s", paths.length, paths[0]);

    paths.forEach((p) => {
      loader.load(
        p,
        (tex) => {
          if (!alive) {
            tex.dispose();
            return;
          }
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = 4;
          made.push(tex);
          console.info("[globe] OK   %s  (%dx%d)", p, tex.image?.width, tex.image?.height);
          setMap((m) => ({ ...m, [p]: tex }));
        },
        undefined,
        () => {
          console.warn("[globe] FAIL %s  — not found, or not a decodable image", p);
          if (alive) setMap((m) => ({ ...m, [p]: null }));
        },
      );
    });

    return () => {
      alive = false;
      made.forEach((t) => t.dispose());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return map;
}

function Globe({ showArmature }: { showArmature: boolean }) {
  const { scene } = useGLTF(MODEL);
  const ref = useRef<THREE.Group>(null);

  useEffect(() => {
    const owned: THREE.Material[] = [];

    scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh) return;

      const isBall =
        m.name === SPHERE_NODE ||
        m.parent?.name === SPHERE_NODE ||
        m.geometry?.attributes?.position?.count === SPHERE_VERTS;

      if (!isBall && !showArmature) {
        m.visible = false;
        return;
      }
      m.visible = true;

      const src = m.material as THREE.MeshStandardMaterial;
      if (!src) return;
      const mat = src.clone();
      owned.push(mat);

      if (isBall) {
        mat.map = null;
        mat.metalnessMap = null;
        mat.roughnessMap = null;
        mat.color = new THREE.Color("#0b0b0d");
        mat.metalness = 0.25;
        mat.roughness = 0.72;
        mat.emissive = new THREE.Color("#171410");
        mat.emissiveIntensity = 0.5;
      } else {
        mat.metalness = 0.55;
        mat.roughness = 0.34;
        mat.emissive = new THREE.Color("#3d2c0b");
        mat.emissiveIntensity = 0.85;
      }

      mat.needsUpdate = true;
      m.material = mat;
    });

    return () => owned.forEach((mm) => mm.dispose());
  }, [scene, showArmature]);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.08;
  });

  return (
    <group ref={ref}>
      <primitive
        object={scene}
        position={[0, -SPHERE_ORIGIN_Y * MODEL_SCALE, 0]}
        scale={MODEL_SCALE}
      />
    </group>
  );
}

function Plates({ images, plateCount }: { images: string[]; plateCount: number }) {
  const group = useRef<THREE.Group>(null);
  const textures = useSafeTextures(images);

  /** Fibonacci sphere — even spacing at every latitude, no equator clumping. */
  const slots = useMemo(() => {
    const golden = Math.PI * (3 - Math.sqrt(5));
    return Array.from({ length: PLATE_COUNT }, (_, i) => {
      const y = 1 - (i / (PLATE_COUNT - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const th = golden * i;
      return {
        pos: new THREE.Vector3(
          Math.cos(th) * r * SHELL_RADIUS,
          y * SHELL_RADIUS,
          Math.sin(th) * r * SHELL_RADIUS,
        ),
        // Cycle the list so every slot is filled. Fibonacci ordering scatters
        // consecutive indices across the sphere, so repeats never land adjacent.
        src: images.length ? images[i % images.length] : undefined,
        filled: i < plateCount,
      };
    });
  }, [images, plateCount]);

  const edges = useMemo(
    () => new THREE.EdgesGeometry(new THREE.PlaneGeometry(PLATE_W, PLATE_H)),
    [],
  );
  useEffect(() => () => edges.dispose(), [edges]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    g.rotation.y -= delta * 0.04;
    // Billboard: positions orbit, faces stay toward the camera.
    g.children.forEach((c, i) => {
      c.position.y = slots[i].pos.y + Math.sin(state.clock.elapsedTime * 0.5 + i) * 0.01;
      c.lookAt(state.camera.position);
    });
  });

  return (
    <group ref={group}>
      {slots.map(({ pos, src, filled }, i) => {
        const tex = src ? textures[src] : undefined;
        return (
          <group key={i} position={pos}>
            <mesh>
              <planeGeometry args={[PLATE_W, PLATE_H]} />
              {/* ONE material element with every prop always specified.
                  Two sibling <meshStandardMaterial> branches reconcile as the
                  same element type, so React reuses the instance and leaves the
                  unlisted props behind — the placeholder's dark colour and 0.34
                  opacity survived onto the textured branch and buried the photo.
                  The key forces a fresh instance (and shader recompile, which a
                  material compiled without a map slot needs) when tex arrives. */}
              <meshStandardMaterial
                key={tex ? "textured" : "empty"}
                map={tex ?? null}
                color={tex ? "#ffffff" : filled ? "#7d6128" : "#241f16"}
                side={THREE.DoubleSide}
                roughness={tex ? 0.7 : 0.45}
                metalness={tex ? 0.05 : 0.3}
                emissive={tex ? "#ffffff" : filled ? "#413010" : "#13100b"}
                emissiveMap={tex ?? null}
                emissiveIntensity={tex ? 0.5 : 0.9}
                toneMapped={!tex}
                transparent={!tex}
                opacity={tex ? 1 : filled ? 0.7 : 0.34}
              />
            </mesh>
            <lineSegments geometry={edges}>
              <lineBasicMaterial
                color="#e8c766"
                transparent
                opacity={tex ? 0.8 : filled ? 0.55 : 0.22}
              />
            </lineSegments>
          </group>
        );
      })}
    </group>
  );
}

export function GalleryGlobeScene({
  className,
  images = DEFAULT_PLATE_IMAGES,
  plateCount = 12,
  showArmature = false,
}: GalleryGlobeSceneProps) {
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
        camera={{ position: [0, 0, 3.9], fov: 34 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => gl.setClearAlpha(0)}
      >
        <ambientLight intensity={1.2} />
        <hemisphereLight args={["#ffe0a8", "#15110a", 1.0]} />
        <directionalLight position={[3, 5, 4]} intensity={3.0} color="#fff2d8" />
        <directionalLight position={[-4, 1, 2]} intensity={1.6} color="#ffc46b" />
        <directionalLight position={[0, -3, 2]} intensity={0.9} color="#ffb457" />
        <pointLight position={[0, 0.3, 2.5]} intensity={2.2} color="#ffd9a0" distance={9} />

        <Suspense fallback={null}>
          <Globe showArmature={showArmature} />
          <Plates images={images} plateCount={plateCount} />
        </Suspense>
      </Canvas>
    </div>
  );
}

useGLTF.preload(MODEL);

export default GalleryGlobeScene;
