import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SNAP, easeStr, fade } from "../anim";
import { sans } from "../theme";
import { Kicker, Statement } from "../ui";

/**
 * The shot the whole first half exists for. quickpay has been live for a while,
 * so a trailer that only says what it is has nothing to tell anyone who already
 * knows — this one names the two things that changed and then spends twenty
 * seconds proving both.
 *
 * The claims are split by colour rather than by shot: the look is white, the
 * security is violet, and the film picks them up again in that order.
 */
export const Turn: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 38 }}>
      <Kicker delay={0} size={19} duration={8}>
        The update
      </Kicker>

      <Statement size={146} delay={1} stagger={2} travel={14} accentFrom={2}>
        {"New look.\nMore secure."}
      </Statement>

      <p
        style={{
          fontFamily: sans,
          fontSize: 33,
          fontWeight: 500,
          letterSpacing: "-0.02em",
          color: "rgba(255,255,255,0.5)",
          opacity: fade(frame, 22, 14),
          translate: easeStr(frame, [22, 40], ["0px 12px", "0px 0px"], SNAP),
        }}
      >
        Same account, same Stripe, same price.
      </p>
    </AbsoluteFill>
  );
};
