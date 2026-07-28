import { AbsoluteFill, interpolateColors, useCurrentFrame } from "remotion";
import { GLIDE, OUT, SNAP, ease, easeStr, fade } from "../anim";
import { ACCENT, BEAT, BRAND, mono, sans } from "../theme";
import { Kicker } from "../ui";

/**
 * The four steps of quickpay's own "life of a sale", in its own words, each
 * with the one detail a seller wants at that step: whose account it lands on,
 * how fast it is recorded, what the buyer gets, and who pays them out.
 */
const STATIONS = [
  { name: "Checkout", note: "on your Stripe" },
  { name: "Webhook", note: "recorded instantly" },
  { name: "Delivery", note: "role + DM, automatic" },
  { name: "Payout", note: "to your bank" },
];

const RAIL_WIDTH = 1320;

/**
 * The payment leaves half a beat into the shot and reaches a station every
 * three-quarters of a beat after that — twice the old pace, so the whole trip
 * is over inside two and a half seconds and the shot ends on the result rather
 * than on the travel.
 */
const arrivalOf = (index: number) => Math.round((0.5 + index * 0.75) * BEAT);
const PULSE_START = arrivalOf(0);
const PULSE_END = arrivalOf(STATIONS.length - 1);

/** Stations sit at the ends of the rail and evenly between them. */
const positionOf = (index: number) => index / (STATIONS.length - 1);

/**
 * One payment, end to end: a hairline, four marks and the amount moving
 * between them. The line fills behind the money as it goes, which is the whole
 * idea — there is nothing else in the frame to carry it.
 */
export const Rail: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 0 }}>
      <div style={{ position: "absolute", top: 336 }}>
        <Kicker delay={2}>One sale, end to end</Kicker>
      </div>

      <div style={{ width: RAIL_WIDTH, position: "relative" }}>
        <div
          style={{
            position: "relative",
            height: 1,
            backgroundColor: "rgba(255,255,255,0.11)",
          }}
        >
          <Fill />

          {STATIONS.map((station, index) => (
            <Station
              key={station.name}
              name={station.name}
              note={station.note}
              left={positionOf(index)}
              arrival={arrivalOf(index)}
            />
          ))}

          <Money />
        </div>
      </div>

      <p
        style={{
          position: "absolute",
          top: 728,
          fontFamily: sans,
          fontSize: 31,
          fontWeight: 500,
          letterSpacing: "-0.02em",
          color: "rgba(255,255,255,0.46)",
          opacity: fade(frame, PULSE_END + 4, 14),
          translate: easeStr(
            frame,
            [PULSE_END + 4, PULSE_END + 24],
            ["0px 12px", "0px 0px"],
            SNAP,
          ),
        }}
      >
        Stripe settles to your bank on its own schedule.
      </p>
    </AbsoluteFill>
  );
};

/** The line the money has already crossed. */
const Fill: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        transformOrigin: "left center",
        background: `linear-gradient(90deg, ${BRAND}, ${ACCENT})`,
        scale: easeStr(frame, [PULSE_START, PULSE_END], ["0 1", "1 1"], GLIDE),
      }}
    />
  );
};

/** A mark, its name and its note. All come up as the money reaches them. */
const Station: React.FC<{
  name: string;
  note: string;
  left: number;
  arrival: number;
}> = ({ name, note, left, arrival }) => {
  const frame = useCurrentFrame();

  return (
    <div style={{ position: "absolute", top: "50%", left: `${left * 100}%` }}>
      {/* The ring that snaps open as the money lands, then fades out. */}
      <div
        style={{
          position: "absolute",
          width: 9,
          height: 9,
          marginTop: -4.5,
          marginLeft: -4.5,
          borderRadius: 9999,
          border: `1px solid ${ACCENT}`,
          opacity: ease(frame, [arrival, arrival + 22], [0.85, 0], OUT),
          scale: ease(frame, [arrival, arrival + 22], [1, 4.2], OUT),
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 9,
          height: 9,
          marginTop: -4.5,
          marginLeft: -4.5,
          borderRadius: 9999,
          backgroundColor: ACCENT,
          opacity: ease(frame, [arrival - 6, arrival + 6], [0.14, 1], OUT),
          scale: ease(frame, [arrival - 6, arrival + 12], [0.7, 1], OUT),
        }}
      />
      <div style={{ position: "absolute", top: 42, width: 340, marginLeft: -170 }}>
        <div
          style={{
            textAlign: "center",
            fontFamily: mono,
            fontSize: 22,
            fontWeight: 500,
            letterSpacing: "0.3em",
            textIndent: "0.3em",
            textTransform: "uppercase",
            color: interpolateColors(
              frame,
              [arrival - 6, arrival + 14],
              ["rgba(255,255,255,0.16)", "rgba(255,255,255,0.92)"],
            ),
          }}
        >
          {name}
        </div>
        <div
          style={{
            marginTop: 14,
            textAlign: "center",
            fontFamily: sans,
            fontSize: 21,
            fontWeight: 500,
            letterSpacing: "-0.01em",
            color: "rgba(255,255,255,0.42)",
            opacity: fade(frame, arrival + 4, 14),
            translate: easeStr(
              frame,
              [arrival + 4, arrival + 22],
              ["0px 8px", "0px 0px"],
              SNAP,
            ),
          }}
        >
          {note}
        </div>
      </div>
    </div>
  );
};

/**
 * The payment itself. A soft leading glow with a gradient tail behind it, so
 * the speed reads as light smearing rather than as a stack of ghosted copies.
 */
const Money: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        position: "absolute",
        top: "50%",
        left: easeStr(frame, [PULSE_START, PULSE_END], ["0%", "100%"], GLIDE),
        opacity: ease(
          frame,
          [PULSE_START - 8, PULSE_START + 4, PULSE_END + 8, PULSE_END + 22],
          [0, 1, 1, 0],
        ),
      }}
    >
      <div
        style={{
          position: "absolute",
          right: 0,
          top: -1.5,
          width: 210,
          height: 3,
          borderRadius: 2,
          background: `linear-gradient(90deg, transparent, ${ACCENT}00, ${ACCENT}c0)`,
          filter: "blur(2px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 13,
          height: 13,
          marginTop: -6.5,
          marginLeft: -6.5,
          borderRadius: 9999,
          backgroundColor: "#fff",
          boxShadow: `0 0 22px ${ACCENT}, 0 0 64px ${BRAND}`,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 32,
          left: "50%",
          marginLeft: -90,
          width: 180,
          textAlign: "center",
          fontFamily: mono,
          fontSize: 25,
          fontWeight: 500,
          color: "#fff",
        }}
      >
        $24.99
      </div>
    </div>
  );
};
