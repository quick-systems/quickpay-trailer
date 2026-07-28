import { Easing, interpolate } from "remotion";

/**
 * The film's motion vocabulary. Four curves, three helpers, and a rule: one
 * element animates at most two properties, and it is finished inside half a
 * second. Long settles and stacked properties are what make motion graphics
 * read as motion graphics — the goal here is for the product to look like it
 * is simply there, arriving.
 */

/** Hero settle. Fast off the mark, long tail. Everything type-related uses it. */
export const OUT = Easing.bezier(0.16, 1, 0.3, 1);
/** Interface speed. Shorter tail than OUT, for panels and rows. */
export const SNAP = Easing.bezier(0.2, 0.9, 0.2, 1);
/** Symmetric, for anything that has to travel a distance and stop. */
export const GLIDE = Easing.bezier(0.62, 0, 0.24, 1);
/** Near-linear drift, only for the background. */
export const DRIFT = Easing.bezier(0.4, 0, 0.6, 1);

/** interpolate with both ends clamped — the only kind this film uses. */
export const ease = (
  frame: number,
  range: readonly [number, number] | readonly number[],
  values: readonly number[],
  easing = OUT,
) =>
  interpolate(frame, range as number[], values as number[], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

/** The same, for values interpolate() reads as strings (translate, scale). */
export const easeStr = (
  frame: number,
  range: readonly [number, number] | readonly number[],
  values: readonly string[],
  easing = OUT,
) =>
  interpolate(frame, range as number[], values as unknown as number[], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } as any) as unknown as string;

/**
 * The default entrance: up a few pixels while fading. 14 frames — under half a
 * second — because an entrance the eye can follow to its end is an entrance
 * that draws attention to itself.
 */
export const rise = (frame: number, delay = 0, distance = 14, duration = 14) => ({
  opacity: ease(frame, [delay, delay + duration * 0.8], [0, 1]),
  translate: easeStr(
    frame,
    [delay, delay + duration],
    [`0px ${distance}px`, "0px 0px"],
  ),
});

/** Fade with no movement, for anything already in position. */
export const fade = (frame: number, delay = 0, duration = 12) =>
  ease(frame, [delay, delay + duration], [0, 1]);

/**
 * A wipe from the bottom edge. Type stays at full opacity for every frame it
 * is on screen, which keeps it crisp where a fade spends half its life grey.
 */
export const wipeUp = (frame: number, delay = 0, duration = 20) =>
  `inset(${ease(frame, [delay, delay + duration], [100, 0], OUT)}% 0% -25% 0%)`;

/** Left-to-right wipe, for rules and progress. */
export const wipeRight = (frame: number, delay = 0, duration = 20) =>
  `inset(0% ${ease(frame, [delay, delay + duration], [100, 0], GLIDE)}% 0% 0%)`;

/** Stagger helper: nth item's delay, capped so long lists never drag. */
export const nth = (index: number, step = 3, base = 0, cap = 8) =>
  base + Math.min(index, cap) * step;

/**
 * A scale kick on the beat, decaying before the next one arrives. The attack
 * is instantaneous and the amplitude is around one percent: enough that the
 * eye reads the frame as moving with the track, small enough that nothing
 * appears to change size. Anything larger and type starts to throb.
 *
 * `frame` must be absolute — the film's beat grid starts at frame 0, so a
 * Sequence-relative frame would put the kicks wherever the shot happens to
 * begin. Shot takes an `offset` for exactly this reason.
 */
export const beatPulse = (
  frame: number,
  framesPerBeat: number,
  { every = 1, amount = 0.012, decay = 10 } = {},
) => {
  const period = framesPerBeat * every;
  const since = frame - Math.floor(frame / period) * period;

  return 1 + amount * Math.exp(-since / decay);
};
