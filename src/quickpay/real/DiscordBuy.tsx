import { Img, staticFile, useCurrentFrame } from "remotion";
import { SNAP, ease, easeStr, fade } from "../anim";
import { BEAT } from "../theme";

/**
 * The bot's /buy flow, using its real strings and its real embed colour
 * (VIOLET = 0xb66dff) from quickpay-bot/src/index.js. Three states, each one
 * an actual reply the bot sends:
 *
 *   buy()            -> "Choose a product to buy:" + the product select
 *   handleBuySelect  -> "Almost there" + the Pay now link
 *   deliverPending   -> "Payment complete", edited into the same message
 *
 * Discord's own chrome (surface colours, the APP tag, link blue) is drawn to
 * match its dark theme.
 */

const VIOLET = "#b66dff";
const EMBED_BG = "#2b2d31";
const LINK = "#00a8fc";
const BODY = "#dbdee1";

/** Card is drawn at Discord's own metrics, then scaled as one piece. */
export const NATURAL = { width: 830, height: 292 };

/** State changes on the shot's own beats — 1.25 and 2.5 in. */
export const SELECT = Math.round(1.25 * BEAT);
export const PAID = Math.round(2.5 * BEAT);

const PRODUCTS = [
  { name: "VIP Rank", price: "24.99", currency: "USD" },
  { name: "Colour role", price: "4.99", currency: "USD" },
];

export const DiscordBuy: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        width: NATURAL.width,
        height: NATURAL.height,
        backgroundColor: "#313338",
        borderRadius: 14,
        overflow: "hidden",
        padding: "24px 24px 0",
        fontFamily: "Geist",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ display: "flex", gap: 16, flex: 1 }}>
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
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 16, fontWeight: 600, color: "#fff" }}>quickpay</span>
            <span
              style={{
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
            <span style={{ fontSize: 12, color: "#949ba4" }}>Only you can see this</span>
          </div>

          <div style={{ position: "relative", marginTop: 10, height: 184 }}>
            <Reply from={0} to={SELECT}>
              <Embed description="Choose a product to buy:" />
              <SelectMenu />
            </Reply>

            <Reply from={SELECT} to={PAID}>
              <Embed
                title="Almost there"
                description={
                  <>
                    Your payment link is ready:
                    <br />
                    <br />
                    <b style={{ color: LINK }}>Pay now</b>
                    <br />
                    <br />
                    Complete it in your browser. Once payment succeeds I&apos;ll deliver your
                    product and DM you a confirmation.
                  </>
                }
              />
            </Reply>

            <Reply from={PAID} to={9999}>
              <Embed
                title="Payment complete"
                description={
                  <>
                    Your purchase of <b style={{ color: "#fff" }}>VIP Rank</b> is complete -
                    check your DMs.
                  </>
                }
              />
            </Reply>
          </div>
        </div>
      </div>

      <div style={{ height: 1, backgroundColor: "rgba(255,255,255,0.06)" }} />
      <p style={{ fontSize: 13, color: "#949ba4", padding: "16px 0" }}>
        {frame >= PAID ? "Role granted · delivered automatically" : "Used /buy"}
      </p>
    </div>
  );
};

/**
 * The buyer's DM, arriving as its own card. Copy is the bot's, verbatim from
 * the `Purchase complete` branch — this is the whole promise of the product in
 * two sentences, so it gets its own object on screen rather than a mention.
 */
export const DiscordDm: React.FC<{ delay?: number }> = ({ delay = 0 }) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        width: 470,
        backgroundColor: "#313338",
        borderRadius: 14,
        padding: 20,
        fontFamily: "Geist",
        boxShadow: "0 30px 70px rgba(0,0,0,0.6)",
        border: "1px solid rgba(255,255,255,0.07)",
        opacity: fade(frame, delay, 10),
        translate: easeStr(frame, [delay, delay + 20], ["24px 0px", "0px 0px"], SNAP),
      }}
    >
      <p
        style={{
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: "0.14em",
          color: "#949ba4",
          marginBottom: 12,
        }}
      >
        DIRECT MESSAGE
      </p>
      <Embed
        title="Purchase complete"
        description={
          <>
            Your purchase of <b style={{ color: "#fff" }}>VIP Rank</b> is complete. Thanks for
            your support!
            <br />
            <br />
            You have been given your role.
          </>
        }
      />
    </div>
  );
};

/** One state of the ephemeral reply, crossfading to the next. */
const Reply: React.FC<{ children: React.ReactNode; from: number; to: number }> = ({
  children,
  from,
  to,
}) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity: ease(frame, [from, from + 8, to - 7, to - 1], [0, 1, 1, 0], SNAP),
        translate: easeStr(frame, [from, from + 14], ["0px 10px", "0px 0px"], SNAP),
      }}
    >
      {children}
    </div>
  );
};

/** Discord's embed: colour bar on the left, title, description. */
const Embed: React.FC<{ title?: string; description: React.ReactNode }> = ({
  title,
  description,
}) => (
  <div
    style={{
      display: "flex",
      backgroundColor: EMBED_BG,
      borderRadius: 4,
      overflow: "hidden",
      maxWidth: 520,
    }}
  >
    <div style={{ width: 4, backgroundColor: VIOLET, flexShrink: 0 }} />
    <div style={{ padding: "14px 16px 14px 12px" }}>
      {title ? (
        <p style={{ fontSize: 16, fontWeight: 600, color: "#fff", marginBottom: 6 }}>{title}</p>
      ) : null}
      <p style={{ fontSize: 15, lineHeight: 1.375, color: BODY }}>{description}</p>
    </div>
  </div>
);

/** The product picker: placeholder and option labels the bot actually sets. */
const SelectMenu: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div style={{ maxWidth: 520, marginTop: 8 }}>
      <div
        style={{
          height: 38,
          borderRadius: 4,
          backgroundColor: "#1e1f22",
          border: "1px solid rgba(0,0,0,0.35)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 12px",
          fontSize: 14,
          color: "#b5bac1",
        }}
      >
        Select a product
        <span style={{ fontSize: 11 }}>▾</span>
      </div>

      <div
        style={{
          marginTop: 6,
          borderRadius: 4,
          backgroundColor: "#2b2d31",
          border: "1px solid rgba(0,0,0,0.35)",
          overflow: "hidden",
          opacity: fade(frame, 8, 10),
        }}
      >
        {PRODUCTS.map((product, index) => (
          <div
            key={product.name}
            style={{
              padding: "8px 12px",
              backgroundColor:
                index === 0 && frame >= 16 ? "rgba(255,255,255,0.06)" : "transparent",
            }}
          >
            <p style={{ fontSize: 14, fontWeight: 500, color: "#f2f3f5" }}>{product.name}</p>
            <p style={{ fontSize: 12, color: "#b5bac1", marginTop: 2 }}>
              {product.price} {product.currency}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
