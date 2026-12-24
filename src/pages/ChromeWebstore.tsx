import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpen, Bot, Check } from "lucide-react";
import { chromeProduct, mcpProduct } from "../data";
import { usePricing } from "../hooks/usePricing";
import { ProductSpecLayout } from "../components/ProductSpecLayout";
import { CopyCodeBlock } from "../components/CopyCodeBlock";

export function ChromeWebstore() {
  useEffect(() => {
    document.title = "Install | T3rnel Browser";
  }, []);

  const pricing = usePricing("t3rnel-browser", "basic");

  return (
    <ProductSpecLayout
      eyebrow="Browser tools"
      titleId="chrome-title"
      title="T3rnel Browser"
      tagline={chromeProduct.tagline}
      lead={chromeProduct.description}
      primaryAction={{ label: "Install from product site", url: chromeProduct.url }}
      asideTitle="Extension & Licensing"
      asideBadge="107 tools"
      asideContent={
        <div className="spec-rail-stats">
          <div className="spec-stat-row">
            <span>Free Tier</span>
            <strong>Unlimited AI control</strong>
          </div>
          <div className="spec-stat-row">
            <span>Pro</span>
            <strong>{pricing ? `${pricing.price} a month` : "Monthly plan"}</strong>
          </div>
          <div className="spec-stat-row">
            <span>Seats</span>
            <strong>Up to 5 browsers</strong>
          </div>
          {pricing?.promotion ? (
            <p className="spec-promo-note">
              Launch pricing: Pro is <strong>{pricing.promotion.price} until {pricing.promotion.ends}</strong>
              {pricing.promotion.requiresCode ? " with a promo code" : ""}.
            </p>
          ) : null}
          <CopyCodeBlock code={mcpProduct.installCommand} label="MCP Session Bridge" />
          <div className="spec-rail-actions">
            <a
              className="button secondary"
              href="https://browser.t3ratech.co.zw/manual.html"
              target="_blank"
              rel="noreferrer"
            >
              <BookOpen size={15} strokeWidth={2} />
              <span>Read the manual</span>
              <ArrowUpRight size={14} strokeWidth={2} />
            </a>
            <Link className="button secondary" to="/mcp">
              <Bot size={15} strokeWidth={2} />
              <span>MCP Session Bridge</span>
            </Link>
          </div>
        </div>
      }
      asideLinks={[
        { label: "Product Site", url: chromeProduct.url },
        { label: "Manual", url: "https://browser.t3ratech.co.zw/manual.html" },
        { label: "MCP Bridge (npm)", url: mcpProduct.url },
        { label: "Support via PayPal", url: "https://paypal.me/tkaviya" },
      ]}
    >
      <div className="spec-section">
        <h3>Core features</h3>
        <p className="chrome-description">
          T3rnel Browser connects your AI directly to the browser you are already signed into—your pages
          and passwords stay strictly on your own machine. Pair it with the{" "}
          <a href={mcpProduct.url} target="_blank" rel="noreferrer">
            free MCP Session Bridge
          </a>{" "}
          across Chrome, Brave, Edge, Chromium, Opera, and Firefox.
        </p>
        <ul className="chrome-feature-list">
          <li>
            <Check size={17} strokeWidth={2.2} />
            <strong>Signed-in browser automation</strong> — agents work inside tabs where you are already authenticated instead of launching blank cloud sessions.
          </li>
          <li>
            <Check size={17} strokeWidth={2.2} />
            <strong>MCP Session Bridge</strong> — connects Claude, Cursor, Windsurf, VS Code, and any MCP client over local loopback with an optional human approval gate.
          </li>
          <li>
            <Check size={17} strokeWidth={2.2} />
            <strong>CSS scan</strong> — hover any element on a page to copy clean authored CSS with real responsive units.
          </li>
          <li>
            <Check size={17} strokeWidth={2.2} />
            <strong>Full-page screenshots (including WhatsApp)</strong> — stitch full pages cleanly in one click, handling sticky headers and scrolling chat threads like WhatsApp Web.
          </li>
          <li>
            <Check size={17} strokeWidth={2.2} />
            <strong>Form filler &amp; React inspector</strong> — populate realistic form inputs or clear forms in one call, and inspect live React component trees.
          </li>
          <li>
            <Check size={17} strokeWidth={2.2} />
            <strong>Export test scripts</strong> — record an interactive click flow once inside your browser and export clean Playwright or Cypress CI code.
          </li>
          <li>
            <Check size={17} strokeWidth={2.2} />
            <strong>Encrypted local vault &amp; timeline</strong> — per-site encrypted storage on device, redacted credentials, Markdown viewer, and time-travel debugging.
          </li>
        </ul>
      </div>

      <div className="spec-section">
        <h3>Good to know</h3>
        <ul className="chrome-feature-list">
          <li>
            <Check size={17} strokeWidth={2.2} />
            <strong>One account, five browsers</strong> — sign in with a provider and Pro follows you across up to five
            browsers, on any machine. Reinstalling no longer loses it, and signing a browser out frees its seat.
          </li>
          <li>
            <Check size={17} strokeWidth={2.2} />
            <strong>Browser control is never limited</strong> — the tools an AI uses to drive a page (navigate, click,
            read, type, network and console capture) need no account and have no cap. The extension&apos;s own free tools
            get three uses a month on a free account; the Pro tools stay Pro.
          </li>
          <li>
            <Check size={17} strokeWidth={2.2} />
            <strong>Several browsers at once</strong> — with Chrome and Brave both carrying the extension, the bridge
            keeps using the browser that can actually see tabs instead of whichever connected first.
          </li>
        </ul>
      </div>

      <div className="spec-section">
        <h3>New in 1.3.0</h3>
        <ul className="chrome-feature-list">
          <li>
            <Check size={17} strokeWidth={2.2} />
            <strong>Zero-install, zero-prompt bridge</strong> — point your MCP client at{" "}
            <code className="mcp-install-cmd">npx -y @t3ratech/mcp-session-bridge</code> and the extension dials out
            to the bridge&apos;s loopback socket. With AI/MCP automation allowed — the default — the first connection is
            approved automatically and every tool just works.
          </li>
          <li>
            <Check size={17} strokeWidth={2.2} />
            <strong>Consent up front, prompts on demand</strong> — installing is consent, so the approval gate now
            ships off. Arm it in Settings and new bridges get a one-time pairing card while page-changing actions
            stop and ask.
          </li>
          <li>
            <Check size={17} strokeWidth={2.2} />
            <strong>Honest onboarding</strong> — the install screen puts Free and Pro side by side and expands only
            what a choice needs: Free hides the optional permissions entirely; Pro reveals them ticked plus an
            Activate card that takes a licence key without leaving setup.
          </li>
          <li>
            <Check size={17} strokeWidth={2.2} />
            <strong>Fixed</strong> — the Markdown auto-viewer, a toolbar icon that went illegible on light themes,
            and an upgrade path that left the bridge without host access.
          </li>
        </ul>
      </div>

      <div className="spec-section">
        <h3>How it compares</h3>
        <p className="chrome-description">
          T3rnel does not beat free Google and Microsoft tools on price. It beats them on three things: a human
          can watch and stop what happens, credentials do not leak into a context window, and the agent does not
          have to re-authenticate into a fresh browser because it is already in yours. If you just need throwaway
          browser automation, Playwright MCP is excellent and free.
        </p>
      </div>

      <div className="spec-section">
        <h3>Pricing</h3>
        <div className="chrome-pricing-row">
          <div className="chrome-pricing-tier">
            <h4>Free</h4>
            <p className="chrome-price">Free</p>
            <p className="chrome-description">Browser control for your AI is free and unlimited, no account. The extension&apos;s own free tools: three uses a month with a free account, no end date.</p>
          </div>
          <div className="chrome-pricing-tier chrome-pricing-pro">
            <h4>Pro</h4>
            <p className="chrome-price">{pricing ? `${pricing.price} a month` : "Monthly plan"}</p>
            <p className="chrome-description">No monthly limit, and every Pro tool, on up to five signed-in browsers. Our price list calls this plan Basic. One plan, three products: it also unlocks Basic in T3rnel Power Testing and T3rnel Connectors when you sign in with the same account.</p>
          </div>
        </div>
        <p className="chrome-description">
          If you would rather just support the work, there is{" "}
          <a href="https://paypal.me/tkaviya" target="_blank" rel="noreferrer">
            PayPal
          </a>
          , and the extension&apos;s About panel carries a newsletter signup.
        </p>
      </div>

      <div className="spec-section">
        <h3>Privacy</h3>
        <p className="chrome-description">
          The extension never sends your browsing data. Its own tools need an account, and it sends anonymous
          usage events — which tool or button, where, and how it ended — to Teratech Solutions&apos; own service and Google
          Analytics 4, never page content, URLs, arguments, typed values or your email. There is no error
          reporting. Everything it saves is stored locally in your browser. Payment goes through PayPal or PayNow, arranged by T3rnel WavePay, our own gateway; we never see payment details.
        </p>
      </div>
    </ProductSpecLayout>
  );
}
