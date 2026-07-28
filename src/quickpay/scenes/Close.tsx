import { AbsoluteFill, useCurrentFrame } from "remotion";
import { OUT, SNAP, ease, easeStr, fade } from "../anim";
import { ACCENT, PRODUCT, mono, sans } from "../theme";
import { Rule, Wordmark } from "../ui";

/**
 * The lockup returns at rest over the track's outro, with the promise and the
 * address. Everything is in place by frame 34 of 63, so the shot spends its
 * second half completely still on the URL — which is the only thing anyone
 * needs to take away from it.
 */
export const Close: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 32 }}>
      <div
        style={{
          opacity: fade(frame, 0, 10),
          scale: ease(frame, [0, 20], [0.94, 1], OUT),
        }}
      >
        <Wordmark size={64} />
      </div>

      <Rule delay={8} duration={20} width={720} />

      <h2
        style={{
          fontFamily: sans,
          fontSize: 54,
          fontWeight: 700,
          letterSpacing: "-0.03em",
          color: "#fff",
          opacity: fade(frame, 12, 12),
          translate: easeStr(frame, [12, 32], ["0px 16px", "0px 0px"], SNAP),
        }}
      >
        Free to start. Paid out to you.
      </h2>

      <div
        style={{
          fontFamily: mono,
          fontSize: 31,
          fontWeight: 500,
          letterSpacing: "0.16em",
          textIndent: "0.16em",
          color: ACCENT,
          marginTop: 4,
          opacity: fade(frame, 20, 12),
          translate: easeStr(frame, [20, 40], ["0px 12px", "0px 0px"], SNAP),
        }}
      >
        {PRODUCT.url}
      </div>
    </AbsoluteFill>
  );
};
