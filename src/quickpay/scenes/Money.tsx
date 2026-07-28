import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SNAP, easeStr, fade } from "../anim";
import { sans } from "../theme";
import { Kicker, Statement } from "../ui";

/**
 * The only pure statement left in the film, and it sits in the track's one
 * breakdown at beat 20.5 — the shot has the quiet to itself.
 *
 * It is here because this is the objection every seller has about a payments
 * middleman. The claim is quickpay's own, from the landing page: charges are
 * created on the seller's Stripe account, so quickpay never holds a balance.
 */
export const Money: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 40 }}>
      <Kicker delay={0} size={19} duration={8}>
        Direct charges
      </Kicker>

      <Statement size={132} delay={1} stagger={2} travel={14} sheenWord={3}>
        {"Your Stripe.\nYour money."}
      </Statement>

      <p
        style={{
          fontFamily: sans,
          fontSize: 33,
          fontWeight: 500,
          letterSpacing: "-0.02em",
          color: "rgba(255,255,255,0.5)",
          opacity: fade(frame, 24, 14),
          translate: easeStr(frame, [24, 42], ["0px 12px", "0px 0px"], SNAP),
        }}
      >
        quickpay never holds a balance.
      </p>
    </AbsoluteFill>
  );
};
