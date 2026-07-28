import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SNAP, easeStr, fade } from "../anim";
import { DiscordBuy, DiscordDm, NATURAL, PAID } from "../real/DiscordBuy";
import { BEAT, SHOTS } from "../theme";
import { Panel, Title } from "../ui";

/** The two cards are drawn at Discord's metrics and scaled up as one piece. */
const GAP = 26;
const DM_WIDTH = 470;
const SCALE = 1.2;

/**
 * The product doing its one job. Every string in both cards is one the bot
 * actually sends — see ../real/DiscordBuy — so this is the real /buy flow
 * running rather than an impression of it.
 *
 * The DM is on screen as its own object because automatic delivery is the
 * thing being sold here: the reply saying a payment worked proves a checkout,
 * the DM saying a role was granted proves the product.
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
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 44 }}>
      <Title eyebrow="/buy">Sold inside your server.</Title>

      <div
        style={{
          width: (NATURAL.width + GAP + DM_WIDTH) * SCALE,
          height: NATURAL.height * SCALE,
          opacity: fade(frame, 3, 10),
          translate: easeStr(frame, [3, 24], ["0px 22px", "0px 0px"], SNAP),
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            gap: GAP,
            width: NATURAL.width + GAP + DM_WIDTH,
            transformOrigin: "top left",
            scale: SCALE,
          }}
        >
          <div style={{ boxShadow: "0 40px 100px rgba(0,0,0,0.55)", borderRadius: 14 }}>
            <DiscordBuy />
          </div>
          <DiscordDm delay={PAID + Math.round(0.75 * BEAT)} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
