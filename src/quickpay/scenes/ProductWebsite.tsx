import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SNAP, easeStr, fade } from "../anim";
import { CheckoutModal, NATURAL } from "../real/CheckoutModal";
import { SHOTS } from "../theme";
import { Panel, Title } from "../ui";

const SCALE = 1.34;

/**
 * The other half of the product: the same checkout dropped onto any site with
 * the two tags from the shot before. The widget is the real one, value for
 * value — see ../real/CheckoutModal.
 *
 * A screenshot replaces it via SHOTS.website in theme.ts.
 */
export const ProductWebsite: React.FC = () => {
  const frame = useCurrentFrame();

  if (SHOTS.website) {
    return (
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 46 }}>
        <Title eyebrow="Checkout">And on your website.</Title>
        <Panel width={1320} delay={4} src={SHOTS.website} />
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 44 }}>
      <Title eyebrow="Checkout">And on your website.</Title>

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
            height: NATURAL.height,
            transformOrigin: "top left",
            scale: SCALE,
            boxShadow: "0 40px 100px rgba(0,0,0,0.6)",
            borderRadius: 16,
          }}
        >
          <CheckoutModal />
        </div>
      </div>
    </AbsoluteFill>
  );
};
