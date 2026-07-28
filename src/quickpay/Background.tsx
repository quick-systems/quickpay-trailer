import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ease, DRIFT } from "./anim";
import { impactPulse } from "./motion";
import { BRAND, TOTAL_DURATION, VOID } from "./theme";

/**
 * Static monochrome grain, as an inline SVG so nothing has to be fetched. A
 * flat violet radial on near-black bands badly once H.264 gets hold of it;
 * a percent of noise breaks the gradient up and is the single cheapest thing
 * in the film that makes it look like it was shot rather than rendered.
 * Deliberately not animated — turbulence per frame shimmers and costs.
 */
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)'/%3E%3C/svg%3E\")";

/**
 * Near-black, one violet bloom, and grain. It lifts fractionally as each shot
 * lands and otherwise only breathes, over the whole film, from slightly wide
 * to settled. Nothing here moves in time with the track: a background that
 * pulses on the beat competes with the thing it is behind.
 */
export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const hit = Math.min(1, impactPulse(frame));

  return (
    <AbsoluteFill style={{ backgroundColor: VOID }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(58% 54% at 50% 47%, ${BRAND}44, transparent 70%)`,
          opacity: 0.55 + hit * 0.22,
          scale: ease(frame, [0, TOTAL_DURATION], [1.06, 1], DRIFT),
        }}
      />

      {/* Vignette, so the corners stay black behind wide product panels. */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(52% 46% at 50% 50%, transparent 30%, ${VOID}f2 100%)`,
        }}
      />

      <AbsoluteFill
        style={{
          backgroundImage: GRAIN,
          opacity: 0.16,
          mixBlendMode: "overlay",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
