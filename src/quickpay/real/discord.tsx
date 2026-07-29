import { Img, staticFile, useCurrentFrame } from "remotion";
import { SNAP, easeStr, fade } from "../anim";
import { mono, sans } from "../theme";

/**
 * Discord's Components V2 surface, drawn to match what the bot actually builds
 * in quickpay-bot/src/ui.js. The bot no longer sends embeds: a Container is the
 * coloured card and everything inside it is a real component — text, separators,
 * sections with a button pinned to the right, action rows.
 *
 * That is why these cards look different from the ones the trailer used to
 * show. A V2 container is wider than an embed, its accent is a full-height edge
 * rather than a stub, and its text is Discord markdown, so `##` headings, `-#`
 * subtext and inline `code` all render as themselves.
 *
 * Every colour here is either Discord's own dark theme or one of the three the
 * bot sets: VIOLET for normal replies, GREEN for a completed purchase, RED for
 * a failure.
 */

/** ui.js: VIOLET = 0xb66dff, GREEN = 0x2dd4a7, RED = 0xed4245. */
export const VIOLET = "#b66dff";
export const GREEN = "#2dd4a7";
export const RED = "#ed4245";

/** Discord dark theme. */
const CARD = "#2b2d31";
const CHAT = "#313338";
const SUNKEN = "#1e1f22";
const BODY = "#dbdee1";
const MUTED = "#949ba4";
const BUTTON = "#4e5058";

/** A container is wider than the embed it replaced — this is the desktop cap. */
export const CONTAINER_WIDTH = 560;

/* ------------------------------------------------------------------ markdown */

/**
 * Bold and inline code, which is all the bot's copy uses. A full markdown
 * parser would be an order of magnitude more code for strings we control.
 */
const inline = (source: string): React.ReactNode =>
  source.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, index) => {
    // Recursive, because the bot writes **`/buy`** — bold around inline code.
    if (part.startsWith("**")) {
      return (
        <b key={index} style={{ fontWeight: 700 }}>
          {inline(part.slice(2, -2))}
        </b>
      );
    }

    if (part.startsWith("`")) {
      return (
        <code
          key={index}
          style={{
            fontFamily: mono,
            fontSize: "0.88em",
            backgroundColor: SUNKEN,
            borderRadius: 4,
            padding: "1px 4px",
          }}
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    return <span key={index}>{part}</span>;
  });

/**
 * One text component. Discord's line-level markers decide the size: `##` is a
 * heading, `###` a subheading, `-#` subtext. Anything else is body copy.
 */
export const Text: React.FC<{ children: string }> = ({ children }) => (
  <div style={{ fontFamily: sans }}>
    {children.split("\n").map((line, index) => {
      if (line.startsWith("## ")) {
        return (
          <p
            key={index}
            style={{ fontSize: 20, fontWeight: 700, lineHeight: 1.25, color: "#fff" }}
          >
            {inline(line.slice(3))}
          </p>
        );
      }

      if (line.startsWith("### ")) {
        return (
          <p
            key={index}
            style={{ fontSize: 16, fontWeight: 600, lineHeight: 1.3, color: "#fff" }}
          >
            {inline(line.slice(4))}
          </p>
        );
      }

      if (line.startsWith("-# ")) {
        return (
          <p key={index} style={{ fontSize: 13, lineHeight: 1.4, color: MUTED }}>
            {inline(line.slice(3))}
          </p>
        );
      }

      return (
        <p key={index} style={{ fontSize: 16, lineHeight: 1.4, color: BODY }}>
          {inline(line)}
        </p>
      );
    })}
  </div>
);

/* ---------------------------------------------------------------- components */

/** SeparatorBuilder with a divider — the visible rule between blocks. */
export const Divider: React.FC<{ large?: boolean }> = ({ large = false }) => (
  <div
    style={{
      height: 1,
      backgroundColor: "rgba(255,255,255,0.08)",
      margin: `${large ? 18 : 12}px 0`,
    }}
  />
);

/** SeparatorBuilder without one — space, for lines that belong together. */
export const Gap: React.FC<{ large?: boolean }> = ({ large = false }) => (
  <div style={{ height: large ? 16 : 8 }} />
);

/** Discord's link button: grey, with the little launch glyph. */
export const LinkButton: React.FC<{ children: string }> = ({ children }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 7,
      flexShrink: 0,
      backgroundColor: BUTTON,
      borderRadius: 8,
      padding: "9px 16px",
      fontFamily: sans,
      fontSize: 14,
      fontWeight: 500,
      color: "#fff",
      whiteSpace: "nowrap",
    }}
  >
    {children}
    <svg width={13} height={13} viewBox="0 0 24 24" fill="none">
      <path
        d="M10 6H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4M14 4h6v6M20 4l-9 9"
        stroke="rgba(255,255,255,0.75)"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

