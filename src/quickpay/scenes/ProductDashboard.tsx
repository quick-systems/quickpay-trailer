import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { SNAP, easeStr, fade } from "../anim";
import { SalesScreen } from "../real/SalesScreen";
import { HAIRLINE, SHOTS, SURFACE } from "../theme";
import { Title } from "../ui";

/**
 * The dashboard side, showing quickpay's real Sales page. The screen is the
 * product's own markup (see ../real/SalesScreen) rendered at its natural width
 * and scaled up, so proportions stay exactly what a seller sees.
 *
 * A screenshot replaces it entirely via SHOTS.dashboard in theme.ts.
 */
export const ProductDashboard: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 40 }}>
      <Title eyebrow="Dashboard">Every sale in one place.</Title>

      <div
        style={{
          position: "relative",
          width: 1330,
          borderRadius: 26,
          overflow: "hidden",
          backgroundColor: SURFACE,
          border: `1px solid ${HAIRLINE}`,
          boxShadow: "0 44px 110px rgba(0,0,0,0.6)",
          opacity: fade(frame, 3, 10),
          translate: easeStr(frame, [3, 24], ["0px 22px", "0px 0px"], SNAP),
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: "12%",
            right: "12%",
            height: 1,
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.22), transparent)",
            zIndex: 2,
          }}
        />

        {SHOTS.dashboard ? (
          <Img src={staticFile(SHOTS.dashboard)} style={{ width: "100%", display: "block" }} />
        ) : (
          <div style={{ width: 1330, height: 796, overflow: "hidden" }}>
            <div
              style={{
                width: 940,
                padding: "28px 40px 40px",
                transformOrigin: "top left",
                scale: 1.415,
              }}
            >
              <SalesScreen />
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
