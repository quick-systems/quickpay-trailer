import { loadFont as loadSans } from "@remotion/google-fonts/Geist";
import { loadFont as loadMono } from "@remotion/google-fonts/GeistMono";

/** Tokens lifted from quickpay's globals.css @theme block. */
export const VOID = "#050008";
export const SURFACE = "#0d0a12";
export const ACCENT = "#b66dff";
export const BRAND = "#611aa8";
export const HAIRLINE = "rgba(255,255,255,0.10)";

export const { fontFamily: sans } = loadSans("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

export const { fontFamily: mono } = loadMono("normal", {
  weights: ["400", "500", "700"],
  subsets: ["latin"],
});

export const FPS = 30;

/**
 * Measured off public/"obylx - binx.mp3" by autocorrelating its onset envelope
 * (fractional lag, refined over the section this film uses): 86.133 BPM with
 * the first beat at 0.6078s. One beat is 20.898 frames at 30 fps — not a whole
 * number, so cut points are kept in beats and rounded to frames once, at the
 * boundary. Rounding each boundary from its absolute beat index means the
 * error stays under half a frame instead of accumulating.
 */
export const BPM = 86.133;
export const FRAMES_PER_BEAT = (FPS * 60) / BPM;
export const BEAT = FRAMES_PER_BEAT;

/** Frame of beat `n`, so the cut can be written in musical time. */
export const beat = (n: number) => Math.round(n * FRAMES_PER_BEAT);

/**
 * Where the film starts in the track: a downbeat at 206.801s. Measuring the
 * RMS envelope from there in quarter-second bins gives the shape every cut
 * below is hung on:
 *
 *   b0.0 – b6.8   intro, and a hole at b6.4 where the track drops out
 *   b7.1          the drop — the loudest single onset in the first half
 *   b7   – b20.4  full energy, peaks at b15.0 and b19.0
 *   b20.4– b22.2  breakdown, the one quiet stretch in the body
 *   b22.2– b36.5  the rebuild, climbing to b31.15 — the loudest bar in the file
 *   b36.5– b40.5  outro, decaying to silence at b40.5
 *
 * The track is over at b40.5, which is why the film is: past it there is
 * nothing to cut to.
 */
export const AUDIO_START_SEC = 206.801;
export const AUDIO_TRIM_FRAMES = Math.round(AUDIO_START_SEC * FPS);

/**
 * Cut points in beats. Adjacent shots share a boundary, so there are no gaps.
 * The three that matter: the first product shot opens on the drop at b7, the
 * one statement in the film sits in the breakdown at b20.5, and the capability
 * list lands on the loudest bar at b31.
 */
const CUTS = {
  open: [0, 3.5],
  hero: [3.5, 7],
  sale: [7, 12.5],
  embed: [12.5, 15],
  website: [15, 19],
  money: [19, 22.5],
  rail: [22.5, 26.5],
  dashboard: [26.5, 30.5],
  included: [30.5, 34.5],
  feeFree: [34.5, 36],
  feePro: [36, 37.5],
  close: [37.5, 40.5],
} as const satisfies Record<string, readonly [number, number]>;

const shot = ([from, to]: readonly [number, number]) => ({
  from: beat(from),
  duration: beat(to) - beat(from),
});

export const SCENES = {
  open: shot(CUTS.open),
  hero: shot(CUTS.hero),
  sale: shot(CUTS.sale),
  embed: shot(CUTS.embed),
  website: shot(CUTS.website),
  money: shot(CUTS.money),
  rail: shot(CUTS.rail),
  dashboard: shot(CUTS.dashboard),
  included: shot(CUTS.included),
  feeFree: shot(CUTS.feeFree),
  feePro: shot(CUTS.feePro),
  close: shot(CUTS.close),
};

/** Beats a shot changes on — the background lifts on each. */
export const IMPACT_BEATS: number[] = Object.values(CUTS).map(([from]) => from);

export const TOTAL_DURATION = beat(40.5);

/**
 * Every number and string the film asserts about the product, in one place,
 * each traced to where it is defined. If one of these changes in quickpay it
 * has to change here — a trailer quoting a stale fee is worse than one that
 * quotes none.
 */
export const PRODUCT = {
  /** FREE_FEE_PERCENT / PRO_FEE_PERCENT / PRO_PRICE_MONTHLY, quickpay/src/lib/fees.js */
  freeFee: "5%",
  proFee: "0%",
  proPrice: "4.99",
  /** PRO_BREAK_EVEN, rendered as $100 on quickpay's own pricing section. */
  breakEven: "100",
  url: "quickpay.kotelek.dev",
  /** The snippet quickpay's dashboard puts on the clipboard, WebsiteButtons.js. */
  snippet: [
    "<quickpay-checkout-button",
    '  website-id="web_8Kd2v"',
    '  checkout-button-id="btn_31Qa"',
    "></quickpay-checkout-button>",
    '<script src="https://quickpay.kotelek.dev/quickpay.v1.js"></script>',
  ],
} as const;

/**
 * Real screenshots replacing the built-in ports. Drop a file into `public/`
 * and name it here; `null` keeps the live component.
 */
export const SHOTS: Record<"sale" | "website" | "dashboard", string | null> = {
  sale: null,
  website: null,
  dashboard: null,
};
