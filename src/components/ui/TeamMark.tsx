"use client";

/**
 * TeamMark — decorative mark for the Team page hero (right side).
 *
 * Three figures, arms linked, bodies woven over and under one another.
 * Gold heads, black gold-rimmed ribbons.
 *
 * The 3D is real extrusion, not a fake: the silhouette is stacked across
 * EXTRUDE layers in Z, so the shape has physical thickness that turns with
 * the tilt. No WebGL — this slot is `hidden lg:block`, and a <Canvas> in a
 * display:none parent gets a 0x0 buffer and remounts on every breakpoint
 * cross, which is what caused the context-loss block in MlaLogoSpin3D.
 *
 * `gapColor` must match the page background — that stroke carves the gaps
 * that make the ribbons read as woven rather than merged.
 */

type TeamMarkProps = {
  className?: string;
  /** Page background. The weave gaps are painted in this colour. */
  gapColor?: string;
};

/* Centre figure: rounder apex, legs splayed wider than the first pass. */
const CENTER = "M 98 242 C 106 186, 132 138, 160 126 C 188 138, 214 186, 222 242";

const LEFT =
  "M 152 178 C 122 142, 70 146, 55 182 C 42 214, 63 242, 93 239 C 123 236, 141 212, 149 187";
const RIGHT =
  "M 168 178 C 198 142, 250 146, 265 182 C 278 214, 257 242, 227 239 C 197 236, 179 212, 171 187";

/* Upper arms, drawn last so they pass *over* the centre figure's legs.
   The lower returns of LEFT/RIGHT stay under it — that's the over-under. */
const LEFT_OVER = "M 152 178 C 132 154, 106 143, 84 145";
const RIGHT_OVER = "M 168 178 C 188 154, 214 143, 236 145";

const BODY_W = 27;
const SIDE_W = 23;
const RIM = 3; // gold edge, split either side of the black body
const GAP = 10; // weave gap, split either side of the rim

const EXTRUDE = 12; // depth layers
const STEP = 1.25; // px between layers

const HEADS: Array<[number, number, number]> = [
  [160, 62, 25],
  [70, 112, 19],
  [250, 112, 19],
];

/** Silhouette only — repeated in Z to build the side walls of the extrusion. */
function Silhouette({ fill }: { fill: string }) {
  return (
    <g stroke={fill} fill={fill} strokeLinecap="round" strokeLinejoin="round">
      <path d={LEFT} strokeWidth={SIDE_W + RIM} fill="none" />
      <path d={RIGHT} strokeWidth={SIDE_W + RIM} fill="none" />
      <path d={CENTER} strokeWidth={BODY_W + RIM} fill="none" />
      <path d={LEFT_OVER} strokeWidth={SIDE_W + RIM} fill="none" />
      <path d={RIGHT_OVER} strokeWidth={SIDE_W + RIM} fill="none" />
      {HEADS.map(([cx, cy, r]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r + RIM / 2} />
      ))}
    </g>
  );
}

