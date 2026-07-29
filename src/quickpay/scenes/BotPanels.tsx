import { AbsoluteFill } from "remotion";
import { DashboardPanel, HelpPanel } from "../real/DiscordPanels";
import { Title } from "../ui";

/** Both cards are drawn at Discord's metrics and scaled up as one piece. */
const GAP = 28;
const PANEL_WIDTH = 620;
/** Height of the taller of the two, so the wrapper reserves the right space. */
const PANEL_HEIGHT = 398;
const SCALE = 1.38;

/**
 * The first half of the "new look" claim, and the shot that makes it checkable:
 * `/help` and `/dashboard`, in the Components V2 containers the bot builds now.
 *
 * The difference is visible without knowing what changed. The accent is a full
 * edge rather than a stub, headings are headings because `##` is a heading in a
 * V2 text component, the footnote is real subtext, and the dashboard link is a
 * button pinned inside the card instead of a link in a sentence.
 */
export const BotPanels: React.FC = () => (
  <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 46 }}>
    <Title eyebrow="The bot">Rebuilt, message by message.</Title>

    <div
      style={{
        width: (PANEL_WIDTH * 2 + GAP) * SCALE,
        height: PANEL_HEIGHT * SCALE,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          height: PANEL_HEIGHT,
          gap: GAP,
          width: PANEL_WIDTH * 2 + GAP,
          transformOrigin: "top left",
          scale: SCALE,
        }}
      >
        <div style={{ boxShadow: "0 40px 100px rgba(0,0,0,0.55)", borderRadius: 14 }}>
          <HelpPanel delay={3} />
        </div>
        <div style={{ boxShadow: "0 40px 100px rgba(0,0,0,0.55)", borderRadius: 14 }}>
          <DashboardPanel delay={13} />
        </div>
      </div>
    </div>
  </AbsoluteFill>
);
