/**
 * Christmas illustrations. Flat fills like room-category-art.tsx, but built up
 * in layers: every form has a base tone, a shade and a highlight, so the pieces
 * read as drawn objects rather than icons. All are decorative and hidden from
 * assistive tech.
 */
import type { CSSProperties } from "react";

const BERRY = "#c8403f";
const BERRY_DEEP = "#a8232a";
const BERRY_LIGHT = "#e2706c";
const PINE_DARK = "#173b2d";
const PINE = "#1f4d3a";
const PINE_MID = "#2f7a58";
const PINE_LIGHT = "#3b9069";
const GOLD = "#ecd08a";
const GOLD_DEEP = "#c9a24a";
const SNOW = "#ffffff";
const SNOW_SHADE = "#dbe5ee";
const INK = "#1f1c18";

/* ------------------------------------------------------------------ */
/* Snowflake                                                           */
/* ------------------------------------------------------------------ */

const FLAKE_ARMS = [0, 60, 120, 180, 240, 300];

/** A six-armed snow crystal. Takes its colour from `currentColor`. */
export function Snowflake({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg
      viewBox="-12 -12 24 24"
      className={className}
      style={style}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.300"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {FLAKE_ARMS.map((angle) => (
        <path
          key={angle}
          transform={`rotate(${angle})`}
          d="M0 0V-10.500M0-7-2.800-9.800M0-7 2.800-9.800M0-3.600-2-5.600M0-3.600 2-5.600"
        />
      ))}
      <circle r="1.200" fill="currentColor" stroke="none" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Santa hat                                                           */
/* ------------------------------------------------------------------ */

const HAT_CAP = "M6.500 24C7 12 17 3.500 28.500 7c3 1 5 3.500 5.500 6.500l-5.500 1.500c-1.200-2.200-3.800-1.600-3.800 1.500L26.500 24Z";

/**
 * A Santa hat for the corner of the wordmark. It is drawn at about 24px over
 * either the red hero or the pine navbar, so every part carries a dark edge:
 * without it the red cap vanishes into the hero and only a white blob is left.
 */
