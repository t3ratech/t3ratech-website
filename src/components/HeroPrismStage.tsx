import { useRef, useState, type MouseEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const prismModules = [
  {
    name: "T3rnel Agent OS",
    path: "/agent-os",
    color: "#f97316",
    role: "Native System Control",
    quip: "Let agents drive the OS natively instead of squinting at screenshots.",
  },
  {
    name: "T3rnel Browser",
    path: "/extensions",
    color: "#38bdf8",
    role: "Logged-In Control",
    quip: "Your real browser, CSS scanner, full-page WhatsApp shots & test export.",
  },
  {
    name: "MCP Session Bridge",
    path: "/mcp",
    color: "#36c484",
    role: "Local Loopback Relay",
    quip: "One npx command connecting AI assistants straight into live signed-in tabs.",
  },
  {
    name: "T3rnel Marketplace",
    path: "/marketplace",
    color: "#60a5fa",
    role: "SHA-512 Signed Packs",
    quip: "First-party plugins and connectors verified before a single byte executes.",
  },
  {
    name: "T3rnel WavePay",
    path: "/wavepay",
    color: "#2dd4bf",
    role: "Unified Settlement",
    quip: "EcoCash, Telecash, OneMoney, InnBucks, O'mari, ZimSwitch, PayPal, BTC, ETH, SOL, BNB, LTC, DOGE, TRX, USDT & USDC.",
  },
  {
    name: "Batika",
    path: "/batika",
    color: "#7bd88f",
    role: "Services & MCP",
    quip: "Compare service bids, search local businesses, dispatch deliveries & MCP.",
  },
  {
    name: "T3rnel Market Pulse",
    path: "/market-pulse",
    color: "#f5a623",
    role: "A–F Evidence Index",
    quip: "Honest agent economy ratings backed by receipts, not hype.",
  },
  {
    name: "T3rnel Power Testing",
    path: "/power-testing",
    color: "#a78bfa",
    role: "AI-Driven App Testing",
    quip: "Runs your use cases, then hands you evidence and a fix for every finding.",
  },
  {
    name: "T3rnel Sitesmith",
    path: "/sitesmith",
    color: "#ec6aa6",
    role: "Preview-First Web",
    quip: "Your upgraded business website built first — pay only if you want it.",
  },
] as const;

export function HeroPrismStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number>(0);
  const [pointerGlow, setPointerGlow] = useState({ mx: 50, my: 50 });

  const handlePointerMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    setPointerGlow({
      mx: px * 100,
      my: py * 100,
    });
  };

  const handlePointerLeave = () => {
    setPointerGlow({ mx: 50, my: 50 });
  };

  const activeModule = prismModules[hoveredIndex] ?? prismModules[0];

  return (
    <div
      className="prism-stage-wrapper"
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
    >
      <div
        ref={stageRef}
        className="prism-stage"
        style={
          {
            "--mx": `${pointerGlow.mx.toFixed(1)}%`,
            "--my": `${pointerGlow.my.toFixed(1)}%`,
            "--prism-accent": activeModule.color,
          } as React.CSSProperties
        }
        aria-label="AI-first ecosystem module matrix"
      >
        <div className="prism-ambient-glow" aria-hidden="true" />
        <div className="prism-header">
          <span className="prism-eyebrow">AI-First Stack · Live Matrix</span>
          <span className="prism-sub">Hover or click any module</span>
        </div>

        <div className="prism-grid">
          {prismModules.map((mod, idx) => {
            const isActive = idx === hoveredIndex;
            return (
              <Link
                key={mod.path}
                to={mod.path}
                className={`prism-tile ${isActive ? "active" : ""}`}
                style={{ "--tile-color": mod.color } as React.CSSProperties}
                onPointerEnter={() => setHoveredIndex(idx)}
                onFocus={() => setHoveredIndex(idx)}
              >
                <span className="prism-tile-top">
                  <span className="prism-tile-dot" aria-hidden="true" />
                  <span className="prism-tile-role">{mod.role}</span>
                  <ArrowUpRight size={13} strokeWidth={2.2} aria-hidden="true" />
                </span>
                <strong className="prism-tile-name">{mod.name}</strong>
              </Link>
            );
          })}
        </div>

        <div className="prism-readout" aria-live="polite">
          <span className="prism-readout-dot" aria-hidden="true" />
          <p>{activeModule.quip}</p>
        </div>
      </div>
    </div>
  );
}
