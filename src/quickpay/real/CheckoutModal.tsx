import { useCurrentFrame } from "remotion";
import { OUT, SNAP, ease, easeStr, fade } from "../anim";
import { BEAT } from "../theme";

/**
 * The embedded checkout, ported from the stylesheet the embed script injects
 * (quickpay/public/quickpay.v1.js). Every value below — the button's #611aa8
 * and .75rem radius, the overlay's rgba(5,0,8,.75) and 6px blur, the modal's
 * 34rem cap and 3rem top padding, the QUICK/PAY brand mark — is the one the
 * real widget uses on a customer's site.
 *
 * The point of the shot is that the buyer never leaves the page, so the host
 * page stays visible behind the overlay the whole time.
 */

export const NATURAL = { width: 1000, height: 560 };

/** A beat and a quarter into the shot, the button is pressed. */
export const PRESS = Math.round(1.25 * BEAT);

export const CheckoutModal: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        position: "relative",
        width: NATURAL.width,
        height: NATURAL.height,
        borderRadius: 16,
        overflow: "hidden",
        border: "1px solid rgba(255,255,255,.1)",
        backgroundColor: "#08060c",
      }}
    >
      {/* The customer's own page, blurred out by the overlay when it opens. */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: "44px 56px",
          filter: `blur(${ease(frame, [PRESS, PRESS + 12], [0, 6], OUT)}px)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: 9999,
              backgroundColor: "rgba(255,255,255,.18)",
            }}
          />
          <p
            style={{
              fontFamily: "Geist",
              fontSize: 15,
              fontWeight: 500,
              color: "rgba(255,255,255,.32)",
            }}
          >
            yourshop.com
          </p>
        </div>

        <p
          style={{
            fontFamily: "Geist",
            fontSize: 52,
            fontWeight: 800,
            letterSpacing: "-0.035em",
            color: "#fff",
            marginTop: 60,
          }}
        >
          Starter kit
        </p>
        <p
          style={{
            fontFamily: "Geist",
            fontSize: 22,
            fontWeight: 500,
            color: "rgba(255,255,255,.42)",
            marginTop: 14,
            maxWidth: 460,
            lineHeight: 1.45,
          }}
        >
          One script tag. No backend. The buyer never leaves this page.
        </p>

        {/* .quickpay-checkout-button, value for value. */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.5rem",
            fontWeight: 700,
            fontSize: "1rem",
            lineHeight: 1,
            padding: "0.95rem 1.7rem",
            borderRadius: "0.75rem",
            background: "#611aa8",
            color: "#fff",
            fontFamily: "Geist",
            marginTop: 46,
            scale: ease(frame, [PRESS - 4, PRESS, PRESS + 8], [1, 0.97, 1], OUT),
            boxShadow: `0 0 0 ${ease(frame, [PRESS - 8, PRESS], [0, 4], OUT)}px rgba(182,109,255,.2)`,
          }}
        >
          Checkout · $12.50
        </div>
      </div>

      {/* .quickpay-overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "1rem",
          background: "rgba(5,0,8,.75)",
          opacity: fade(frame, PRESS, 9),
        }}
      >
        {/* .quickpay-modal */}
        <div
          style={{
            position: "relative",
            width: "100%",
            maxWidth: "34rem",
            border: "1px solid rgba(255,255,255,.1)",
            borderRadius: "1rem",
            background: "#0d0a12",
            padding: "3rem 1rem 1rem",
            boxShadow: "0 24px 64px rgba(0,0,0,.6)",
            translate: easeStr(frame, [PRESS, PRESS + 14], ["0px 10px", "0px 0px"], SNAP),
            scale: ease(frame, [PRESS, PRESS + 14], [0.98, 1], SNAP),
          }}
        >
          {/* .quickpay-brand */}
          <span
            style={{
              position: "absolute",
              top: "1rem",
              left: "1.25rem",
              fontFamily: "Geist Mono",
              fontSize: "0.7rem",
              letterSpacing: "0.2em",
              color: "rgba(255,255,255,.35)",
            }}
          >
            QUICK<b style={{ color: "#b66dff", fontWeight: 700 }}>PAY</b>
          </span>

          {/* .quickpay-close */}
          <div
            style={{
              position: "absolute",
              top: "0.75rem",
              right: "0.75rem",
              width: "2rem",
              height: "2rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid rgba(255,255,255,.1)",
              borderRadius: "0.5rem",
              fontSize: "1.1rem",
              lineHeight: 1,
              color: "rgba(255,255,255,.5)",
              fontFamily: "Geist",
            }}
          >
            ×
          </div>

          {/* .quickpay-frame — Stripe mounts its own light surface here. */}
          <div
            style={{
              borderRadius: "0.75rem",
              overflow: "hidden",
              background: "#fff",
              padding: "1.5rem",
            }}
          >
            <StripeForm delay={PRESS + 6} />
          </div>
        </div>
      </div>
    </div>
  );
};

/** Stand-in for Stripe's embedded form: their surface, not ours to redraw. */
const StripeForm: React.FC<{ delay: number }> = ({ delay }) => {
  const frame = useCurrentFrame();

  return (
    <div style={{ fontFamily: "Geist", opacity: fade(frame, delay, 8) }}>
      <p style={{ fontSize: "0.75rem", fontWeight: 600, color: "#6b7280" }}>Email</p>
      <div
        style={{
          height: "2.2rem",
          borderRadius: "0.4rem",
          border: "1px solid #e5e7eb",
          marginTop: "0.35rem",
        }}
      />
      <p
        style={{
          fontSize: "0.75rem",
          fontWeight: 600,
          color: "#6b7280",
          marginTop: "0.9rem",
        }}
      >
        Card information
      </p>
      <div
        style={{
          height: "2.2rem",
          borderRadius: "0.4rem",
          border: "1px solid #e5e7eb",
          marginTop: "0.35rem",
          opacity: fade(frame, delay + 4, 8),
        }}
      />
      <div
        style={{
          height: "2.7rem",
          borderRadius: "0.4rem",
          background: "#635bff",
          marginTop: "1.2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontSize: "0.9rem",
          fontWeight: 700,
          opacity: fade(frame, delay + 8, 8),
        }}
      >
        Pay $12.50
      </div>
    </div>
  );
};
