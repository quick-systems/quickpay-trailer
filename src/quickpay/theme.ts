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
 * Where the film starts in the track: a downbeat at 176.847s, which is beat 253
 * of the file. The first cut of this trailer opened at beat 296 and ran the
 * last 40.5 beats; saying more about the product than "here it is" needed more
 * track, and 43 beats earlier is the last point before the end where the music
 * drops out for long enough to open on.
 *
 * Measuring the RMS envelope from 176.847s in quarter-beat bins gives the shape
 * every cut below is hung on. Beats are film-relative:
 *
 *   b0.4 – b1.4   the track drops out completely — the cold open sits in it
 *   b1.5, b2.25   two hits, the track slamming back in
 *   b2   – b32    the body, at full energy, accented every fourth beat
 *   b32  – b34.5  falling away
 *   b34.5– b38    the deep breakdown, the quietest stretch in the film
 *   b38  – b43    the rebuild
 *   b43  – b49    an intro passage again, declining
 *   b49  – b50    a hole
 *   b50           the drop — the loudest single onset in the file's second half
 *   b50  – b63.5  full energy, peaks at b58 and b62
 *   b63.5– b65.2  a short second breakdown
 *   b65.2– b79.5  the last rebuild, climbing to b74 — the loudest bar in the file
 *   b79.5– b83.5  outro, decaying to silence at b83.5
 *
 * The track is over at b83.5, which is why the film is: past it there is
 * nothing to cut to.
 */
export const AUDIO_START_SEC = 176.847;
export const AUDIO_TRIM_FRAMES = Math.round(AUDIO_START_SEC * FPS);

/**
 * Cut points in beats. Adjacent shots share a boundary, so there are no gaps.
 * The four that matter: the film's claim about itself lands on the body at b8,
 * the one statement sits in the deep breakdown at b32, the sale opens on the
 * drop at b50, and the capability list takes the loudest bar at b73.5.
 *
 * The order is an argument. The first half is what changed — the bot's new
 * cards, the alerts, the signed callback, what was hardened — because quickpay
 * has been out for a while and "it exists" is no longer the news. The second
 * half, from the drop on, is the product doing its job, which is the same film
 * the first cut was.
 */
const CUTS = {
  open: [0, 4],
  hero: [4, 8],
  turn: [8, 12],
  panels: [12, 18],
  alerts: [18, 23],
  webhook: [23, 27],
  hardened: [27, 32],
  money: [32, 38],
  rail: [38, 43],
  refunds: [43, 46.5],
  currencies: [46.5, 50],
  sale: [50, 56],
  delivery: [56, 60],
  embed: [60, 63.5],
  website: [63.5, 67.5],
  dashboard: [67.5, 73.5],
  included: [73.5, 77.5],
  feeFree: [77.5, 79],
  feeNetwork: [79, 80.5],
  close: [80.5, 83.5],
} as const satisfies Record<string, readonly [number, number]>;

const shot = ([from, to]: readonly [number, number]) => ({
  from: beat(from),
  duration: beat(to) - beat(from),
});

export const SCENES = Object.fromEntries(
  Object.entries(CUTS).map(([name, cut]) => [name, shot(cut)]),
) as Record<keyof typeof CUTS, { from: number; duration: number }>;

/** Beats a shot changes on — the background lifts on each. */
export const IMPACT_BEATS: number[] = Object.values(CUTS).map(([from]) => from);

export const TOTAL_DURATION = beat(83.5);

/**
 * Every number and string the film asserts about the product, in one place,
 * each traced to where it is defined. If one of these changes in quickpay it
 * has to change here — a trailer quoting a stale fee is worse than one that
 * quotes none.
 */
export const PRODUCT = {
  /**
   * planCatalog() in quickpay/src/lib/plans.js: Free takes 5% per sale, Pro
   * 1.5% for 12 USD a month, Network 0% for 29 USD a month. The film shows
   * Free and Network, the two ends of the range.
   */
  freeFee: "5%",
  networkFee: "0%",
  networkPrice: "29",
  url: "quickpay.kotelek.dev",
  /** CURRENCIES, quickpay/src/lib/currencies.js — in the file's own order. */
  currencies: [
    "PLN",
    "EUR",
    "USD",
    "GBP",
    "CAD",
    "AUD",
    "CHF",
    "SEK",
    "NOK",
    "DKK",
    "CZK",
    "BRL",
    "JPY",
  ],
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
