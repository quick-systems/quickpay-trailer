import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { DRIFT, GLIDE, OUT, SNAP, beatPulse, ease, easeStr, fade, nth, wipeRight } from "./anim";
import { ACCENT, BEAT, HAIRLINE, mono, sans, SURFACE } from "./theme";

/**
 * A shot is on at full strength from its first frame to its last, and every
 * arrival inside it is done by the elements themselves.
 *
 * Neither of the obvious alternatives works here. Fading a shot out before its
 * boundary leaves a hole the next shot then has to climb out of — a third of a
 * second of murk on every cut. Holding it past the boundary instead puts two
 * transparent shots on screen at once, and the outgoing screenshot ghosts
 * straight through the incoming type. On a film cut to a beat, the cut wants
 * to be a cut: one frame the dashboard, the next frame the list.
 *
 * `enter` and `exit` exist for the two shots with nothing on the other side of
 * them — the film fades up from black and back down to it.
 */
export const Shot: React.FC<{
  children: React.ReactNode;
  durationInFrames: number;
  enter?: number;
  exit?: number;
  /** Scale gained across the whole shot. Kept under 1% on type. */
  push?: number;
  /** Scale the shot starts under, settled out in the first 20 frames. */
  lift?: number;
  /** Beat kick. `every` is in beats; omit the prop for a shot that holds still. */
  pulse?: { every?: number; amount?: number; decay?: number };
  /** Absolute frame this shot starts on, so the beat grid stays the film's. */
  offset?: number;
}> = ({
  children,
  durationInFrames,
  enter = 0,
  exit = 0,
  push = 0.012,
  lift = 0.012,
  pulse,
  offset = 0,
}) => {
  const frame = useCurrentFrame();

  const settle = ease(frame, [0, 20], [1 - lift, 1], OUT);
  const drift = ease(frame, [0, durationInFrames], [1, 1 + push], DRIFT);
  const kick = pulse ? beatPulse(frame + offset, BEAT, pulse) : 1;

  const stops = enter > 0 ? [0, enter] : [0];
  const levels = enter > 0 ? [0, 1] : [1];

  if (exit > 0) {
    stops.push(durationInFrames - exit, durationInFrames);
    levels.push(1, 0);
  } else {
    stops.push(durationInFrames);
    levels.push(1);
  }

  return (
    <AbsoluteFill
      style={{
        opacity: ease(frame, stops, levels, SNAP),
        scale: settle * drift * kick,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/**
 * One shot in the film: a Sequence and the Shot inside it, occupying exactly
 * the slot theme.ts gave it. Written as one component because the Sequence's
 * duration and the Shot's have to agree and the Shot needs the Sequence's
 * start frame to find the beat grid — twelve hand-written pairs would be
 * twelve chances to get one of those wrong.
 */
export const Cut: React.FC<{
  name: string;
  scene: { from: number; duration: number };
  children: React.ReactNode;
  enter?: number;
  exit?: number;
  push?: number;
  lift?: number;
  pulse?: { every?: number; amount?: number; decay?: number };
}> = ({ name, scene, children, enter, exit, push, lift, pulse }) => (
  <Sequence name={name} from={scene.from} durationInFrames={scene.duration}>
    <Shot
      durationInFrames={scene.duration}
      enter={enter}
      exit={exit}
      push={push}
      lift={lift}
      pulse={pulse}
      offset={scene.from}
    >
      {children}
    </Shot>
  </Sequence>
);

/**
 * The full-frame line. Each word rises from behind its own edge — a mask
 * reveal keeps the type at full opacity for every frame it is on screen,
 * where a fade spends half its life grey. 16 frames of travel, 3 of stagger:
 * the sentence is complete before the eye has finished the first word.
 *
 * Line breaks are written in the string as `\n` rather than left to flex-wrap,
 * because where a headline breaks is a typographic decision and a container
 * width is a bad way to make it.
 */
export const Statement: React.FC<{
  children: string;
  size?: number;
  delay?: number;
  stagger?: number;
  weight?: number;
  /** Frames a word takes to clear its mask. Short, on a shot after a hard cut. */
  travel?: number;
  /** Index of the one word that gets the violet sheen, if any. */
  sheenWord?: number;
  /** Words from this index on are set in the accent. */
  accentFrom?: number;
}> = ({
  children,
  size = 150,
  delay = 0,
  stagger = 3,
  weight = 600,
  travel = 16,
  sheenWord,
  accentFrom,
}) => {
  const frame = useCurrentFrame();
  const lines = children.split("\n");

  let cursor = 0;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: size * 0.14,
        fontFamily: sans,
        fontSize: size,
        fontWeight: weight,
        lineHeight: 1,
        letterSpacing: "-0.045em",
        color: "#fff",
        textAlign: "center",
      }}
    >
      {lines.map((line, lineIndex) => (
        <div
          key={`${line}-${lineIndex}`}
          style={{ display: "flex", justifyContent: "center", gap: size * 0.23 }}
        >
          {line.split(" ").map((word) => {
            const index = cursor++;

            return (
              <span
                key={`${word}-${index}`}
                style={{
                  display: "inline-block",
                  overflow: "hidden",
                  paddingBottom: size * 0.17,
                  marginBottom: -size * 0.17,
                }}
              >
                <span
                  style={{
                    display: "inline-block",
                    color:
                      accentFrom !== undefined && index >= accentFrom ? ACCENT : undefined,
                    translate: easeStr(
                      frame,
                      [delay + index * stagger, delay + index * stagger + travel],
                      [`0px ${size * 1.1}px`, "0px 0px"],
                    ),
                  }}
                >
                  {index === sheenWord ? (
                    <Sheen delay={delay + index * stagger + 4}>{word}</Sheen>
                  ) : (
                    word
                  )}
                </span>
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

/**
 * The heading over a product shot. Smaller than the film's statements on
 * purpose — the screen underneath is the subject, and a title competing with
 * it for size is the fastest way to make a product shot look like a slide.
 *
 * It arrives in about eight frames because the cut into it is a hard one:
 * whatever a shot does in its first quarter-second is what the cut feels like,
 * and a title still climbing out of its mask leaves the frame empty on a beat.
 */
export const Title: React.FC<{
  children: string;
  eyebrow?: string;
  delay?: number;
  size?: number;
}> = ({ children, eyebrow, delay = 0, size = 54 }) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 16,
    }}
  >
    {eyebrow ? (
      <Kicker delay={delay} size={16} duration={8}>
        {eyebrow}
      </Kicker>
    ) : null}
    <Statement size={size} delay={delay} stagger={1} travel={10}>
      {children}
    </Statement>
  </div>
);

/** The violet-through-white sheen quickpay runs across one word. */
export const Sheen: React.FC<{ children: React.ReactNode; delay?: number }> = ({
  children,
  delay = 0,
}) => {
  const frame = useCurrentFrame();

  return (
    <span
      style={{
        backgroundImage: `linear-gradient(100deg, #fff 18%, ${ACCENT} 46%, #fff 74%)`,
        backgroundSize: "240% auto",
        backgroundPositionX: easeStr(frame, [delay, delay + 34], ["0%", "240%"], GLIDE),
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        color: "transparent",
      }}
    >
      {children}
    </span>
  );
};

/** Small mono caption. The only other type size in the film. */
export const Kicker: React.FC<{
  children: React.ReactNode;
  delay?: number;
  size?: number;
  color?: string;
  duration?: number;
}> = ({
  children,
  delay = 0,
  size = 19,
  color = "rgba(255,255,255,0.38)",
  duration = 12,
}) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        fontFamily: mono,
        fontSize: size,
        fontWeight: 500,
        letterSpacing: "0.36em",
        textIndent: "0.36em",
        textTransform: "uppercase",
        whiteSpace: "nowrap",
        color,
        opacity: fade(frame, delay, duration),
      }}
    >
      {children}
    </div>
  );
};

/** Hairline that wipes outward from its centre. */
export const Rule: React.FC<{
  delay?: number;
  duration?: number;
  width?: number | string;
}> = ({ delay = 0, duration = 22, width = 520 }) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        width,
        height: 1,
        background: `linear-gradient(90deg, transparent, ${ACCENT}99, transparent)`,
        scale: easeStr(frame, [delay, delay + duration], ["0 1", "1 1"], GLIDE),
      }}
    />
  );
};

