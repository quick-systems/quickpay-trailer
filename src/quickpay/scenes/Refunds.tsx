import { AbsoluteFill, useCurrentFrame } from "remotion";
import { OUT, SNAP, ease, easeStr, fade } from "../anim";
import { ACCENT, BEAT, mono, sans } from "../theme";
import { Title } from "../ui";

/** The button goes down a beat and a quarter in, and the row flips a beat later. */
const PRESS = Math.round(1.25 * BEAT);
const DONE = PRESS + 10;

const SCALE = 1.42;
const NATURAL = 900;

/**
 * A sale being given back. The row is the one on quickpay's Sales page, and the
 * refund is issued on the seller's own connected account — which is also why
 * the platform fee comes back with it: an application fee can only be refunded
 * by refunding the charge it was taken from.
 */
export const Refunds: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 46 }}>
      <Title eyebrow="Refunds">One click, and the fee comes back.</Title>

      <div
        style={{
          width: NATURAL * SCALE,
          height: 118 * SCALE,
          opacity: fade(frame, 3, 10),
          translate: easeStr(frame, [3, 24], ["0px 20px", "0px 0px"], SNAP),
        }}
      >
        <div
          style={{
            width: NATURAL,
            transformOrigin: "top left",
            scale: SCALE,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 24,
            borderRadius: 16,
            border: "1px solid rgba(255,255,255,0.10)",
            backgroundColor: "#0d0a12",
            padding: "22px 24px",
            boxShadow: "0 34px 90px rgba(0,0,0,0.55)",
          }}
        >
          <div style={{ minWidth: 0 }}>
            <p style={{ fontFamily: sans, fontSize: 21, fontWeight: 700, color: "#fff" }}>
              VIP Rank
            </p>
            <p
              style={{
                fontFamily: mono,
                fontSize: 14,
                color: "rgba(255,255,255,0.3)",
                marginTop: 6,
              }}
            >
              2026-07-27 13:04 • azBESTcraft
            </p>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span
              style={{
                fontFamily: sans,
                fontSize: 21,
                fontWeight: 700,
                color: frame >= DONE ? "rgba(255,255,255,0.35)" : "#fff",
                textDecoration: frame >= DONE ? "line-through" : "none",
              }}
            >
              24.99 USD
            </span>

            {/* The button, then the state it leaves behind. */}
            <div style={{ position: "relative", width: 130, height: 38 }}>
              <Pill
                label="Refund"
                muted
                opacity={ease(frame, [DONE - 4, DONE], [1, 0], OUT)}
                scale={ease(frame, [PRESS - 4, PRESS, PRESS + 8], [1, 0.94, 1], OUT)}
              />
              <Pill
                label="Refunded"
                opacity={ease(frame, [DONE, DONE + 8], [0, 1], OUT)}
                scale={ease(frame, [DONE, DONE + 12], [0.9, 1], OUT)}
              />
            </div>
          </div>
        </div>
      </div>

      <p
        style={{
          fontFamily: sans,
          fontSize: 30,
          fontWeight: 500,
          letterSpacing: "-0.02em",
          color: "rgba(255,255,255,0.46)",
          opacity: fade(frame, DONE + 4, 14),
          translate: easeStr(frame, [DONE + 4, DONE + 22], ["0px 12px", "0px 0px"], SNAP),
        }}
      >
        Issued on your Stripe account. The platform fee is returned with it.
      </p>
    </AbsoluteFill>
  );
};

const Pill: React.FC<{
  label: string;
  muted?: boolean;
  opacity: number;
  scale: number;
}> = ({ label, muted = false, opacity, scale }) => (
  <span
    style={{
      position: "absolute",
      inset: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: 10,
      border: `1px solid ${muted ? "rgba(255,255,255,0.10)" : `${ACCENT}55`}`,
      backgroundColor: muted ? "transparent" : `${ACCENT}1f`,
      fontFamily: sans,
      fontSize: 15,
      fontWeight: 700,
      color: muted ? "rgba(255,255,255,0.5)" : ACCENT,
      opacity,
      scale,
    }}
  >
    {label}
  </span>
);
