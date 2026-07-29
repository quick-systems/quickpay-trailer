import { AbsoluteFill } from "remotion";
import { Bullet, Title } from "../ui";

/**
 * The other half of the update, and the half nobody screenshots. Six things
 * that are in quickpay today, each one traceable to the file that does it:
 *
 *   signed + replay-guarded   lib/deliver-webhook.js, HMAC over timestamp.body
 *   private targets blocked   the same file's isBlockedHost — SSRF guard
 *   constant time             lib/bot-auth.js, timingSafeEqual on the secret
 *   limits that survive       lib/rate-limit.js, in Postgres, not in memory
 *   returns locked            api/checkout-session, return_url origin match
 *   nothing to take           charges are direct, so there is no balance
 *
 * It lands at b27, at the top of the last full-energy bars before the track
 * falls away — a list is the least cinematic thing in the film and needs the
 * music under it.
 */
const HARDENED = [
  "Signed, replay-guarded webhooks",
  "Private network targets blocked",
  "Constant-time secret checks",
  "Rate limits held in Postgres",
  "Returns locked to your own origin",
  "No card, no balance, nothing to take",
];

export const Hardened: React.FC = () => (
  <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 54 }}>
    <Title eyebrow="Hardened">Nothing here worth stealing.</Title>

    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, auto)",
        columnGap: 96,
        rowGap: 10,
      }}
    >
      {HARDENED.map((item, index) => (
        <Bullet key={item} index={index} base={3} step={3} width={620}>
          {item}
        </Bullet>
      ))}
    </div>
  </AbsoluteFill>
);
