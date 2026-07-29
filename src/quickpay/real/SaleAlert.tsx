import { Img, staticFile, useCurrentFrame } from "remotion";
import { SNAP, easeStr, fade } from "../anim";
import { mono, sans } from "../theme";

/**
 * The message a seller's own channel gets when something sells. This one is
 * still a classic embed rather than a V2 container, because it is not the bot
 * talking: quickpay posts it straight to the guild's webhook URL from
 * quickpay/src/lib/notify.js, and a webhook message carries an embed.
 *
 * Title, description, colour and footer are that file's, and the copy is the
 * `paymentSuccess` call in api/webhooks/stripe: **product** sold for amount.
 */

/** notify.js COLORS — Discord's own green and red, not the site's accents. */
const SUCCESS = "#57f287";
const INFO = "#b66dff";

const ALERTS = [
  {
    title: "New sale",
    body: (
      <>
        <b style={{ fontWeight: 700 }}>VIP Rank</b> sold for 24.99 USD.
      </>
    ),
    colour: SUCCESS,
    at: "13:04",
  },
  {
    title: "New sale",
    body: (
      <>
        <b style={{ fontWeight: 700 }}>Starter kit</b> sold for 12.50 USD.
      </>
    ),
    colour: SUCCESS,
    at: "13:11",
  },
  {
    title: "Refund issued",
    body: (
      <>
        <b style={{ fontWeight: 700 }}>Colour role</b> was refunded.
      </>
    ),
    colour: INFO,
    at: "13:26",
  },
];

/** Height is what the three alerts come to; the card itself sizes to them. */
export const NATURAL = { width: 700, height: 545 };

export const SaleAlert: React.FC<{ step?: number }> = ({ step = 22 }) => (
  <div
    style={{
      width: NATURAL.width,
      backgroundColor: "#313338",
      borderRadius: 14,
      padding: 24,
      display: "flex",
      flexDirection: "column",
      gap: 18,
    }}
  >
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        paddingBottom: 16,
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <span style={{ fontFamily: sans, fontSize: 20, color: "#949ba4" }}>#</span>
      <span style={{ fontFamily: sans, fontSize: 17, fontWeight: 600, color: "#f2f3f5" }}>
        sales
      </span>
    </div>

    {ALERTS.map((alert, index) => (
      <Alert key={alert.at} {...alert} delay={index * step} />
    ))}
  </div>
);

const Alert: React.FC<{
  title: string;
  body: React.ReactNode;
  colour: string;
  at: string;
  delay: number;
}> = ({ title, body, colour, at, delay }) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        display: "flex",
        gap: 16,
        opacity: fade(frame, delay, 10),
        translate: easeStr(frame, [delay, delay + 18], ["0px 14px", "0px 0px"], SNAP),
      }}
    >
      <Img
        src={staticFile("logo.webp")}
        style={{
          width: 40,
          height: 40,
          borderRadius: 9999,
          backgroundColor: "#1e1f22",
          flexShrink: 0,
        }}
      />

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
          <span style={{ fontFamily: sans, fontSize: 16, fontWeight: 600, color: "#fff" }}>
            quickpay
          </span>
          <span
            style={{
              fontFamily: sans,
              fontSize: 10,
              fontWeight: 600,
              color: "#fff",
              backgroundColor: "#5865f2",
              borderRadius: 4,
              padding: "2px 5px",
            }}
          >
            APP
          </span>
          <span style={{ fontFamily: mono, fontSize: 12, color: "#949ba4" }}>{at}</span>
        </div>

        {/* Discord's embed: the colour stub, the title, the description, the
            footer notify.js sets on every one of them. */}
        <div
          style={{
            display: "flex",
            maxWidth: 460,
            backgroundColor: "#2b2d31",
            borderRadius: 4,
            overflow: "hidden",
          }}
        >
          <div style={{ width: 4, backgroundColor: colour, flexShrink: 0 }} />
          <div style={{ padding: "12px 16px", fontFamily: sans }}>
            <p style={{ fontSize: 16, fontWeight: 600, color: "#fff" }}>{title}</p>
            <p style={{ fontSize: 15, lineHeight: 1.4, color: "#dbdee1", marginTop: 4 }}>
              {body}
            </p>
            <p style={{ fontSize: 12, color: "#949ba4", marginTop: 8 }}>quickpay</p>
          </div>
        </div>
      </div>
    </div>
  );
};
