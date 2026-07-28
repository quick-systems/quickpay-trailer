import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { ease } from "./anim";
import { Background } from "./Background";
import { Close } from "./scenes/Close";
import { Embed } from "./scenes/Embed";
import { Included } from "./scenes/Included";
import { Money } from "./scenes/Money";
import { Open } from "./scenes/Open";
import { FeeFree, FeePro } from "./scenes/Pricing";
import { ProductDashboard } from "./scenes/ProductDashboard";
import { ProductSale } from "./scenes/ProductSale";
import { ProductWebsite } from "./scenes/ProductWebsite";
import { Rail } from "./scenes/Rail";
import { AUDIO_TRIM_FRAMES, SCENES, TOTAL_DURATION } from "./theme";
import { Cut, Statement } from "./ui";

/**
 * Twelve shots, every cut on a beat of "obylx - binx.mp3". The background runs
 * unbroken underneath so the film reads as one move through the product rather
 * than as a sequence of slides.
 *
 * Six of the twelve are the product itself and two more are claims about it;
 * the film says what it has to in words exactly twice, at the open and in the
 * breakdown. Everything else is the thing working.
 */
export const Trailer: React.FC = () => {
  return (
    <AbsoluteFill>
      {/*
        Trimmed to the downbeat at 206.801s. The track runs out at beat 40.5,
        which is why the film does. Short lift in, longer settle out, so it
        neither starts nor ends mid-bar with the level still up.
      */}
      <Audio
        src={staticFile("obylx - binx.mp3")}
        trimBefore={AUDIO_TRIM_FRAMES}
        volume={(f) =>
          ease(f, [0, 10, TOTAL_DURATION - 46, TOTAL_DURATION - 6], [0, 1, 1, 0])
        }
      />

      <Sequence name="Background">
        <Background />
      </Sequence>

      <Cut name="1 · Logo" scene={SCENES.open} enter={4} lift={0}>
        <Open />
      </Cut>

      {/*
        The three shots that are nothing but a claim — this one, the statement
        in the breakdown, and the capability list — creep in over their whole
        length and take a small kick on each beat. A held frame of type is the
        easiest thing in a trailer to stop watching; moving it with the track
        is what keeps an eye on it. The product shots do not do this: a
        screenshot that breathes reads as broken, not as alive.
      */}
      <Cut name="2 · Thesis" scene={SCENES.hero} push={0.05} pulse={{ amount: 0.011 }}>
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
          <Statement size={118} stagger={2} travel={13} accentFrom={5}>
            {"The payment layer\nfor your Discord server."}
          </Statement>
        </AbsoluteFill>
      </Cut>

      {/* Beat 7 — the drop. The first thing under it is the product working. */}
      <Cut name="3 · A sale" scene={SCENES.sale} push={0.014}>
        <ProductSale />
      </Cut>

      <Cut name="4 · Two tags" scene={SCENES.embed} push={0.01}>
        <Embed />
      </Cut>

      <Cut name="5 · Website" scene={SCENES.website} push={0.014}>
        <ProductWebsite />
      </Cut>

      {/* Beat 19 — the film's one statement, over the track's one breakdown.
          Half-time kick, because the track is barely playing under it. */}
      <Cut
        name="6 · Your money"
        scene={SCENES.money}
        push={0.042}
        pulse={{ every: 2, amount: 0.009 }}
      >
        <Money />
      </Cut>

      <Cut name="7 · The rail" scene={SCENES.rail} push={0.01}>
        <Rail />
      </Cut>

      <Cut name="8 · Dashboard" scene={SCENES.dashboard} push={0.014}>
        <ProductDashboard />
      </Cut>

      {/* Beat 30.5 — the loudest bar in the track carries the capability list. */}
      <Cut
        name="9 · Included"
        scene={SCENES.included}
        push={0.048}
        pulse={{ amount: 0.014 }}
      >
        <Included />
      </Cut>

      <Cut name="10 · 5%" scene={SCENES.feeFree} push={0.05} pulse={{ amount: 0.015 }}>
        <FeeFree />
      </Cut>

      <Cut name="11 · 0%" scene={SCENES.feePro} push={0.05} pulse={{ amount: 0.015 }}>
        <FeePro />
      </Cut>

      {/* Nothing follows, so this one fades to black with the track. */}
      <Cut name="12 · Close" scene={SCENES.close} exit={26} push={0.008}>
        <Close />
      </Cut>
    </AbsoluteFill>
  );
};
