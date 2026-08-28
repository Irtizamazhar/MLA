/**
 * Filters two known-benign console warnings emitted by our 3D stack.
 *
 * Both come from inside libraries, not from our code, and neither has an
 * upgrade path right now — `three` and `@react-three/fiber` are already
 * pinned to their latest releases:
 *
 *   1. "THREE.Clock: This module has been deprecated..."
 *      three r183 deprecated `Clock`, but @react-three/fiber 9.7.0 still
 *      constructs one for its render loop. Nothing in `src/` touches Clock,
 *      so there is nothing for us to migrate until fiber moves to Timer.
 *
 *   2. "THREE.WebGLProgram: Program Info Log: ... warning X4122 ..."
 *      An HLSL float-precision remark from the ANGLE/D3D shader compiler.
 *      three only reaches this `warn` after the program links successfully —
 *      genuine shader failures go through `console.error` on a separate
 *      branch, which we deliberately leave untouched.
 *
 * The match is intentionally narrow: anything that does not look exactly like
 * these two messages is passed straight through to the real console.
 */

const CLOCK_DEPRECATION = "THREE.Clock: This module has been deprecated";
const PROGRAM_INFO_LOG = "THREE.WebGLProgram: Program Info Log:";

/** Only precision remarks are noise; a real "error" token must still surface. */
function isPrecisionOnly(details: string): boolean {
  return /warning X4122/.test(details) && !/\berror\b/i.test(details);
}

function isSilenceable(args: unknown[]): boolean {
  const [first] = args;
  if (typeof first !== "string") return false;

  if (first.startsWith(CLOCK_DEPRECATION)) return true;

  if (first.startsWith(PROGRAM_INFO_LOG)) {
    // three passes the log as a second argument, but tolerate it being
    // concatenated into the first by a logger in between.
    const details = args.map((arg) => (typeof arg === "string" ? arg : "")).join(" ");
    return isPrecisionOnly(details);
  }

  return false;
}

let patched = false;

export function silenceThreeWarnings(): void {
  if (patched || typeof window === "undefined") return;
  patched = true;

  const original = console.warn.bind(console);
  console.warn = (...args: unknown[]) => {
    if (isSilenceable(args)) return;
    original(...args);
  };
}
