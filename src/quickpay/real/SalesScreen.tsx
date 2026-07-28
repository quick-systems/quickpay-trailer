import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { OUT } from "../anim";
import { FRAMES_PER_BEAT } from "../theme";

/** ../quickpay/src/components/dash/DashHeader.js, at rest. */
const NAV = ["Overview", "Websites", "Sales", "Payouts"];

const DashHeader: React.FC = () => (
  <header className="border-b border-white/10 bg-[#090013]/85">
    <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-6 py-4">
      <div className="flex shrink-0 items-center gap-3">
        <Img src={staticFile("logo.webp")} style={{ width: 32, height: 32 }} />
        <span className="font-mono text-sm font-bold tracking-[0.2em] text-white">
          quick<span className="text-[#b66dff]">pay</span>
        </span>
      </div>

      <nav className="flex flex-1 items-center gap-1">
        {NAV.map((label) => (
          <span
            key={label}
            className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold text-white/60"
          >
            {label}
          </span>
        ))}
      </nav>

      <div className="flex shrink-0 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
        <span className="h-6 w-6 rounded-full bg-[#611aa8]" />
        <span className="text-sm font-bold text-white">xKotelek</span>
      </div>
    </div>
  </header>
);

/**
 * quickpay's Sales page, ported class for class from
 * ../quickpay/src/app/dash/sales/page.js so the trailer shows the real screen
 * rather than an impression of it. Only the data is fixed and the entrances
 * are frame-driven — every class name here exists in the product.
 *
 * If the page's markup changes, re-copy it from that file.
 */

/**
 * Illustrative sales, shaped exactly like the real query result. One from a
 * Discord server and one from a website, so the row meta shows both sources
 * the product supports. Nothing here touches a database.
 */
const SALES = [
  {
    itemName: "VIP Rank",
    createdAt: "2026-07-27 13:04",
    source: "azBESTcraft",
    customerEmail: null,
    amount: "24.99",
    currency: "USD",
  },
  {
    itemName: "Starter kit",
    createdAt: "2026-07-27 12:38",
    source: "yourshop.com",
    customerEmail: "liam.k@gmail.com",
    amount: "12.50",
    currency: "USD",
  },
];

/** Rows land one and two beats into the shot — track beats 28 and 29. */
const ROW_IN = [Math.round(FRAMES_PER_BEAT), Math.round(2 * FRAMES_PER_BEAT)];

export const SalesScreen: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <>
      <DashHeader />
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs tracking-[0.3em] text-[#b66dff]">SALES</p>
          <h1 className="mt-3 text-3xl font-black text-white">What you have sold</h1>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-bold text-white/80">
          Export CSV
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-[#0d0a12] p-6">
          <p className="font-mono text-[10px] tracking-[0.3em] text-white/30">PAYMENTS</p>
          <p className="mt-4 text-3xl font-black text-white">
            {Math.round(
              interpolate(frame, [4, 30], [0, 64], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: OUT,
              }),
            )}
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#0d0a12] p-6">
          <p className="font-mono text-[10px] tracking-[0.3em] text-white/30">TOTAL TAKEN</p>
          <p className="mt-4 text-3xl font-black text-white">
            {interpolate(frame, [4, 30], [0, 1284.6], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: OUT,
            }).toFixed(2)}
          </p>
        </div>
      </div>

      <div className="grid gap-2">
        {SALES.map((sale, index) => (
          <div
            key={sale.itemName}
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0d0a12] p-5"
            style={{
              opacity: interpolate(frame, [ROW_IN[index], ROW_IN[index] + 14], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: OUT,
              }),
              translate: interpolate(
                frame,
                [ROW_IN[index], ROW_IN[index] + 22],
                ["0px 24px", "0px 0px"],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: OUT },
              ),
            }}
          >
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-2 truncate font-bold text-white">
                {sale.itemName}
              </p>
              <p className="mt-1 truncate font-mono text-xs text-white/30">
                {sale.createdAt}
                {" • "}
                {sale.source}
                {sale.customerEmail ? ` • ${sale.customerEmail}` : ""}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <span className="font-bold text-white">
                {sale.amount} {sale.currency}
              </span>
              <span className="rounded-lg border border-white/10 px-3 py-1.5 text-xs font-bold text-white/50">
                Refund
              </span>
            </div>
          </div>
        ))}
        </div>
      </div>
    </>
  );
};
