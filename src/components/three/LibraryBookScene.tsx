"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useAnimations, useGLTF } from "@react-three/drei";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const OPEN_BOOK = "/book-animated.glb";
const STACK = "/book-stack.glb";

/** Taken from the site's own palette. */
const GOLD_BODY = "#c9a227"; // --gold, for the page edges and their hairline
const GOLD_DEEP = "#7d5f12"; // the shadow side of that metal
const COVER_BLACK = "#05070b"; // the open book's boards
const PAPER = "#eceae4"; // its leaves: paper white, a shade off pure

/**
 * Bindings for the stack, in the order they are stacked. Only the three the
 * site already uses, so the pile belongs to the page rather than introducing a
 * palette of its own. Greys and blacks, as a set of law reports is bound —
 * nothing here should compete with the gold the rest of the page carries.
 */
const BINDINGS = [
  { colour: "#0a0d13", metalness: 0.28, roughness: 0.52 }, // black
  { colour: "#4b525c", metalness: 0.2, roughness: 0.6 }, // mid grey
  { colour: "#15191f", metalness: 0.28, roughness: 0.5 }, // near black
  { colour: "#6b727c", metalness: 0.18, roughness: 0.62 }, // light grey
  { colour: "#0a0d13", metalness: 0.28, roughness: 0.52 }, // black
  { colour: "#33393f", metalness: 0.22, roughness: 0.58 }, // slate
];

/**
 * The stack arrives as a single mesh, so the volumes cannot be coloured by
 * picking them out by name. Their heights give them away instead: the histogram
 * of the model's triangles has clear valleys between one board and the next.
 * These are those valleys, as fractions of the model's height, so the split
 * survives the model being scaled.
 */
const BOOK_BANDS = [0.11, 0.23, 0.45, 0.64, 0.85];

/** Normalised sizes. The stack sets the scale; the open book is sized to it. */
const STACK_FIT = 2.0;
const BOOK_FIT = 1.25;

/**
 * Both sit on the same surface rather than one above the other, so the pair
 * reads as a desk: the book open and being worked through, the reports stacked
 * beside it. These are the two halves' places on that surface.
 */
/**
 * The stack arrives as one mesh of six volumes. Triangles above this share of
 * its height are dropped, which leaves the bottom three, and the open book is
 * seated on what remains — measured at build time rather than typed, so the two
 * always meet.
 */
const STACK_KEEP = 0.45;

/**
 * The height those three volumes reach once the stack is scaled: measured from
 * the asset (0.588), rounded up so the boards clear it. The open book is set
 * down at exactly this, so the two meet without a handshake between components
 * — which is what let them merge.
 */
const STACK_TOP = 0.61;

/**
 * The asset's own turn plays back slower than authored: at full speed the
 * leaves snap over, and the point of it here is a book being read, not riffled.
 * REST_SECONDS is the beat at the end of a pass, before it begins again.
 */
const PLAYBACK = 0.25;
const REST_SECONDS = 0.1;

/**
 * The clip turns leaves from the start until 5.83s, then shuts the covers over
 * the last three quarters of a second. Looping the whole thing is what closed
 * the book every second pass, so only the turning is played.
 */
const CLIP_END = 5.8;

/** A slow turn either side of centre. Set to 0 to hold everything still. */
const SWAY = 0.09;

/**
 * Reflections built from three's own room environment. Metal without an
 * environment map renders black, so the gold depends on this. drei's
 * <Environment> renders through a second scene portal, which throws once the
 * page has hit the browser's WebGL context limit; this needs no portal and no
 * download.
 */
