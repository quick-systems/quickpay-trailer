import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SNAP, easeStr, fade, wipeRight } from "../anim";
import { ACCENT, HAIRLINE, SURFACE, mono, sans } from "../theme";
import { Title } from "../ui";

/**
 * The callback a seller's own backend gets, header for header, from
 * quickpay/src/lib/deliverWebhook. The signature is an HMAC-SHA256 of
 * `${timestamp}.${body}` under the site's secret, and the timestamp is inside
 * the signed string rather than beside it — which is the whole reason a
 * captured body cannot be replayed later.
 *
 * The two lines above the headers are the part sellers get wrong on their own:
 * the target is checked against a blocklist first, so a webhook cannot be
 * pointed at a private address or a cloud metadata endpoint.
 */
const REQUEST = [
  ["POST", "https://yourshop.com/hooks/quickpay"],
  ["X-Quickpay-Event", "payment.completed"],
  ["X-Quickpay-Timestamp", "1785312004"],
  ["X-Quickpay-Signature", "sha256=9f2c41d0be7a…"],
] as const;

export const Webhook: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 46 }}>
      <Title eyebrow="Webhooks">Signed, and timestamped.</Title>

      <div
        style={{
          width: 1240,
          borderRadius: 18,
          backgroundColor: SURFACE,
          border: `1px solid ${HAIRLINE}`,
          padding: "34px 42px",
          boxShadow: "0 32px 80px rgba(0,0,0,0.55)",
          opacity: fade(frame, 3, 8),
        }}
      >
        {REQUEST.map(([name, value], index) => (
          <div
            key={name}
            style={{
              display: "flex",
              gap: 32,
              fontFamily: mono,
              fontSize: 29,
              lineHeight: 1.72,
              whiteSpace: "pre",
              clipPath: wipeRight(frame, 5 + index * 3, 15),
            }}
          >
            <span
              style={{
                width: 430,
                flexShrink: 0,
                color: index === 0 ? ACCENT : "rgba(255,255,255,0.4)",
                fontWeight: index === 0 ? 700 : 400,
              }}
            >
              {name}
            </span>
            <span
              style={{
                color: index === REQUEST.length - 1 ? ACCENT : "rgba(255,255,255,0.92)",
              }}
            >
              {value}
            </span>
          </div>
        ))}
      </div>

      <p
        style={{
          fontFamily: sans,
          fontSize: 30,
          fontWeight: 500,
          letterSpacing: "-0.02em",
          color: "rgba(255,255,255,0.46)",
          opacity: fade(frame, 26, 14),
          translate: easeStr(frame, [26, 44], ["0px 12px", "0px 0px"], SNAP),
        }}
      >
        The timestamp is inside the signature, so a captured body cannot be replayed.
      </p>
    </AbsoluteFill>
  );
};
