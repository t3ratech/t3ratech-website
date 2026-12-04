import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check, Copy, Cpu, Globe2, Terminal, Waves } from "lucide-react";
import { mcpProduct } from "../data";

type LaunchMode = "sitesmith" | "mcp" | "wavepay" | "agent-os";

const wavepayRails = [
  {
    id: "mobile",
    label: "Mobile & Cards",
    channels: "EcoCash · OneMoney · Telecash · InnBucks · O'mari · ZimSwitch · Visa & Mastercard",
    settlement: "Instant mobile money and card settlement on PayNow rails through one key.",
  },
  {
    id: "global-crypto",
    label: "PayPal & All 9 Cryptos",
    channels: "PayPal · BTC · ETH · SOL · BNB · LTC · DOGE · TRX · USDT · USDC",
    settlement: "Accept global buyers and record multi-chain crypto payout destinations per merchant.",
  },
  {
    id: "billing",
    label: "Billing, Seats & MCP",
    channels: "Recurring Payments · Reversals · Reports · Entitlements · Promo Codes · License Seats",
    settlement: "Run software licensing, promo campaigns, reversals, and agent checkouts over /mcp.",
  },
] as const;

const osSurfaces = [
  {
    id: "native",
    label: "Native Control",
    headline: "An environment where agents control every system natively",
    note: "Instead of clicking fragile pixels on a human desktop, agents drive filesystems, processes, windows, browsers, and services directly with permission gates.",
  },
  {
    id: "mcp-code",
    label: "MCP & Code Mode",
    headline: "MCP tool calls or sandboxed programmatic Code Mode",
    note: "Expose structured tools to any MCP client or let coding agents execute tightly scoped logic inside policy sandboxes.",
  },
  {
    id: "safety",
    label: "Memory & Audit Chain",
    headline: "Persistent memory paired with tamper-evident approvals",
    note: "Agents retain context across tasks while every sensitive operation passes explicit human approval gates and logs to an audit chain.",
  },
] as const;

