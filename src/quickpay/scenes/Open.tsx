import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { OUT, ease, easeStr, fade } from "../anim";
import { ACCENT, mono } from "../theme";
import { Rule } from "../ui";

const SIZE = 78;

/**
 * Cold open, three and a half beats over the track's quiet intro. The mark
 * lands in ten frames and the wordmark's tracking closes onto the header's
 * 0.16em behind it — one gesture, finished well before the shot is, so the
 * film opens on a logo at rest rather than on a logo still arriving.
 */
export const Open: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 34 }}>
      {/* Gap is 0: the mark's own canvas carries ~11% transparent padding a
          side, which is already the optical space the wordmark needs. */}
      <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
        <Img
          src={staticFile("logo.webp")}
          style={{
            width: SIZE * 1.9,
            height: SIZE * 1.9,
            marginLeft: -SIZE * 0.24,
            opacity: fade(frame, 0, 8),
            scale: ease(frame, [0, 18], [0.82, 1], OUT),
            filter: `blur(${ease(frame, [0, 12], [14, 0], OUT)}px)`,
          }}
        />
        <span
          style={{
            fontFamily: mono,
            fontSize: SIZE,
            fontWeight: 700,
            color: "#fff",
            whiteSpace: "nowrap",
            opacity: fade(frame, 4, 10),
            letterSpacing: easeStr(frame, [4, 26], ["0.52em", "0.16em"], OUT),
            textIndent: "0.16em",
          }}
        >
          quick<span style={{ color: ACCENT }}>pay</span>
        </span>
      </div>

      <Rule delay={16} duration={20} width={640} />
    </AbsoluteFill>
  );
};
