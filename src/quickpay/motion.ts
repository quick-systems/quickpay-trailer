import { IMPACT_BEATS, beat } from "./theme";

/**
 * How recently a shot changed, as a decaying 0→1. The background lifts on
 * this so cuts feel like they land, without anything moving in time with the
 * track — a background that pulses on the beat competes with the type.
 */
export const impactPulse = (frame: number, decay = 18) =>
  IMPACT_BEATS.reduce((sum, b) => {
    const since = frame - beat(b);
    return since < 0 ? sum : sum + Math.exp(-since / decay);
  }, 0);