export function TeamMark({ className, gapColor = "#0a0a0c" }: TeamMarkProps) {
  const layers = Array.from({ length: EXTRUDE }, (_, i) => i);

  return (
    <div className={className} aria-hidden="true">
      <style>{`
        @keyframes tm-tilt {
          0%, 100% { transform: rotateX(7deg) rotateY(-13deg) rotateZ(-1deg); }
          50%      { transform: rotateX(-5deg) rotateY(13deg) rotateZ(1deg); }
        }
        @keyframes tm-ray {
          from { stroke-dashoffset: 620; }
          to   { stroke-dashoffset: -620; }
        }
        .tm-stage { height: 100%; width: 100%; perspective: 1000px; }
        .tm-tilt {
          position: relative;
          height: 100%;
          width: 100%;
          transform-style: preserve-3d;
          animation: tm-tilt 19s ease-in-out infinite;
        }
        .tm-layer {
          position: absolute;
          inset: 0;
          height: 100%;
          width: 100%;
          overflow: visible;
        }
        .tm-ray { stroke-dasharray: 30 620; animation: tm-ray 9s linear infinite; }
        .tm-ray-b { animation-delay: -3s; }
        .tm-ray-c { animation-delay: -6s; }
        @media (prefers-reduced-motion: reduce) {
          .tm-tilt { animation: none; transform: rotateX(5deg) rotateY(-10deg); }
          .tm-ray  { animation: none; opacity: 0; }
        }
      `}</style>

      <div className="tm-stage">
        <div className="tm-tilt">
          {/* ---- extruded side walls: silhouette repeated back in Z ---- */}
          {layers.map((i) => {
            const t = i / (EXTRUDE - 1);
            const lum = Math.round(6 + t * 26); // dark at back, warmer at front
            return (
              <svg
                key={i}
                className="tm-layer"
                viewBox="0 0 320 300"
                xmlns="http://www.w3.org/2000/svg"
                style={{ transform: `translateZ(${-(EXTRUDE - i) * STEP}px)` }}
              >
                <Silhouette fill={`rgb(${lum + 4}, ${lum + 2}, ${lum})`} />
              </svg>
            );
          })}

          {/* ---- front face ---- */}
          <svg
            className="tm-layer"
            viewBox="0 0 320 300"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="tm-black" x1="0" y1="0" x2="0.3" y2="1">
                <stop offset="0%" stopColor="#1c1a17" />
                <stop offset="55%" stopColor="#0e0d0c" />
                <stop offset="100%" stopColor="#050505" />
              </linearGradient>

              <linearGradient id="tm-rim" x1="0" y1="0" x2="0.4" y2="1">
                <stop offset="0%" stopColor="var(--gold-bright)" />
                <stop offset="55%" stopColor="var(--gold)" />
                <stop offset="100%" stopColor="var(--gold)" stopOpacity="0.45" />
              </linearGradient>

              <radialGradient id="tm-head" cx="0.33" cy="0.26" r="0.9">
                <stop offset="0%" stopColor="var(--gold-bright)" />
                <stop offset="55%" stopColor="var(--gold)" />
                <stop offset="100%" stopColor="var(--gold)" stopOpacity="0.6" />
              </radialGradient>
            </defs>

            <g strokeLinecap="round" strokeLinejoin="round" fill="none">
              {/* side loops, underneath */}
              <path d={LEFT} stroke="url(#tm-rim)" strokeWidth={SIDE_W + RIM} />
              <path d={LEFT} stroke="url(#tm-black)" strokeWidth={SIDE_W} />
              <path d={RIGHT} stroke="url(#tm-rim)" strokeWidth={SIDE_W + RIM} />
              <path d={RIGHT} stroke="url(#tm-black)" strokeWidth={SIDE_W} />

              {/* centre figure crosses over both */}
              <path d={CENTER} stroke={gapColor} strokeWidth={BODY_W + RIM + GAP} />
              <path d={CENTER} stroke="url(#tm-rim)" strokeWidth={BODY_W + RIM} />
              <path d={CENTER} stroke="url(#tm-black)" strokeWidth={BODY_W} />

              {/* side upper arms come back over the centre */}
              <path d={LEFT_OVER} stroke={gapColor} strokeWidth={SIDE_W + RIM + GAP} />
              <path d={LEFT_OVER} stroke="url(#tm-rim)" strokeWidth={SIDE_W + RIM} />
              <path d={LEFT_OVER} stroke="url(#tm-black)" strokeWidth={SIDE_W} />

              <path d={RIGHT_OVER} stroke={gapColor} strokeWidth={SIDE_W + RIM + GAP} />
              <path d={RIGHT_OVER} stroke="url(#tm-rim)" strokeWidth={SIDE_W + RIM} />
              <path d={RIGHT_OVER} stroke="url(#tm-black)" strokeWidth={SIDE_W} />

              {/* travelling ray inside the ribbons */}
              <g stroke="var(--gold-bright)" strokeOpacity="0.75" strokeWidth="2">
                <path className="tm-ray" d={CENTER} />
                <path className="tm-ray tm-ray-b" d={LEFT} />
                <path className="tm-ray tm-ray-c" d={RIGHT} />
              </g>
            </g>

            {/* heads, above everything */}
            <g>
              {HEADS.map(([cx, cy, r]) => (
                <g key={`${cx}-${cy}`}>
                  <circle cx={cx} cy={cy} r={r + RIM + 3} fill={gapColor} />
                  <circle cx={cx} cy={cy} r={r} fill="url(#tm-head)" />
                  <circle
                    cx={cx - r * 0.3}
                    cy={cy - r * 0.34}
                    r={r * 0.3}
                    fill="#fff"
                    fillOpacity="0.22"
                  />
                </g>
              ))}
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

export default TeamMark;
