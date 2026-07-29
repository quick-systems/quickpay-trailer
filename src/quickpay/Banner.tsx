import { loadFont } from "@remotion/google-fonts/Poppins";
import { AbsoluteFill } from "remotion";

/**
 * The repo's README banner, rendered from here rather than drawn by hand so it
 * stays in the family: every quick systems repo carries the same 1000x300 card,
 * the same plum, the same violet, and a white pill holding the repo's initials.
 *
 *   npx remotion still Banner img/banner.png
 *
 * Colours are sampled straight off quickpay/img/banner.png — the plum is
 * #270f3b and the violet is the accent the product already uses.
 */

const { fontFamily } = loadFont("normal", {
  weights: ["800"],
  subsets: ["latin"],
});

const PLUM = "#270f3b";
const VIOLET = "#b66dff";

export const BANNER = { width: 1000, height: 300 };

export const Banner: React.FC = () => (
  <AbsoluteFill
    style={{
      backgroundColor: PLUM,
      borderRadius: 24,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 42,
      fontFamily,
      fontWeight: 800,
    }}
  >
    {/* The pill, at the same proportions the other repos use. */}
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#fff",
        border: "6px solid #000",
        borderRadius: 9999,
        padding: "14px 34px",
        fontSize: 60,
        letterSpacing: "-0.02em",
        lineHeight: 1.2,
      }}
    >
      <span style={{ color: "#611aa8" }}>Q</span>
      <span style={{ color: "#000" }}>Cut</span>
    </div>

    <span
      style={{
        fontSize: 66,
        letterSpacing: "-0.03em",
        lineHeight: 1.2,
        color: VIOLET,
      }}
    >
      quickpay trailer
    </span>
  </AbsoluteFill>
);
