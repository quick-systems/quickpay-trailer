import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { ease } from "./anim";
import { Background } from "./Background";
import { Alerts } from "./scenes/Alerts";
import { BotPanels } from "./scenes/BotPanels";
import { Close } from "./scenes/Close";
import { Currencies } from "./scenes/Currencies";
import { Delivery } from "./scenes/Delivery";
import { Embed } from "./scenes/Embed";
import { Hardened } from "./scenes/Hardened";
import { Included } from "./scenes/Included";
import { Money } from "./scenes/Money";
import { Open } from "./scenes/Open";
import { FeeFree, FeeNetwork } from "./scenes/Pricing";
import { ProductDashboard } from "./scenes/ProductDashboard";
import { ProductSale } from "./scenes/ProductSale";
import { ProductWebsite } from "./scenes/ProductWebsite";
import { Rail } from "./scenes/Rail";
import { Refunds } from "./scenes/Refunds";
import { Turn } from "./scenes/Turn";
import { Webhook } from "./scenes/Webhook";
import { AUDIO_TRIM_FRAMES, SCENES, TOTAL_DURATION } from "./theme";
import { Cut, Statement } from "./ui";

/**
 * Twenty shots, every cut on a beat of "obylx - binx.mp3". The background runs
 * unbroken underneath so the film reads as one move through the product rather
 * than as a sequence of slides.
 *
 * It is in two halves and the track draws the line between them. Up to the
 * drop at b50 the film is about what changed — the bot's cards, the alerts, the
 * signed callback, what was hardened — because quickpay has been live long
 * enough that "it exists" is not the news. From the drop on it is the product
 * working, which is what the first cut of this film was end to end.
 *
 * Nine of the twenty shots are the product itself and four are claims about it;
 * the film says something in words only where it has to, and the rest of the
 * time it shows the thing.
 */
export const Trailer: React.FC = () => {
  return (
    <AbsoluteFill>
      {/*
        Trimmed to the downbeat at 176.847s, beat 253 of the file. The track
        runs out at beat 336.5, which is why the film does. Short lift in,
        longer settle out, so it neither starts nor ends mid-bar with the level
        still up.
      */}
      <Audio
        src={staticFile("obylx - binx.mp3")}
        trimBefore={AUDIO_TRIM_FRAMES}
        volume={(f) =>
          ease(f, [0, 8, TOTAL_DURATION - 46, TOTAL_DURATION - 6], [0, 1, 1, 0])
        }
      />

      <Sequence name="Background">
        <Background />
      </Sequence>

      {/* The track drops out from b0.4 to b1.4 and slams back at b1.5 and
          b2.25. The mark arrives in the hole and the rule lands on the hit. */}
      <Cut name="1 · Logo" scene={SCENES.open} enter={6} lift={0}>
        <Open />
      </Cut>

      {/*
        The four shots that are nothing but a claim — this one, the update, the
        statement in the breakdown, and the capability list — creep in over
        their whole length and take a small kick on each beat. A held frame of
        type is the easiest thing in a trailer to stop watching; moving it with
        the track is what keeps an eye on it. The product shots do not do this:
        a screenshot that breathes reads as broken, not as alive.
      */}
      <Cut name="2 · Thesis" scene={SCENES.hero} push={0.05} pulse={{ amount: 0.011 }}>
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
          <Statement size={118} stagger={2} travel={13} accentFrom={5}>
            {"The payment layer\nfor your Discord server."}
          </Statement>
        </AbsoluteFill>
      </Cut>

      {/* What the film is for. Everything to b32 proves the first line and
          everything from b23 to b32 proves the second. */}
      <Cut name="3 · The update" scene={SCENES.turn} push={0.05} pulse={{ amount: 0.012 }}>
        <Turn />
      </Cut>

      <Cut name="4 · The bot" scene={SCENES.panels} push={0.012}>
        <BotPanels />
      </Cut>

      <Cut name="5 · Alerts" scene={SCENES.alerts} push={0.012}>
        <Alerts />
      </Cut>

      <Cut name="6 · Webhooks" scene={SCENES.webhook} push={0.014}>
        <Webhook />
      </Cut>

      <Cut
        name="7 · Hardened"
        scene={SCENES.hardened}
        push={0.045}
        pulse={{ amount: 0.013 }}
      >
        <Hardened />
      </Cut>

      {/* Beat 32 — the film's one statement, over the track's deep breakdown.
          Half-time kick, because the track is barely playing under it. */}
      <Cut
        name="8 · Your money"
        scene={SCENES.money}
        push={0.042}
        pulse={{ every: 2, amount: 0.009 }}
      >
        <Money />
      </Cut>

      <Cut name="9 · The rail" scene={SCENES.rail} push={0.01}>
        <Rail />
      </Cut>

      {/* b43 to b50 is quiet and falling, and there is a hole at b49. Two small
          shots sit in it, so the drop lands on a cut and not mid-thought. */}
      <Cut name="10 · Refunds" scene={SCENES.refunds} push={0.012}>
        <Refunds />
      </Cut>

      <Cut
        name="11 · Currencies"
        scene={SCENES.currencies}
        push={0.04}
        pulse={{ every: 2, amount: 0.01 }}
      >
        <Currencies />
      </Cut>

      {/* Beat 50 — the drop. The first thing under it is the product working. */}
      <Cut name="12 · A sale" scene={SCENES.sale} push={0.014}>
        <ProductSale />
      </Cut>

      <Cut name="13 · Delivered" scene={SCENES.delivery} push={0.012}>
        <Delivery />
      </Cut>

      <Cut name="14 · Two tags" scene={SCENES.embed} push={0.01}>
        <Embed />
      </Cut>

      <Cut name="15 · Website" scene={SCENES.website} push={0.014}>
        <ProductWebsite />
      </Cut>

      <Cut name="16 · Dashboard" scene={SCENES.dashboard} push={0.014}>
        <ProductDashboard />
      </Cut>

      {/* Beat 73.5 — the loudest bar in the track carries the capability list. */}
      <Cut
        name="17 · Included"
        scene={SCENES.included}
        push={0.048}
        pulse={{ amount: 0.014 }}
      >
        <Included />
      </Cut>

      <Cut name="18 · 5%" scene={SCENES.feeFree} push={0.05} pulse={{ amount: 0.015 }}>
        <FeeFree />
      </Cut>

      <Cut name="19 · 0%" scene={SCENES.feeNetwork} push={0.05} pulse={{ amount: 0.015 }}>
        <FeeNetwork />
      </Cut>

      {/* Nothing follows, so this one fades to black with the track. */}
      <Cut name="20 · Close" scene={SCENES.close} exit={26} push={0.008}>
        <Close />
      </Cut>
    </AbsoluteFill>
  );
};
