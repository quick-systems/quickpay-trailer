import { AbsoluteFill, useCurrentFrame } from "remotion";
import { OUT, SNAP, easeStr, fade } from "../anim";
import { ACCENT, PRODUCT, mono, sans } from "../theme";
import { Sheen } from "../ui";

/**
 * Pricing as a single subtraction, one number per shot, a beat and a half
 * each. The numbers are quickpay's own — FREE_FEE_PERCENT, PRO_FEE_PERCENT and
 * PRO_PRICE_MONTHLY, kept in PRODUCT so there is one place to correct them.
 */
export const FeeFree: React.FC = () => (
  <Figure value={PRODUCT.freeFee} caption="Per sale. Nothing else." />
);

export const FeePro: React.FC = () => (
  <Figure
    value={PRODUCT.proFee}
    caption={`With Pro · $${PRODUCT.proPrice} a month`}
    glow
  />
);

const Figure: React.FC<{ value: string; caption: string; glow?: boolean }> = ({
  value,
  caption,
  glow = false,
}) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 40 }}>
      <div style={{ overflow: "hidden", paddingBottom: 64, marginBottom: -64 }}>
        <span
          style={{
            display: "inline-block",
            fontFamily: sans,
            fontSize: 380,
            fontWeight: 600,
            lineHeight: 1,
            letterSpacing: "-0.07em",
            color: "#fff",
            translate: easeStr(frame, [0, 18], ["0px 400px", "0px 0px"], OUT),
          }}
        >
          {glow ? <Sheen delay={6}>{value}</Sheen> : value}
        </span>
      </div>

      <span
        style={{
          fontFamily: mono,
          fontSize: 26,
          fontWeight: 500,
          letterSpacing: "0.3em",
          textIndent: "0.3em",
          textTransform: "uppercase",
          whiteSpace: "nowrap",
          color: glow ? ACCENT : "rgba(255,255,255,0.45)",
          opacity: fade(frame, 6, 12),
          translate: easeStr(frame, [6, 24], ["0px 10px", "0px 0px"], SNAP),
        }}
      >
        {caption}
      </span>
    </AbsoluteFill>
  );
};