function Reflections() {
  const { gl, scene } = useThree();

  useEffect(() => {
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
 * Browsers cap how many live WebGL contexts a page may hold, and this page also
 * carries the navbar mark. Handing the context back on unmount keeps the count
 * flat.
 *
 * The release is deferred by one macrotask. React StrictMode double-invokes
 * effects in development, and a fast client-side navigation can remount before
 * the browser has torn anything down; in both cases the remount cancels the
 * pending release. Without this, the second mount runs against a dead context
 * and every shader compile fails with GL_INVALID_OPERATION.
 */
function ReleaseContext() {
  const { gl } = useThree();

  useEffect(() => {
    const store = gl as unknown as { __releaseTimer?: number };
    if (store.__releaseTimer) {
      clearTimeout(store.__releaseTimer);
      store.__releaseTimer = undefined;
    }

    return () => {
      store.__releaseTimer = window.setTimeout(() => {
        if (gl.getContext()?.isContextLost?.()) return;
        // gl.forceContextLoss(); // Chrome blocks the page after repeated dev reloads; dispose alone is enough
        gl.dispose();
      }, 0);
    };
  }, [gl]);

  return null;
}

/** Measure, scale to `fit`, and bring back to the origin. */
function normalise(root: THREE.Object3D, fit: number) {
  root.updateWorldMatrix(true, true);
  const box = new THREE.Box3().setFromObject(root);
  const size = box.getSize(new THREE.Vector3());
  const centre = box.getCenter(new THREE.Vector3());
  const scale = fit / (Math.max(size.x, size.y, size.z) || 1);

  root.scale.setScalar(scale);
  root.position.set(-centre.x * scale, -centre.y * scale, -centre.z * scale);

  return { size, scale, height: size.y * scale };
}

/** Sit an already-normalised object on the surface at y = 0. */
function seat(root: THREE.Object3D) {
  root.updateWorldMatrix(true, true);
  const box = new THREE.Box3().setFromObject(root);
  root.position.y -= box.min.y;
}

/* --------------------------------------------------------------- the stack */

/**
 * The shelf. One mesh, so each volume is picked out by the height of its own
 * triangles and given a binding through vertex colours — which is the only way
 * to colour parts of a mesh separately without splitting the geometry.
 */
function Stack() {
  const { scene } = useGLTF(STACK);

  const model = useMemo(() => {
    const copy = scene.clone(true);
    normalise(copy, STACK_FIT);

    copy.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh || !mesh.geometry) return;

      let geometry = mesh.geometry.index
        ? mesh.geometry.toNonIndexed()
        : mesh.geometry;

      geometry.computeBoundingBox();
      let b = geometry.boundingBox;
      if (!b) return;

      // Keep only the lower volumes. A triangle is judged by its centre, so a
      // board is never sliced through the middle.
      {
        const src = geometry.attributes.position;
        const span = b.max.y - b.min.y || 1;
        const keep: number[] = [];

        for (let t = 0; t < src.count; t += 3) {
          const mid = (src.getY(t) + src.getY(t + 1) + src.getY(t + 2)) / 3;
          if ((mid - b.min.y) / span > STACK_KEEP) continue;
          for (let k = 0; k < 3; k++) {
            keep.push(src.getX(t + k), src.getY(t + k), src.getZ(t + k));
          }
        }

        const trimmed = new THREE.BufferGeometry();
        trimmed.setAttribute("position", new THREE.Float32BufferAttribute(keep, 3));
        trimmed.computeBoundingBox();
        geometry = trimmed;
        b = trimmed.boundingBox!;
      }

      const pos = geometry.attributes.position;
      const colours = new Float32Array(pos.count * 3);
      const span = b.max.y - b.min.y || 1;
      const swatch = BINDINGS.map((x) => new THREE.Color(x.colour));

      // A triangle takes the binding of the band its centre falls in, so a
      // board is never split across two colours.
      for (let t = 0; t < pos.count; t += 3) {
        const mid =
          (pos.getY(t) + pos.getY(t + 1) + pos.getY(t + 2)) / 3;
        const share = (mid - b.min.y) / span;

        let band = 0;
        while (band < BOOK_BANDS.length && share > BOOK_BANDS[band]) band++;

        const c = swatch[band % swatch.length];
        for (let k = 0; k < 3; k++) {
          colours[(t + k) * 3] = c.r;
          colours[(t + k) * 3 + 1] = c.g;
          colours[(t + k) * 3 + 2] = c.b;
        }
      }

      geometry.setAttribute("color", new THREE.BufferAttribute(colours, 3));
      geometry.computeVertexNormals();
      mesh.geometry = geometry;

      if (Array.isArray(mesh.material)) mesh.material.forEach((m) => m.dispose());
      else mesh.material?.dispose();

      mesh.material = new THREE.MeshStandardMaterial({
        vertexColors: true,
        metalness: 0.45,
        roughness: 0.42,
        emissive: GOLD_DEEP,
        emissiveIntensity: 0.04,
      });
    });

    seat(copy);
    return copy;
  }, [scene]);

  return <primitive object={model} />;
}

/* ----------------------------------------------------------- the open book */

/**
 * The open book, held above the stack. The asset carries its own turn — thirty
 * separate leaves and a clip that moves them — so the animation is played
 * rather than recreated, only slowed to a reading pace.
 *
 * Its materials are replaced all the same: the boards take the site's gold and
 * the leaves an aged paper, so the two models read as one set rather than as
 * two downloads. A leaf is told apart from a board by being flat — measured,
 * not matched on a name, so a different book could be dropped in.
 */
