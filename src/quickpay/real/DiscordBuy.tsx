import { useCurrentFrame } from "remotion";
import { SNAP, ease, easeStr } from "../anim";
import { BEAT } from "../theme";
import {
  Container,
  Divider,
  GREEN,
  Message,
  Section,
  Select,
  Text,
  VIOLET,
} from "./discord";

/**
 * The bot's `/buy` flow, in the Components V2 cards it now builds. Three
 * states, each one an actual reply from quickpay-bot/src/index.js:
 *
 *   buy()            -> "## Shop", the product list, and the select
 *   handleBuySelect  -> "## Almost there" and the Pay now section
 *   deliverPending   -> "## Payment complete", edited into the same message,
 *                       and green rather than violet
 *
 * Every string below is copied from that file, including the `-#` subtext and
 * the `**bold** · \`code\`` product lines, so this is the real reply rather
 * than an impression of one.
 */

/** Drawn at Discord's own metrics, then scaled as one piece by the scene. */
export const NATURAL = { width: 640, height: 452 };

/** State changes on the shot's own beats. */
export const SELECT = Math.round(1.5 * BEAT);
export const PAID = Math.round(3.25 * BEAT);

/**
 * How tall each state's card is. Discord shrinks a message when it is edited,
 * so the card follows the state instead of reserving room for the tallest one —
 * holding the shop's height through "Payment complete" would leave two thirds
 * of the card empty for the last two seconds of the shot.
 */
const HEIGHTS = { shop: 322, link: 158, done: 108 };

/** api/bot/products, shaped as the select options the bot builds from it. */
const PRODUCTS = [
  { name: "VIP Rank", note: "24.99 USD" },
  { name: "Colour role", note: "4.99 USD" },
];

export const DiscordBuy: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        width: NATURAL.width,
        height: NATURAL.height,
        position: "relative",
      }}
    >
      <Message command="/buy" ephemeral width={NATURAL.width}>
        <div
          style={{
            position: "relative",
            height: ease(
              frame,
              [SELECT - 7, SELECT + 8, PAID - 7, PAID + 8],
              [HEIGHTS.shop, HEIGHTS.link, HEIGHTS.link, HEIGHTS.done],
              SNAP,
            ),
          }}
        >
          <Reply from={0} to={SELECT}>
            <Container accent={VIOLET}>
              <Text>## Shop</Text>
              <Divider />
              <Text>
                {PRODUCTS.map((p) => `**${p.name}** · \`${p.note}\``).join("\n")}
              </Text>
              <Divider />
              <Select
                placeholder="Select a product"
                options={PRODUCTS}
                open
                delay={8}
                highlight={frame >= 20 ? 0 : -1}
              />
            </Container>
          </Reply>

          <Reply from={SELECT} to={PAID}>
            <Container accent={VIOLET}>
              <Text>## Almost there</Text>
              <Divider />
              <Section button="Pay now">
                Your payment link is ready — finish it in your browser.
              </Section>
              <Divider />
              <Text>
                -# Once payment succeeds your product is delivered automatically and you
                get a DM.
              </Text>
            </Container>
          </Reply>

          {/* The same message, edited. Green is the bot's own signal that the
              sale closed — ui.js GREEN, set only on a completed purchase. */}
          <Reply from={PAID} to={9999}>
            <Container accent={GREEN}>
              <Text>## Payment complete</Text>
              <Divider />
              <Text>**VIP Rank** is yours. Check your DMs for the details.</Text>
            </Container>
          </Reply>
        </div>
      </Message>
    </div>
  );
};

/**
 * The DM that lands the moment the role is granted, as its own card. This is
 * the whole promise of the product in three lines, so the film gives it a shot
 * of its own rather than a corner of one.
 */
export const DiscordDelivery: React.FC<{ delay?: number }> = ({ delay = 0 }) => (
  <Message width={620} delay={delay}>
    <Container accent={GREEN} width={540}>
      <Text>## Purchase complete</Text>
      <Divider />
      <Text>{"Thanks for your support — **VIP Rank** is now yours.\n-# Your role has been added in the server."}</Text>
      <Divider />
      <Text>{"### From the seller\nWelcome in. Your perks are live right now — say hi in #vip."}</Text>
    </Container>
  </Message>
);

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
        top: 0,
        left: 0,
        right: 0,
        opacity: ease(frame, [from, from + 8, to - 7, to - 1], [0, 1, 1, 0], SNAP),
        translate: easeStr(frame, [from, from + 14], ["0px 10px", "0px 0px"], SNAP),
      }}
    >
      {children}
    </div>
  );
};
