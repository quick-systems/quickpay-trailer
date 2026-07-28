import { AbsoluteFill, useCurrentFrame } from "remotion";
import { fade, wipeRight } from "../anim";
import { ACCENT, HAIRLINE, PRODUCT, SURFACE, mono } from "../theme";
import { Title } from "../ui";

/**
 * What a seller actually pastes. This is the snippet quickpay's dashboard puts
 * on the clipboard, character for character (see PRODUCT.snippet) — two tags,
 * no backend, no package to install. For anyone evaluating the product this is
 * the shortest possible answer to "how much work is this", so it gets its own
 * shot rather than a bullet.
 */
export const Embed: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 46 }}>
      <Title eyebrow="Embed">Two tags. Any site.</Title>

      <div
        style={{
          width: 1300,
          borderRadius: 18,
          backgroundColor: SURFACE,
          border: `1px solid ${HAIRLINE}`,
          padding: "30px 38px",
          boxShadow: "0 32px 80px rgba(0,0,0,0.55)",
          opacity: fade(frame, 3, 8),
        }}
      >
        {PRODUCT.snippet.map((line, index) => (
          <div
            key={line}
            style={{
              fontFamily: mono,
              fontSize: 28,
              lineHeight: 1.62,
              whiteSpace: "pre",
              color: "rgba(255,255,255,0.5)",
              clipPath: wipeRight(frame, 5 + index * 2, 14),
            }}
          >
            {highlight(line)}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Enough highlighting to read as code and no more: element names in the
 * accent, quoted values in white, everything else dimmed. A full tokeniser
 * would be five times the size for the same two seconds on screen.
 */
const highlight = (line: string) =>
  line.split(/("[^"]*"|<\/?[a-z-]+)/i).map((part, index) => {
    if (part.startsWith('"')) {
      return (
        <span key={index} style={{ color: "rgba(255,255,255,0.92)" }}>
          {part}
        </span>
      );
    }

    if (part.startsWith("<")) {
      return (
        <span key={index} style={{ color: ACCENT }}>
          {part}
        </span>
      );
    }

    return <span key={index}>{part}</span>;
  });
