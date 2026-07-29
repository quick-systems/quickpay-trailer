import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SNAP, easeStr, fade } from "../anim";
import { DiscordDelivery } from "../real/DiscordBuy";
import { Title } from "../ui";

const SCALE = 1.34;
const NATURAL = { width: 620, height: 400 };

/**
 * What the buyer gets, seconds after the charge clears: the role, and this DM.
 * The card is the bot's `deliveryPanel`, green, with the seller's own delivery
 * message under its own heading — the only part of the message a seller writes.
 *
 * It gets a shot of its own because automatic delivery is the product. The
 * reply that says a payment worked only proves a checkout.
 */
export const Delivery: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 46 }}>
      <Title eyebrow="Delivery">Handed over on its own.</Title>

      <div
        style={{
          width: NATURAL.width * SCALE,
          height: NATURAL.height * SCALE,
          opacity: fade(frame, 2, 10),
          translate: easeStr(frame, [2, 22], ["0px 22px", "0px 0px"], SNAP),
        }}
      >
        <div
          style={{
            width: NATURAL.width,
            transformOrigin: "top left",
            scale: SCALE,
            boxShadow: "0 40px 100px rgba(0,0,0,0.6)",
            borderRadius: 14,
          }}
        >
          <DiscordDelivery delay={4} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
