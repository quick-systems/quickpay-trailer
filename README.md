<p align="center">
  <img alt="quickpay trailer banner" src="img/banner.png">
</p>

<h1 align="center">quickpay trailer</h1>

<p align="center">
  <strong>The relaunch film for <a href="https://github.com/quick-systems/quickpay">quickpay</a>, in code.</strong>
</p>

<p align="center">
  Fifty-eight seconds, twenty shots, every cut landing on a beat of the track.
  Nothing here is a mockup: the Discord cards, the checkout widget and the
  dashboard are the product's own markup, rendered.
</p>

<p align="center">
  <a href="https://remotion.dev"><img alt="Remotion 4" src="https://img.shields.io/badge/Remotion-4.0-0b84f3?logo=remotion&logoColor=white"></a>
  <a href="https://react.dev"><img alt="React 19" src="https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=black"></a>
  <a href="https://www.typescriptlang.org"><img alt="TypeScript 5.9" src="https://img.shields.io/badge/TypeScript-5.9-3178c6?logo=typescript&logoColor=white"></a>
  <img alt="1920x1080 at 30 fps" src="https://img.shields.io/badge/1920%C3%971080-30%20fps-b66dff">
  <img alt="58 seconds" src="https://img.shields.io/badge/runtime-58s-611aa8">
</p>

<p align="center">
  <a href="https://quickpay.kotelek.dev">Live site</a> &nbsp;&bull;&nbsp;
  <a href="https://discord.gg/HJJtYx3jJT">Discord</a>
</p>

---

## What it is

A Remotion composition that renders the quickpay trailer to a single MP4. It is
a code project rather than a project file: the edit lives in `theme.ts` as a
list of beat numbers, every shot is a React component, and `npx remotion render`
reproduces the same film byte for byte.

The current cut is the **relaunch**. quickpay has been live for a while, so
"it exists" is no longer the news: the first half is what changed, and the
second half, from the drop onward, is the product doing its job.

## The edit is data

The track is *obylx - binx*, measured at **86.133 BPM** with its first beat at
0.6078s. That makes one beat 20.898 frames at 30 fps, which is not a whole
number, so cut points are kept in **beats** and rounded to frames once, at the
boundary:

```ts
// src/quickpay/theme.ts
const CUTS = {
  open:  [0, 4],
  hero:  [4, 8],
  turn:  [8, 12],
  // ...
  close: [80.5, 83.5],
};
```

The film starts 176.847s into the track (its beat 253) and ends when the track
does, at beat 336.5. Everything in between is hung on the RMS envelope measured
from there:

| beats | the track | the film |
|---|---|---|
| 0.4 – 1.4 | drops out completely | the cold open sits in the silence |
| 1.5, 2.25 | two hits, slamming back in | the rule draws and the logo settles |
| 2 – 32 | the body, at full energy | what changed: the bot, alerts, webhooks, hardening |
| 34.5 – 38 | the deep breakdown | *"Your Stripe. Your money."*, the one statement |
| 43 – 49 | quiet, declining, then a hole | refunds and currencies, the small stuff |
| **50** | **the drop** | a sale, happening |
| 50 – 73 | the last build | delivery, the embed, the website, the dashboard |
| 73.5 | the loudest bar in the file | the capability list |
| 79.5 – 83.5 | outro, decaying to silence | 5% on Free, 0% on Network, and the close |

## The shots are the product

Nothing in the film is drawn to *look like* quickpay. The components **are**
quickpay's, ported value for value, each with a comment pointing at the file it
came from:

| shot | drawn from |
|---|---|
| the bot's `/help`, `/dashboard` and `/buy` cards | `quickpay-bot/src/ui.js` and `index.js`, in Components V2 |
| the delivery DM | the bot's `deliveryPanel`, green, seller's message and all |
| the sale alerts | `quickpay/src/lib/notify.js`, still embeds, because they are webhook messages |
| the signed callback | `lib/deliver-webhook.js`, header for header |
| the hardening list | `bot-auth.js`, `rate-limit.js`, `origin.js`, `deliver-webhook.js` |
| the checkout modal | the stylesheet `public/quickpay.v1.js` injects |
| the two-tag snippet | what the dashboard puts on the clipboard |
| the sales screen | `app/dash/sales/page.js`, class for class |
| the fees and the currencies | `lib/plans.js` and `lib/currencies.js` |

Every number the film asserts lives in one place, `PRODUCT` in `theme.ts`, so
a stale claim is one edit to fix. A trailer quoting the wrong fee is worse than
one quoting none.

## Repository layout

```
img/banner.png            this README's banner, rendered from src/quickpay/Banner.tsx
public/
  obylx - binx.mp3        the track the film is cut to
  logo.webp               the mark
src/
  Root.tsx                the two compositions, QuickpayTrailer and Banner
  quickpay/
    Trailer.tsx           the edit: twenty Cuts, in order
    theme.ts              the beat grid, the cut list, and every claim the film makes
    anim.ts               four easing curves and the helpers built on them
    ui.tsx                Shot, Cut, Statement, Title, Panel, Bullet, Counter
    Background.tsx        near-black, one violet bloom, static grain
    motion.ts             the impact envelope the background lifts on
    scenes/               one file per shot
    real/                 quickpay's own components, ported
scripts/make-music.mjs    synthesises a fallback bed, unused by the current cut
```

## Commands

```bash
npm install
npm run dev                               # Remotion Studio
npx remotion render QuickpayTrailer        # -> out/QuickpayTrailer.mp4
npx remotion still Banner img/banner.png   # regenerate this README's banner
npm run lint                               # eslint + tsc
```

A real screenshot can stand in for any of the live product shots without
touching a component: drop a file in `public/` and name it in `SHOTS` in
`theme.ts`.

## The quick systems family

| Repo | What |
|---|---|
| [**quickpay**](https://github.com/quick-systems/quickpay) | Payments for Discord servers and websites. The subject of this film. |
| [**quickpay-bot**](https://github.com/quick-systems/quickpay-bot) | The Discord bot, and the source of every card the trailer shows. |
| [**quickshop**](https://github.com/quick-systems/quickshop) | A ready made storefront for Minecraft servers. |
| [**minecraft-plugin**](https://github.com/quick-systems/minecraft-plugin) | The plugin for Spigot, Paper, Folia and Velocity that delivers paid quickshop orders in game. |
| [**quickshop-themes**](https://github.com/quick-systems/quickshop-themes) | Community CSS themes for quickshop storefronts. |

## License

Proprietary. Copyright 2024 to 2026 [xKotelek](https://kotelek.dev). All rights
reserved. The track in `public/` is not covered by that and is not licensed for
redistribution.
