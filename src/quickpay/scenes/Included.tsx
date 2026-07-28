import { AbsoluteFill } from "remotion";
import { Bullet, Title } from "../ui";

/**
 * The shot that answers "is this a toy". Eight capabilities, every one of them
 * shipped and checkable in quickpay today — automatic delivery and refunds
 * from the dashboard, signed webhooks and CSV out of it, discount codes and
 * sale alerts around it, and no cap on how many shops it covers.
 *
 * It lands on beat 30.5, under the loudest bar in the track, because a list is
 * the least cinematic thing in the film and needs the music to carry it.
 */
const INCLUDED = [
  "Automatic role + DM delivery",
  "Signed payment webhooks",
  "Refunds in one click",
  "Sales CSV export",
  "Discount codes",
  "13 currencies",
  "Sale alerts in Discord",
  "Unlimited servers and sites",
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