/**
 * Logo mark plus the `quick`/`pay` mono wordmark. The mark ships with about a
 * quarter of its canvas as transparent padding, so it is drawn at 1.9× the cap
 * height to sit optically level with the type beside it.
 */
export const Wordmark: React.FC<{ size?: number; gap?: number }> = ({
  size = 56,
  gap = 0,
}) => (
  <div style={{ display: "flex", alignItems: "center", gap }}>
    <Img
      src={staticFile("logo.webp")}
      style={{ width: size * 1.9, height: size * 1.9, marginLeft: -size * 0.24 }}
    />
    <span
      style={{
        fontFamily: mono,
        fontSize: size,
        fontWeight: 700,
        letterSpacing: "0.16em",
        textIndent: "0.16em",
        color: "#fff",
        whiteSpace: "nowrap",
      }}
    >
      quick<span style={{ color: ACCENT }}>pay</span>
    </span>
  </div>
);

/**
 * The surface every product screen sits on. One hairline, one shadow, and a
 * lit top edge — the same trick a window manager uses to make a panel read as
 * floating without a drop shadow heavy enough to muddy the background.
 */
export const Panel: React.FC<{
  children?: React.ReactNode;
  src?: string;
  width: number | string;
  delay?: number;
  padding?: number;
  radius?: number;
}> = ({ children, src, width, delay = 0, padding = 0, radius = 22 }) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        position: "relative",
        width,
        borderRadius: radius,
        overflow: "hidden",
        backgroundColor: SURFACE,
        border: `1px solid ${HAIRLINE}`,
        padding: src ? 0 : padding,
        boxShadow: "0 32px 80px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.02)",
        opacity: fade(frame, delay, 12),
        translate: easeStr(frame, [delay, delay + 20], ["0px 18px", "0px 0px"], SNAP),
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "12%",
          right: "12%",
          height: 1,
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.22), transparent)",
          zIndex: 2,
        }}
      />
      {src ? (
        <Img src={staticFile(src)} style={{ width: "100%", display: "block" }} />
      ) : (
        children
      )}
    </div>
  );
};

