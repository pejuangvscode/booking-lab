import type { CSSProperties } from "react";
import { Snowflake } from "./art";

// Fixed, evenly scattered values rather than Math.random(): every visit gets
// the same calm snowfall, and nothing changes between renders.

// Far snow: many small soft dots, slow.
const DOT_COUNT = 22;
const dots = Array.from({ length: DOT_COUNT }, (_, i) => ({
  "--x": `${(i * 37) % 100}%`, // 37 is coprime with 100, so no two share a column
  "--size": `${3 + (i % 3)}px`,
  "--alpha": `${0.6 + (i % 3) * 0.15}`,
  "--fall": `${13 + ((i * 7) % 9)}s`,
  "--delay": `${-((i * 13) % 19)}s`, // negative: the sky is already full on load
  "--drift": `${i % 2 === 0 ? 16 : -12}px`,
})) as CSSProperties[];

// Near snow: a few drawn crystals, larger, turning as they fall.
const CRYSTAL_COUNT = 9;
const crystals = Array.from({ length: CRYSTAL_COUNT }, (_, i) => ({
  "--x": `${(i * 11 + 5) % 100}%`,
  "--size": `${14 + (i % 3) * 5}px`,
  "--alpha": `${0.85 - (i % 3) * 0.1}`,
  "--fall": `${9 + ((i * 5) % 7)}s`,
  "--delay": `${-((i * 7) % 13)}s`,
  "--drift": `${i % 2 === 0 ? -26 : 30}px`,
  "--spin": `${i % 2 === 0 ? 14 : 20}s`,
})) as CSSProperties[];

/**
 * Snow falling across the whole viewport, over the page but under the navbar
 * and dialogs. Purely decorative: it takes no clicks, is hidden from assistive
 * tech, and christmas.css switches it off for reduced-motion users.
 */
export function Snowfall() {
  return (
    <div className="xmas-snowfall" aria-hidden="true">
      {dots.map((style, i) => (
        <span key={`dot-${i}`} className="xmas-flake xmas-flake-dot" style={style} />
      ))}
      {crystals.map((style, i) => (
        <span key={`crystal-${i}`} className="xmas-flake" style={style}>
          <Snowflake className="xmas-crystal" />
        </span>
      ))}
    </div>
  );
}

// A small flurry for the greeting card's header: closer together and slower,
// since it only has a few hundred pixels to fall through.
const POPUP_FLAKE_COUNT = 16;
const popupFlakes = Array.from({ length: POPUP_FLAKE_COUNT }, (_, i) => ({
  "--x": `${(i * 29 + 4) % 100}%`,
  "--size": `${3 + (i % 3)}px`,
  "--alpha": `${0.65 + (i % 3) * 0.15}`,
  "--fall": `${6 + ((i * 5) % 6)}s`,
  "--delay": `${-((i * 7) % 11)}s`,
  "--drift": `${i % 2 === 0 ? 12 : -10}px`,
})) as CSSProperties[];

/** Snow falling inside its positioned parent rather than across the viewport. */
export function PopupSnow() {
  return (
    <div className="xmas-snowfall-local" aria-hidden="true">
      {popupFlakes.map((style, i) => (
        <span key={i} className="xmas-flake xmas-flake-dot" style={style} />
      ))}
    </div>
  );
}
