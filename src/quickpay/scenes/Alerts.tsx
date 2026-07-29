import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SNAP, easeStr, fade } from "../anim";
import { NATURAL, SaleAlert } from "../real/SaleAlert";
import { Title } from "../ui";

const SCALE = 1.24;

/**
 * A seller's own channel, filling up. Two sales and a refund arrive a beat
 * apart, which is the shot: nobody has to open a dashboard to find out that
 * something sold.
 *
 * These are webhook messages rather than bot replies, so they are still
 * embeds — see ../real/SaleAlert. The film shows them as they are.
 */
export const Alerts: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 44 }}>
      <Title eyebrow="Alerts">You know the second it sells.</Title>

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
          <SaleAlert step={20} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