/**
 * A number that counts to its value and stops. Formatted by the caller so the
 * digit count never changes mid-count — a width that jitters is the tell that
 * gives away a fake counter.
 */
export const Counter: React.FC<{
  to: number;
  delay?: number;
  duration?: number;
  format?: (value: number) => string;
  style?: React.CSSProperties;
}> = ({ to, delay = 0, duration = 30, format = (v) => String(Math.round(v)), style }) => {
  const frame = useCurrentFrame();

  return (
    <span style={{ fontVariantNumeric: "tabular-nums", ...style }}>
      {format(ease(frame, [delay, delay + duration], [0, to], OUT))}
    </span>
  );
};

/**
 * One line of the capability list: a violet tick, the claim, and a hairline
 * that draws under it. Items wipe in rather than fade so the list reads as
 * being written, which holds the eye for the two seconds it is up.
 */
export const Bullet: React.FC<{
  children: React.ReactNode;
  index: number;
  base?: number;
  step?: number;
  width?: number;
}> = ({ children, index, base = 0, step = 3, width = 550 }) => {
  const frame = useCurrentFrame();
  const delay = nth(index, step, base, 99);

  return (
    <div
      style={{
        position: "relative",
        width,
        display: "flex",
        alignItems: "center",
        gap: 18,
        paddingBottom: 22,
        opacity: fade(frame, delay, 10),
        translate: easeStr(frame, [delay, delay + 18], ["0px 10px", "0px 0px"], SNAP),
      }}
    >
      <Tick delay={delay + 2} size={21} />
      <span
        style={{
          fontFamily: sans,
          fontSize: 31,
          fontWeight: 500,
          letterSpacing: "-0.015em",
          color: "rgba(255,255,255,0.92)",
          whiteSpace: "nowrap",
        }}
      >
        {children}
      </span>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 1,
          backgroundColor: "rgba(255,255,255,0.08)",
          clipPath: wipeRight(frame, delay + 2, 26),
        }}
      />
    </div>
  );
};

/** The violet tick. Drawn, not faded — the stroke runs on in five frames. */
export const Tick: React.FC<{ delay?: number; size?: number }> = ({
  delay = 0,
  size = 18,
}) => {
  const frame = useCurrentFrame();
  const length = 24;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      style={{ flexShrink: 0, overflow: "visible" }}
    >
      <path
        d="M3 10.5 L8 15.5 L17 4.5"
        fill="none"
        stroke={ACCENT}
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={length}
        strokeDashoffset={ease(frame, [delay, delay + 12], [length, 0], OUT)}
      />
    </svg>
  );
};
