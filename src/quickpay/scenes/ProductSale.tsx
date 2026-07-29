import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SNAP, easeStr, fade } from "../anim";
import { DiscordBuy, NATURAL } from "../real/DiscordBuy";
import { SHOTS } from "../theme";
import { Panel, Title } from "../ui";

const SCALE = 1.48;

/**
 * The product doing its one job, on the drop. Every string in the card is one
 * the bot actually sends — see ../real/DiscordBuy — so this is the real /buy
 * flow running rather than an impression of it: the shop, the payment link, and
 * then the same message edited to green when the charge clears.
 *
 * The DM used to sit beside it and now has its own shot, which leaves the card
 * large enough to read the copy off. Six beats is long for one card, but all
 * three of its states change inside them.
 *
 * A screenshot replaces it via SHOTS.sale in theme.ts.
 */
export const ProductSale: React.FC = () => {
  const frame = useCurrentFrame();

  if (SHOTS.sale) {
    return (
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 46 }}>
        <Title eyebrow="/buy">Sold inside your server.</Title>
        <Panel width={1300} delay={4} src={SHOTS.sale} />
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 40 }}>
      <Title eyebrow="/buy">Sold inside your server.</Title>

      <div
        style={{
          width: NATURAL.width * SCALE,
          height: NATURAL.height * SCALE,
          opacity: fade(frame, 3, 10),
          translate: easeStr(frame, [3, 24], ["0px 22px", "0px 0px"], SNAP),
        }}
      >
        <div
          style={{
            width: NATURAL.width,
            transformOrigin: "top left",
            scale: SCALE,
            boxShadow: "0 40px 100px rgba(0,0,0,0.55)",
            borderRadius: 14,
          }}
        >
          <DiscordBuy />
        </div>
      </div>
    </AbsoluteFill>
  );
};
