import { AbsoluteFill } from "remotion";
import { Bullet, Title } from "../ui";

/**
 * The shot that answers "is this a toy". Eight capabilities, every one of them
 * shipped and checkable in quickpay today, and — unlike the first cut of this
 * film — none of them something an earlier shot already showed. Delivery, the
 * alerts, the signed callback, refunds and the currencies each have their own
 * shot now, so this list is what is left over rather than a summary.
 *
 * It lands on beat 73.5, under the loudest bar in the track, because a list is
 * the least cinematic thing in the film and needs the music to carry it.
 */
const INCLUDED = [
  "Discount codes with usage limits",
  "Sales CSV export",
  "Whole account export as JSON",
  "A test sender for your webhook",
  "Per-event alert toggles",
  "Payouts, tracked as Stripe sends them",
  "Unlimited servers and sites",
  "No contract, cancel your plan anytime",
];

export const Included: React.FC = () => (
  <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 56 }}>
    <Title eyebrow="Included">Everything else is in the box.</Title>

    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, auto)",
        columnGap: 110,
        rowGap: 10,
      }}
    >
      {INCLUDED.map((item, index) => (
        <Bullet key={item} index={index} base={3} step={2}>
          {item}
        </Bullet>
      ))}
    </div>
  </AbsoluteFill>
);