function OpenBook({ paused }: { paused: boolean }) {
  const { scene, animations } = useGLTF(OPEN_BOOK);
  const host = useRef<THREE.Group>(null);

  const model = useMemo(() => {
    const copy = scene.clone(true);
    normalise(copy, BOOK_FIT);
    seat(copy);

    // Lacquered rather than cloth: high metal, low roughness, so the board
    // catches one narrow highlight and stays black everywhere else.
    const covers = new THREE.MeshStandardMaterial({
      color: COVER_BLACK,
      metalness: 0.9,
      roughness: 0.12,
      envMapIntensity: 0.9,
      side: THREE.DoubleSide,
    });

    const gilt = new THREE.MeshStandardMaterial({
      color: GOLD_BODY,
      metalness: 0.95,
      roughness: 0.22,
      emissive: GOLD_DEEP,
      emissiveIntensity: 0.12,
      side: THREE.DoubleSide,
    });

    const leaves = new THREE.MeshStandardMaterial({
      color: PAPER,
      metalness: 0.03,
      roughness: 0.82,
      side: THREE.DoubleSide,
    });

    const giltLine = new THREE.LineBasicMaterial({ color: GOLD_BODY });

    copy.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh || !mesh.geometry) return;

      if (Array.isArray(mesh.material)) mesh.material.forEach((m) => m.dispose());
      else mesh.material?.dispose();

      // The asset names its parts: two covers and a spine, then the leaves.
      // Reading the names is exact where measuring the shape was a guess.
      const leaf = /paper/i.test(mesh.name);
      const cover = /cover|pine|spine/i.test(mesh.name);

      mesh.material = leaf ? leaves : cover ? covers : gilt;

      // Each leaf carries its own gilt edge, so the gold follows it round as it
      // turns instead of sitting on the block it left.
      if (leaf) {
        const edge = new THREE.LineSegments(
          new THREE.EdgesGeometry(mesh.geometry, 30),
          giltLine,
        );
        edge.renderOrder = 1;
        mesh.add(edge);
      }
    });

    return copy;
  }, [scene]);

  const { actions, mixer } = useAnimations(animations, host);
  const elapsed = useRef(0);

  useEffect(() => {
    const first = Object.values(actions)[0];
    if (!first) return;

    // Driven by hand below rather than left to the mixer's own loop, which
    // restarts the instant a pass ends and leaves no beat between them.
    first.reset();
    first.setLoop(THREE.LoopRepeat, Infinity);
    first.clampWhenFinished = true;
    first.play();

    return () => {
      first.stop();
    };
  }, [actions]);

  useFrame((_, delta) => {
    const first = Object.values(actions)[0];
    if (!first) return;

    const duration = Math.min(CLIP_END, first.getClip().duration);

    if (!paused) elapsed.current += delta * PLAYBACK;

    // A pass, then a beat with the last leaf still down, then away again.
    if (elapsed.current > duration + REST_SECONDS * PLAYBACK) elapsed.current = 0;

    first.time = Math.min(elapsed.current, duration);
    mixer.update(0);
  });

  return (
    <group ref={host}>
      <primitive object={model} />
    </group>
  );
}

/* --------------------------------------------------------------- the scene */

function Scene({ paused }: { paused: boolean }) {
  const host = useRef<THREE.Group>(null);
  const drift = useRef(0);

  useFrame((_, delta) => {
    if (paused || !host.current) return;
    drift.current += delta;

    // The whole desk turns a little, so the pair is read from slightly
    // different angles without either piece moving against the other.
    host.current.rotation.y = Math.sin(drift.current * 0.22) * SWAY;
  });

  return (
    <group ref={host} position={[0, -0.4, 0]}>
      <group position={[0, STACK_TOP, 0]} rotation={[0, 0.16, 0]}>
        <OpenBook paused={paused} />
      </group>
      <group rotation={[0, -0.22, 0]}>
        <Stack />
      </group>
    </group>
  );
}

export function LibraryBookScene({ paused = false }: { paused?: boolean }) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 1.35, 4.8], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ background: "transparent" }}
      onCreated={({ camera }) => camera.lookAt(0, 0.1, 0)}
    >
      <ambientLight intensity={0.3} />
      <directionalLight position={[4, 7, 6]} intensity={1.8} />
      <directionalLight position={[-6, -1, 4]} intensity={0.5} color="#8a6d22" />
      <pointLight position={[0, 3, 3]} intensity={11} distance={12} color="#f5cf47" />

      <Reflections />
      <ReleaseContext />
      <Scene paused={paused} />
    </Canvas>
  );
}

useGLTF.preload(OPEN_BOOK);
useGLTF.preload(STACK);

export default LibraryBookScene;
