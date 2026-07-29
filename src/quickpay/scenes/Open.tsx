import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { OUT, ease, easeStr, fade } from "../anim";
import { ACCENT, mono } from "../theme";
import { Rule } from "../ui";

const SIZE = 78;

/**
 * Cold open, four beats, and the track is not playing for most of them: it
 * drops out completely from b0.4 to b1.4 and slams back with hits at b1.5 and
 * b2.25 — frames 8 to 29, then 31 and 47.
 *
 * The mark arrives inside the hole and the wordmark's tracking closes onto the
 * header's 0.16em behind it. The rule is held back to frame 31 so it draws on
 * the first hit rather than into silence, and the whole gesture is finished by
 * the second one, so the film opens on a logo at rest.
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
            opacity: fade(frame, 6, 9),
            scale: ease(frame, [6, 26], [0.82, 1], OUT),
            filter: `blur(${ease(frame, [6, 20], [14, 0], OUT)}px)`,
          }}
        />
        <span
          style={{
            fontFamily: mono,
            fontSize: SIZE,
            fontWeight: 700,
            color: "#fff",
            whiteSpace: "nowrap",
            opacity: fade(frame, 11, 10),
            letterSpacing: easeStr(frame, [11, 34], ["0.52em", "0.16em"], OUT),
            textIndent: "0.16em",
          }}
        >
          quick<span style={{ color: ACCENT }}>pay</span>
        </span>
      </div>

      <Rule delay={31} duration={16} width={640} />
    </AbsoluteFill>
  );
};
