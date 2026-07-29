import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SNAP, easeStr, fade, nth } from "../anim";
import { ACCENT, PRODUCT, mono, sans } from "../theme";
import { Title } from "../ui";

/**
 * The thirteen codes from quickpay/src/lib/currencies.js, in the file's own
 * order. Yen is set in the accent because it is the one that is not like the
 * others: Stripe takes every amount in the currency's smallest unit, and for
 * JPY that unit is the whole yen — multiply it by a hundred like the rest and
 * the buyer is charged a hundred times over. quickpay handles it; the shot
 * points at it.
 */
export const Currencies: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 52 }}>
      <Title eyebrow="Currencies">Priced in thirteen.</Title>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 22,
          maxWidth: 1280,
        }}
      >
        {PRODUCT.currencies.map((code, index) => {
          const delay = nth(index, 2, 4, 99);
          const zeroDecimal = code === "JPY";

          return (
            <span
              key={code}
              style={{
                fontFamily: mono,
                fontSize: 56,
                fontWeight: 500,
                letterSpacing: "0.06em",
                padding: "14px 24px",
                borderRadius: 14,
                border: `1px solid ${zeroDecimal ? `${ACCENT}66` : "rgba(255,255,255,0.10)"}`,
                backgroundColor: zeroDecimal ? `${ACCENT}14` : "rgba(255,255,255,0.02)",
                color: zeroDecimal ? ACCENT : "rgba(255,255,255,0.86)",
                opacity: fade(frame, delay, 10),
                translate: easeStr(
                  frame,
                  [delay, delay + 18],
                  ["0px 14px", "0px 0px"],
                  SNAP,
                ),
              }}
            >
              {code}
            </span>
          );
        })}
      </div>

      <p
        style={{
          fontFamily: sans,
          fontSize: 30,
          fontWeight: 500,
          letterSpacing: "-0.02em",
          color: "rgba(255,255,255,0.46)",
          opacity: fade(frame, 34, 14),
          translate: easeStr(frame, [34, 52], ["0px 12px", "0px 0px"], SNAP),
        }}
      >
        Yen included, in whole units, the way Stripe wants it.
      </p>
    </AbsoluteFill>
  );
};