/** SectionBuilder: text with its button accessory pinned to the right. */
export const Section: React.FC<{ children: string; button: string }> = ({
  children,
  button,
}) => (
  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
    <div style={{ flex: 1, minWidth: 0 }}>
      <Text>{children}</Text>
    </div>
    <LinkButton>{button}</LinkButton>
  </div>
);

/**
 * The string select the bot puts in an action row. `open` drops the option
 * list, which is the only part of this that is a state rather than a component.
 */
export const Select: React.FC<{
  placeholder: string;
  options?: { name: string; note: string }[];
  open?: boolean;
  highlight?: number;
  delay?: number;
}> = ({ placeholder, options = [], open = false, highlight = -1, delay = 0 }) => {
  const frame = useCurrentFrame();

  return (
    <div>
      <div
        style={{
          height: 40,
          borderRadius: 8,
          backgroundColor: SUNKEN,
          border: "1px solid rgba(0,0,0,0.3)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 12px",
          fontFamily: sans,
          fontSize: 15,
          color: MUTED,
        }}
      >
        {placeholder}
        <span style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>▾</span>
      </div>

      {open ? (
        <div
          style={{
            marginTop: 6,
            borderRadius: 8,
            backgroundColor: CARD,
            border: "1px solid rgba(0,0,0,0.3)",
            overflow: "hidden",
            opacity: fade(frame, delay, 10),
          }}
        >
          {options.map((option, index) => (
            <div
              key={option.name}
              style={{
                padding: "9px 12px",
                fontFamily: sans,
                backgroundColor:
                  index === highlight ? "rgba(255,255,255,0.06)" : "transparent",
              }}
            >
              <p style={{ fontSize: 15, fontWeight: 500, color: "#f2f3f5" }}>
                {option.name}
              </p>
              <p style={{ fontSize: 13, color: "#b5bac1", marginTop: 2 }}>{option.note}</p>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
};

/**
 * ContainerBuilder: the card itself. The accent colour runs the full left edge
 * rather than sitting in a stub beside the text, which is the single clearest
 * difference between a V2 container and the embed it replaced.
 */
export const Container: React.FC<{
  children: React.ReactNode;
  accent?: string;
  width?: number;
}> = ({ children, accent = VIOLET, width = CONTAINER_WIDTH }) => (
  <div
    style={{
      display: "flex",
      width,
      backgroundColor: CARD,
      borderRadius: 8,
      overflow: "hidden",
    }}
  >
    <div style={{ width: 4, backgroundColor: accent, flexShrink: 0 }} />
    <div style={{ flex: 1, minWidth: 0, padding: 16 }}>{children}</div>
  </div>
);

/* --------------------------------------------------------------- chat chrome */

/**
 * The message row a container arrives in: the bot's avatar, its name, the APP
 * tag, and — for everything the bot replies to a command with — the note that
 * only the caller can see it.
 */
export const Message: React.FC<{
  children: React.ReactNode;
  command?: string;
  ephemeral?: boolean;
  width?: number;
  delay?: number;
  padded?: boolean;
}> = ({ children, command, ephemeral = false, width, delay = 0, padded = true }) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        width,
        backgroundColor: CHAT,
        borderRadius: 14,
        padding: padded ? 24 : 0,
        opacity: fade(frame, delay, 10),
        translate: easeStr(frame, [delay, delay + 20], ["0px 18px", "0px 0px"], SNAP),
      }}
    >
      {command ? <Command name={command} /> : null}

      <div style={{ display: "flex", gap: 16 }}>
        <Img
          src={staticFile("logo.webp")}
          style={{
            width: 40,
            height: 40,
            borderRadius: 9999,
            backgroundColor: SUNKEN,
            flexShrink: 0,
          }}
        />

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
            <span style={{ fontFamily: sans, fontSize: 16, fontWeight: 600, color: "#fff" }}>
              quickpay
            </span>
            <span
              style={{
                fontFamily: sans,
                fontSize: 10,
                fontWeight: 600,
                color: "#fff",
                backgroundColor: "#5865f2",
                borderRadius: 4,
                padding: "2px 5px",
              }}
            >
              APP
            </span>
            {ephemeral ? (
              <span style={{ fontFamily: sans, fontSize: 12, color: MUTED }}>
                Only you can see this
              </span>
            ) : null}
          </div>

          {children}
        </div>
      </div>
    </div>
  );
};

/** The "@you used /buy" line Discord puts above an interaction reply. */
const Command: React.FC<{ name: string }> = ({ name }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 6,
      marginBottom: 10,
      paddingLeft: 56,
      fontFamily: sans,
      fontSize: 13,
      color: MUTED,
    }}
  >
    <span style={{ color: "#f2f3f5", fontWeight: 500 }}>xkotelek</span>
    used
    <span style={{ color: "#c9a6ff", fontWeight: 500 }}>{name}</span>
  </div>
);