export function SantaHat({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 34" overflow="visible" className={className} aria-hidden="true">
      {/* Dark edge, behind everything */}
      <g fill="none" stroke="#4d1014" strokeWidth="2.600" strokeLinejoin="round">
        <path d={HAT_CAP} />
        <rect x="3" y="20.500" width="27" height="9.500" rx="4.500" />
        <circle cx="33.400" cy="15.600" r="4.400" />
      </g>
      {/* Cap, its tip folding over to the right */}
      <path d={HAT_CAP} fill="#e0443f" />
      {/* The fold, in shade */}
      <path d="M21 6.300c2.600-.500 5.200-.200 7.500.700 3 1 5 3.500 5.500 6.500l-5.500 1.500c-1.200-2.200-3.800-1.600-3.800 1.500C24.300 12 23 8.500 21 6.300Z" fill="#b3242b" />
      {/* Highlight along the crown */}
      <path d="M10 22c.800-6.500 4.200-11.500 9.500-14.300-3.300 4-5 8.800-5.500 14.300Z" fill="#f08a84" opacity=".8" />
      {/* Fur brim with a shaded underside */}
      <rect x="3" y="21.700" width="27" height="8.300" rx="4.100" fill="#b4c6d6" />
      <rect x="3" y="20.500" width="27" height="8" rx="4" fill={SNOW} />
      {/* Pompom */}
      <circle cx="33.600" cy="16" r="4.400" fill="#b4c6d6" />
      <circle cx="33.200" cy="15.300" r="4" fill={SNOW} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Snow bank                                                           */
/* ------------------------------------------------------------------ */

/** Rolling snow for a full-width strip; it stretches to whatever box it is given. */
export function SnowBank({ className, fill = SNOW }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path d="M0 26Q180 0 360 20T720 16T1080 24T1440 12V100H0Z" fill={fill} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Snowman                                                             */
/* ------------------------------------------------------------------ */

/** A snowman on a cream disc, for empty states. */
export function SnowmanArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <circle cx="60" cy="62" r="56" fill="#f1ece2" />
      <g fill={SNOW} opacity=".9">
        <circle cx="22" cy="42" r="2.200" />
        <circle cx="98" cy="34" r="2.600" />
        <circle cx="94" cy="72" r="1.800" />
        <circle cx="26" cy="78" r="1.800" />
      </g>

      {/* Ground */}
      <ellipse cx="60" cy="105" rx="40" ry="8" fill={SNOW_SHADE} />
      <ellipse cx="60" cy="103.500" rx="38" ry="6.500" fill={SNOW} />

      {/* Stick arms */}
      <g fill="none" stroke="#6b4a2f" strokeWidth="2.400" strokeLinecap="round">
        <path d="M40 74 22 62M27 65.500l-1-6M27 65.500l-6 .500" />
        <path d="M80 74 98 60M93 64l1-6M93 64l6-.500" />
      </g>

      {/* Body and head, each with a shaded side */}
      <circle cx="60" cy="82" r="23" fill={SNOW_SHADE} />
      <circle cx="57.500" cy="80" r="21.500" fill={SNOW} />
      <circle cx="60" cy="50" r="16" fill={SNOW_SHADE} />
      <circle cx="58.300" cy="48.600" r="14.800" fill={SNOW} />

      {/* Top hat */}
      <rect x="43" y="33" width="34" height="5" rx="2.500" fill={PINE} />
      <rect x="48" y="16" width="24" height="19" rx="3" fill={PINE} />
      <rect x="48" y="16" width="9" height="19" rx="3" fill={PINE_MID} />
      <rect x="48" y="27.500" width="24" height="4" fill={GOLD_DEEP} />

      {/* Face */}
      <circle cx="54" cy="47" r="2.100" fill={INK} />
      <circle cx="66" cy="47" r="2.100" fill={INK} />
      <path d="M60 50.500 74 54 60 56Z" fill="#e07b2a" />
      <path d="M60 53.500 74 54 60 56Z" fill="#c2621c" />
      <g fill={INK}>
        <circle cx="53.500" cy="57.800" r="1.100" />
        <circle cx="57" cy="59.600" r="1.100" />
        <circle cx="61" cy="60.200" r="1.100" />
        <circle cx="65" cy="59.400" r="1.100" />
      </g>

      {/* Scarf */}
      <path d="M44.500 60.500q15.500 8 31 0l1.500 6q-17 8.500-34 0Z" fill={BERRY} />
      <path d="M67 65.500l8-2.500 3 17-8 1.500Z" fill={BERRY_DEEP} />
      <path d="M70 78.500l8-1.500.800 4.500-8 1.500Z" fill={GOLD} />

      {/* Buttons */}
      <circle cx="58" cy="76" r="2.200" fill={INK} />
      <circle cx="58" cy="86" r="2.200" fill={INK} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Garland                                                             */
/* ------------------------------------------------------------------ */

// One swag: a bough hanging between two points, with lights and holly.
const SWAG_W = 240;
const SWAG_H = 50;
const SWAG_TOP = 5;
const SWAG_SAG = 40; // control point depth; the curve's lowest point is about half of this

/** Position and tangent angle (degrees) at `t` along the swag's curve. */
function swagAt(t: number) {
  const x = SWAG_W * t;
  const y = (1 - t) * (1 - t) * SWAG_TOP + 2 * t * (1 - t) * SWAG_SAG + t * t * SWAG_TOP;
  const slope = 2 * (SWAG_SAG - SWAG_TOP) * (1 - 2 * t);
  return { x, y, angle: (Math.atan2(slope, SWAG_W) * 180) / Math.PI };
}

const round = (n: number) => Math.round(n * 10) / 10;

// Sprigs fan out below and above the bough in a fixed, repeating order.
const SPRIG_COUNT = 52;
const SPRIG_FAN = [58, 122, -62, 96, 138, -118, 44, 80];
const SPRIG_TONES = [PINE_MID, PINE, PINE_LIGHT, PINE_DARK];
const sprigs = Array.from({ length: SPRIG_COUNT }, (_, i) => {
  const { x, y, angle } = swagAt((i + 0.5) / SPRIG_COUNT);
  const fan = SPRIG_FAN[i % SPRIG_FAN.length]!;
  return {
    transform: `translate(${round(x)} ${round(y)}) rotate(${round(angle + fan)}) scale(${fan < 0 ? 0.8 : 1.15})`,
    fill: SPRIG_TONES[i % SPRIG_TONES.length]!,
  };
});

// Snow caught on the top of the bough.
const dustings = [0.1, 0.24, 0.39, 0.61, 0.76, 0.9].map((t) => {
  const { x, y, angle } = swagAt(t);
  return `translate(${round(x)} ${round(y - 3.5)}) rotate(${round(angle)})`;
});

const BULB_STOPS = [0.14, 0.32, 0.5, 0.68, 0.86];
const BULB_TONES = [
  { glass: BERRY, shade: BERRY_DEEP },
  { glass: GOLD, shade: GOLD_DEEP },
  { glass: "#f6f1e3", shade: "#ddd3bb" },
  { glass: BERRY_LIGHT, shade: BERRY },
  { glass: GOLD, shade: GOLD_DEEP },
];
const bulbs = BULB_STOPS.map((t, i) => {
  const { x, y } = swagAt(t);
  return { x: round(x), y: round(y), ...BULB_TONES[i]! };
});

const HOLLY_LEAF = "M0 0c3-5 5-2 7-5 2 3 5 0 7 3l3 2-3 2c-2 3-5 0-7 3-2-3-4 0-7-5Z";

function Swag({ index }: { index: number }) {
  return (
    <svg
      viewBox={`0 0 ${SWAG_W} ${SWAG_H}`}
      className="block h-auto w-44 shrink-0 overflow-visible sm:w-60"
    >
      {/* The bough's spine, so no gaps show between sprigs */}
      <path
        d={`M0 ${SWAG_TOP}Q${SWAG_W / 2} ${SWAG_SAG} ${SWAG_W} ${SWAG_TOP}`}
        fill="none"
        stroke={PINE_DARK}
        strokeWidth="7"
        strokeLinecap="round"
      />
      {sprigs.map((sprig, i) => (
        <path key={i} transform={sprig.transform} d="M0 0C4-4.500 12-4.500 17 0 12 4.500 4 4.500 0 0Z" fill={sprig.fill} />
      ))}
      {dustings.map((transform, i) => (
        <ellipse key={i} transform={transform} rx="7" ry="2.400" fill={SNOW} />
      ))}

      {/* Lights */}
      {bulbs.map((bulb, i) => (
        <g
          key={i}
          className="xmas-bulb"
          transform={`translate(${bulb.x} ${bulb.y})`}
          style={{ "--delay": `${((index + i * 2) % 5) * 0.6}s` } as CSSProperties}
        >
          <rect x="-2.400" y="3" width="4.800" height="5.500" rx="1.200" fill="#3d3a34" />
          <path d="M0 8C-5.500 11-5.500 20 0 23 5.500 20 5.500 11 0 8Z" fill={bulb.glass} />
          <path d="M0 8c5.500 3 5.500 12 0 15 2.500-4.500 2.500-10.500 0-15Z" fill={bulb.shade} />
          <ellipse cx="-2" cy="14" rx="1.100" ry="2.600" fill={SNOW} opacity=".7" />
        </g>
      ))}

      {/* Holly where two swags meet */}
      <g transform={`translate(0 ${SWAG_TOP})`}>
        <path d={HOLLY_LEAF} transform="rotate(38)" fill={PINE_MID} />
        <path d={HOLLY_LEAF} transform="rotate(142)" fill={PINE_LIGHT} />
        <path d={HOLLY_LEAF} transform="rotate(90) scale(.85)" fill={PINE} />
        <circle cx="-3.500" cy="2" r="3.600" fill={BERRY_DEEP} />
        <circle cx="3.500" cy="2.500" r="3.600" fill={BERRY} />
        <circle cx="0" cy="-2.500" r="3.600" fill={BERRY} />
        <circle cx="-1" cy="-3.600" r="1" fill={SNOW} opacity=".7" />
        <circle cx="2.500" cy="1.400" r="1" fill={SNOW} opacity=".7" />
      </g>
    </svg>
  );
}

const SWAG_COUNT = 12;

/**
 * A pine garland with fairy lights and holly, hung from the navbar's lower
 * edge. The parent positions it; the lights twinkle out of step, and
 * christmas.css holds them steady for reduced-motion users.
 */
export function Garland({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <div className="flex justify-center overflow-hidden">
        {Array.from({ length: SWAG_COUNT }, (_, i) => (
          <Swag key={i} index={i} />
        ))}
      </div>
    </div>
  );
}