export function LaunchpadBox() {
  const [mode, setMode] = useState<LaunchMode>("sitesmith");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [selectedRail, setSelectedRail] = useState<string>(wavepayRails[0].id);
  const [selectedSurface, setSelectedSurface] = useState<string>(osSurfaces[0].id);
  const [copiedCmd, setCopiedCmd] = useState(false);

  const handleSitesmithSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setEmailError("Enter a valid email address so we can send your private site preview.");
      return;
    }
    setEmailError("");
    const targetUrl = `https://sitesmith.t3ratech.co.zw/request-preview/?email=${encodeURIComponent(cleaned)}`;
    window.location.assign(targetUrl);
  };

  const copyCommand = async () => {
    try {
      await navigator.clipboard.writeText(mcpProduct.installCommand);
      setCopiedCmd(true);
      window.setTimeout(() => setCopiedCmd(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  const activeRail = wavepayRails.find((r) => r.id === selectedRail) ?? wavepayRails[0];
  const activeSurface = osSurfaces.find((s) => s.id === selectedSurface) ?? osSurfaces[0];

  return (
    <div className="launchpad" aria-label="Interactive T3rnel product launcher">
      <div className="launchpad-tabs" role="tablist" aria-label="Choose system">
        <button
          type="button"
          role="tab"
          aria-selected={mode === "sitesmith"}
          className={mode === "sitesmith" ? "active" : undefined}
          onClick={() => setMode("sitesmith")}
        >
          <Globe2 size={15} strokeWidth={2} aria-hidden="true" />
          <span>Sitesmith Preview</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "mcp"}
          className={mode === "mcp" ? "active" : undefined}
          onClick={() => setMode("mcp")}
        >
          <Terminal size={15} strokeWidth={2} aria-hidden="true" />
          <span>MCP Bridge</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "wavepay"}
          className={mode === "wavepay" ? "active" : undefined}
          onClick={() => setMode("wavepay")}
        >
          <Waves size={15} strokeWidth={2} aria-hidden="true" />
          <span>WavePay Rails</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "agent-os"}
          className={mode === "agent-os" ? "active" : undefined}
          onClick={() => setMode("agent-os")}
        >
          <Cpu size={15} strokeWidth={2} aria-hidden="true" />
          <span>Agent OS</span>
        </button>
      </div>

      {mode === "sitesmith" && (
        <form className="launchpad-panel" role="tabpanel" onSubmit={handleSitesmithSubmit} noValidate>
          <p className="launchpad-desc">
            We study your existing business footprint, build a private preview of your upgraded site
            before you pay a cent, and launch it with search &amp; AI-assistant visibility if you approve.
          </p>
          <div className="launchpad-input-row">
            <label htmlFor="sitesmith-email-input" className="sr-only">
              Email address (required)
            </label>
            <input
              id="sitesmith-email-input"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (emailError) setEmailError("");
              }}
              placeholder="Enter your email address (required)..."
            />
            <button type="submit" className="button primary">
              <span>Request Preview</span>
              <ArrowUpRight size={16} strokeWidth={2.2} />
            </button>
          </div>
          {emailError ? (
            <p className="launchpad-error" role="alert">
              {emailError}
            </p>
          ) : (
            <div className="launchpad-footer-row">
              <span className="launchpad-note">
                Only your email is required — live preview built first, zero upfront obligation.
              </span>
              <Link className="text-link" to="/sitesmith">
                How Sitesmith works
              </Link>
            </div>
          )}
        </form>
      )}

      {mode === "mcp" && (
        <div className="launchpad-panel" role="tabpanel">
          <p className="launchpad-desc">
            Stop forcing AI into blind cloud browsers. Connect Claude, Cursor, Windsurf, or any MCP
            client straight to your logged-in browser to capture viewport &amp; full-page screenshots,
            scan CSS, fill forms, and automate real authenticated work locally.
          </p>
          <div className="launchpad-command-row">
            <code>{mcpProduct.installCommand}</code>
            <div className="launchpad-command-actions">
              <button type="button" className="button secondary" onClick={copyCommand}>
                {copiedCmd ? <Check size={15} strokeWidth={2.2} /> : <Copy size={15} strokeWidth={2} />}
                <span>{copiedCmd ? "Copied" : "Copy"}</span>
              </button>
              <Link className="button primary" to="/mcp">
                <span>Connect Your Browser</span>
                <ArrowUpRight size={15} strokeWidth={2.2} />
              </Link>
            </div>
          </div>
        </div>
      )}

      {mode === "wavepay" && (
        <div className="launchpad-panel" role="tabpanel">
          <div className="launchpad-subtabs">
            {wavepayRails.map((rail) => (
              <button
                key={rail.id}
                type="button"
                className={selectedRail === rail.id ? "active" : undefined}
                onClick={() => setSelectedRail(rail.id)}
              >
                {rail.label}
              </button>
            ))}
          </div>
          <div className="launchpad-preview-line">
            <div>
              <strong>{activeRail.channels}</strong>
              <p>{activeRail.settlement}</p>
            </div>
            <Link className="button primary" to="/wavepay">
              <span>Explore WavePay</span>
              <ArrowUpRight size={15} strokeWidth={2.2} />
            </Link>
          </div>
        </div>
      )}

      {mode === "agent-os" && (
        <div className="launchpad-panel" role="tabpanel">
          <div className="launchpad-subtabs">
            {osSurfaces.map((surface) => (
              <button
                key={surface.id}
                type="button"
                className={selectedSurface === surface.id ? "active" : undefined}
                onClick={() => setSelectedSurface(surface.id)}
              >
                {surface.label}
              </button>
            ))}
          </div>
          <div className="launchpad-preview-line">
            <div>
              <strong>{activeSurface.headline}</strong>
              <p>{activeSurface.note}</p>
            </div>
            <Link className="button primary" to="/agent-os">
              <span>Explore Agent OS</span>
              <ArrowUpRight size={15} strokeWidth={2.2} />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
