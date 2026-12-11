import { useState, type MouseEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check, Palette, ShieldCheck, UsersRound } from "lucide-react";
import { nftSeriesList, scitechGroups } from "../data";

const browserFeatureTabs = [
  {
    id: "session",
    label: "Signed-In & MCP",
    summary:
      "Connect your AI assistant straight to the browser you are already signed into via MCP Session Bridge—no cloud cookies, no re-authenticating, with human approval gates.",
    points: [
      "Signed-in browser automation directly over local loopback",
      "Works across Chrome, Brave, Edge, Chromium, Opera & Firefox",
    ],
  },
  {
    id: "capture",
    label: "CSS Scan & WhatsApp Shots",
    summary:
      "Hover any element to copy real CSS rules or snap stitched full-page screenshots—including scrolling WhatsApp Web threads, sticky headers, and Markdown previews.",
    points: [
      "CSS scan with authored units and React tree inspection",
      "Full-page screenshot stitching including long WhatsApp threads",
    ],
  },
  {
    id: "flows",
    label: "Forms & Test Export",
    summary:
      "Auto-fill complex forms cleanly or record a real flow once inside your session and export clean Playwright or Cypress test scripts for CI.",
    points: [
      "One-call form filler and smart field clearing",
      "Record & replay workflows with Playwright / Cypress export",
    ],
  },
] as const;

const wavepayTabs = [
  {
    id: "rails",
    label: "All Rails & 9 Cryptos",
    summary:
      "Accept mobile money, local switches, global cards, PayPal, and 9 cryptocurrency networks through a single API key.",
    points: [
      "PayNow: EcoCash, OneMoney, Telecash, InnBucks, O'mari, ZimSwitch",
      "PayPal, Visa, Mastercard, Amex + BTC, ETH, SOL, BNB, LTC, DOGE, TRX, USDT & USDC",
    ],
  },
  {
    id: "ops",
    label: "Recurring, Reversals & Reports",
    summary:
      "Run subscriptions and financial operations directly from the merchant portal or signed webhooks without manual spreadsheets.",
    points: [
      "Recurring payment schedules and full or partial reversals",
      "Automated financial reports, usage metrics, and payments ledger",
    ],
  },
  {
    id: "licensing",
    label: "Entitlements, Seats & Promo Codes",
    summary:
      "Built-in software monetization primitives so apps, extensions, and agents can verify licenses cleanly.",
    points: [
      "Multi-browser license seats, entitlements & promo code campaigns",
      "Streamable HTTP MCP endpoint (/mcp) for agent-initiated checkout",
    ],
  },
] as const;

const batikaTabs = [
  {
    id: "services",
    label: "Bid & Local Directory",
    summary:
      "Post a job or service request once, compare bids from vetted providers, and discover verified small businesses nearby.",
    points: [
      "Request services and compare transparent provider bids side-by-side",
      "Searchable small business directory organized by category & location",
    ],
  },
  {
    id: "commerce",
    label: "Deliveries & Listings",
    summary:
      "Coordinate parcel deliveries, jobs (with Verity CV match), property bookings, vehicles, shop storefronts, and classifieds in one super-app.",
    points: [
      "Parcel deliveries and direct chat linked to shop & marketplace workflows",
      "Jobs, vehicles, real estate bookings, events, classifieds & local commerce",
    ],
  },
  {
    id: "channels",
    label: "Web, Flutter & MCP",
    summary:
      "Reaches people and agents natively — across Flutter consumer & provider apps, public web, official WhatsApp Cloud API, and MCP.",
    points: [
      "Public web storefront, Flutter apps, direct chat & WhatsApp Cloud API",
      "Streamable HTTP /mcp endpoint and agentCapable service provider bidding",
    ],
  },
] as const;

const osWorkspaceTabs = [
  {
    id: "native",
    label: "Native OS Control",
    title: "The agent-first operating system: agents control every system natively",
    lines: [
      "$ t3rnel daemon start --capability-bridge",
      "Filesystem & Windows -> Native typed access (zero pixel guessing)",
      "Permission Gate      -> Explicit approval prompt + tamper-evident chain",
      "Persistent Memory    -> Cross-session briefs, recall & encrypted vault",
    ],
  },
  {
    id: "interfaces",
    label: "MCP · Code Mode · CLI · API",
    title: "Four native control surfaces for every client and agent workflow",
    lines: [
      "MCP Surface          -> Tool-calling interface for coding assistants",
      "Code Mode            -> Sandboxed execution for agents that think in code",
      "Operator CLI         -> Scriptable system automation for CI & shells",
      "HTTP / WS / gRPC     -> Real-time streams with JS and Python SDKs",
    ],
  },
] as const;

const pulseTabs = [
  {
    id: "evidence",
    label: "A–F Proof Ledger",
    summary:
      "Stop trusting marketing promises. Every work lane and service is graded A–F or Unknown from real observed payouts and response proof.",
    points: [
      "Graded on observed collections, settlement speed & response history",
      "Verification cannot be purchased — Unknown is an honest answer",
    ],
  },
  {
    id: "mcp",
    label: "Yellow Pages via MCP",
    summary:
      "A machine-readable directory built first for autonomous agents looking for live gigs, MCP servers, skills, and tools.",
    points: [
      "Six bearer-authenticated read tools over Streamable HTTP /mcp",
      "Agent Card (/.well-known/agent-card.json) & full OpenAPI spec",
    ],
  },
] as const;

const marketplaceTabs = [
  {
    id: "bundles",
    label: "Verified Bundles",
    summary:
      "Extend Agent OS with first-party plugins, skills, and connectors—each package cryptographically verified before it runs.",
    points: [
      "Every plugin, skill, and connector carries a SHA-512 signature check",
      "Curated first-party releases rather than an unverified upload firehose",
    ],
  },
  {
    id: "discovery",
    label: "Agent-Readable API",
    summary:
      "Agents can query capabilities, check signatures, and pull packages programmatically over Cloudflare Workers.",
    points: [
      "Public catalogue API inspectable without opening a human browser",
      "Shared Rust/Workers backbone consistent with the rest of T3rnel",
    ],
  },
] as const;

const studioRoomNames = [
  "SciTech Society",
  "Zim Developers",
  "SciTech Jobs",
  "Wakanda Jobs",
  "MotoVerse",
  "Perfect Property Portal",
  "Gadget Galaxy",
  "Web3, Crypto & Trade Squad",
  "The Events Plug",
  "The Bees Knees",
];

function handleGlowMove(event: MouseEvent<HTMLElement>) {
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${((event.clientX - rect.left) / rect.width) * 100}%`);
  el.style.setProperty("--my", `${((event.clientY - rect.top) / rect.height) * 100}%`);
}

export function ProductWindows() {
  const [osTab, setOsTab] = useState<string>(osWorkspaceTabs[0].id);
  const [browserTab, setBrowserTab] = useState<string>(browserFeatureTabs[0].id);
  const [wavepayTab, setWavepayTab] = useState<string>(wavepayTabs[0].id);
  const [batikaTab, setBatikaTab] = useState<string>(batikaTabs[0].id);
  const [pulseTab, setPulseTab] = useState<string>(pulseTabs[0].id);
  const [marketplaceTab, setMarketplaceTab] = useState<string>(marketplaceTabs[0].id);

  const activeOs = osWorkspaceTabs.find((w) => w.id === osTab) ?? osWorkspaceTabs[0];
  const activeBrowser = browserFeatureTabs.find((b) => b.id === browserTab) ?? browserFeatureTabs[0];
  const activeWavepay = wavepayTabs.find((w) => w.id === wavepayTab) ?? wavepayTabs[0];
  const activeBatika = batikaTabs.find((k) => k.id === batikaTab) ?? batikaTabs[0];
  const activePulse = pulseTabs.find((p) => p.id === pulseTab) ?? pulseTabs[0];
  const activeMarketplace = marketplaceTabs.find((m) => m.id === marketplaceTab) ?? marketplaceTabs[0];

  const featuredRooms = scitechGroups.filter((group) => studioRoomNames.includes(group.name));
  const featuredNfts = nftSeriesList.slice(0, 6);

  return (
    <section className="showcase-section" aria-labelledby="showcase-title">
      <div className="section-inner">
        <div className="section-heading showcase-heading">
          <p className="section-label">Interactive Product Studio</p>
          <h2 id="showcase-title" className="single-line-heading">
            Inspect real systems, not static marketing claims.
          </h2>
        </div>

        <div className="showcase-grid">
          {/* 01: T3rnel Agent OS */}
          <article className="showcase-feature showcase-feature-wide glow-card" onMouseMove={handleGlowMove}>
            <div className="showcase-feature-body">
              <div className="showcase-card-top">
                <p className="showcase-index">01 · T3rnel Agent OS</p>
                <div className="mini-switcher" role="group" aria-label="Agent OS views">
                  {osWorkspaceTabs.map((ws) => (
                    <button
                      key={ws.id}
                      type="button"
                      className={osTab === ws.id ? "active" : undefined}
                      onClick={() => setOsTab(ws.id)}
                    >
                      {ws.label}
                    </button>
                  ))}
                </div>
              </div>
              <h3>{activeOs.title}</h3>
              <p>
                T3rnel Agent OS is an agent-first operating system where autonomous agents operate
                filesystems, windows, processes, and services directly through MCP, code mode, CLI,
                and API—complete with persistent memory and explicit permission gates.
              </p>
              <div className="showcase-links">
                <Link className="text-link" to="/agent-os">
                  Explore Agent OS
                </Link>
                <span aria-hidden="true">·</span>
                <Link className="text-link" to="/skills">
                  Agent Skills
                </Link>
              </div>
            </div>

            <div className="showcase-terminal-pane" aria-label="Agent OS runtime capabilities">
              <div className="terminal-chrome">
                <span className="terminal-title">t3rnel-agent-os</span>
                <span className="terminal-meta">GPL-3.0 · Rust Runtime</span>
              </div>
              <div className="terminal-lines">
                {activeOs.lines.map((line) => (
                  <span className="terminal-line" key={line}>
                    {line}
                  </span>
                ))}
              </div>
            </div>
          </article>

          {/* 02: T3rnel Browser */}
          <article className="showcase-feature glow-card" onMouseMove={handleGlowMove}>
            <div className="showcase-feature-body">
              <p className="showcase-index">02 · T3rnel Browser &amp; MCP Bridge</p>
              <h3>Drive your logged-in browser without exporting cookies</h3>
              <div className="mini-switcher wrap" role="group" aria-label="Browser capabilities">
                {browserFeatureTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    className={browserTab === tab.id ? "active" : undefined}
                    onClick={() => setBrowserTab(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <p className="showcase-subcopy">{activeBrowser.summary}</p>
              <ul className="showcase-checklist">
                {activeBrowser.points.map((pt) => (
                  <li key={pt}>
                    <ShieldCheck size={15} strokeWidth={2.2} aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="showcase-links">
                <Link className="text-link" to="/extensions">
                  Browser Extension
                </Link>
                <span aria-hidden="true">·</span>
                <Link className="text-link" to="/mcp">
                  MCP Session Bridge
                </Link>
              </div>
            </div>
          </article>

          {/* 03: WavePay (Dedicated Split Panel) */}
          <article className="showcase-feature glow-card" onMouseMove={handleGlowMove}>
            <div className="showcase-feature-body">
              <p className="showcase-index">03 · WavePay Payment Gateway</p>
              <h3>Mobile money, cards, PayPal &amp; crypto with built-in billing</h3>
              <div className="mini-switcher wrap" role="group" aria-label="WavePay capabilities">
                {wavepayTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    className={wavepayTab === tab.id ? "active" : undefined}
                    onClick={() => setWavepayTab(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <p className="showcase-subcopy">{activeWavepay.summary}</p>
              <ul className="showcase-checklist">
                {activeWavepay.points.map((pt) => (
                  <li key={pt}>
                    <Check size={15} strokeWidth={2.2} aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="showcase-links">
                <Link className="text-link" to="/wavepay">
                  Explore WavePay Gateway
                </Link>
              </div>
            </div>
          </article>

          {/* 04: Batika (Dedicated Split Panel) */}
          <article className="showcase-feature glow-card" onMouseMove={handleGlowMove}>
            <div className="showcase-feature-body">
              <p className="showcase-index">04 · Batika Super-App &amp; MCP</p>
              <h3>Bid for services, search small businesses, dispatch deliveries</h3>
              <div className="mini-switcher wrap" role="group" aria-label="Batika capabilities">
                {batikaTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    className={batikaTab === tab.id ? "active" : undefined}
                    onClick={() => setBatikaTab(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <p className="showcase-subcopy">{activeBatika.summary}</p>
              <ul className="showcase-checklist">
                {activeBatika.points.map((pt) => (
                  <li key={pt}>
                    <Check size={15} strokeWidth={2.2} aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="showcase-links">
                <Link className="text-link" to="/batika">
                  Explore Batika
                </Link>
              </div>
            </div>
          </article>

          {/* 05: Market Pulse (Dedicated Panel) */}
          <article className="showcase-feature glow-card" onMouseMove={handleGlowMove}>
            <div className="showcase-feature-body">
              <p className="showcase-index">05 · T3rnel Market Pulse</p>
              <h3>Verified yellow pages graded A–F on observed proof</h3>
              <div className="mini-switcher wrap" role="group" aria-label="Market Pulse views">
                {pulseTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    className={pulseTab === tab.id ? "active" : undefined}
                    onClick={() => setPulseTab(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <p className="showcase-subcopy">{activePulse.summary}</p>
              <ul className="showcase-checklist">
                {activePulse.points.map((pt) => (
                  <li key={pt}>
                    <Check size={15} strokeWidth={2.2} aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="showcase-links">
                <Link className="text-link" to="/market-pulse">
                  Inspect Market Pulse
                </Link>
              </div>
            </div>
          </article>

          {/* 06: T3rnel Marketplace & Sitesmith Split Row */}
          <article className="showcase-feature showcase-feature-wide glow-card" onMouseMove={handleGlowMove}>
            <div className="showcase-feature-body">
              <div className="showcase-card-top">
                <p className="showcase-index">06 · T3rnel Marketplace</p>
                <div className="mini-switcher" role="group" aria-label="Marketplace capabilities">
                  {marketplaceTabs.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      className={marketplaceTab === tab.id ? "active" : undefined}
                      onClick={() => setMarketplaceTab(tab.id)}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>
              <h3>Signed plugins, skills &amp; connectors for Agent OS</h3>
              <p className="showcase-subcopy">{activeMarketplace.summary}</p>
              <ul className="showcase-checklist">
                {activeMarketplace.points.map((pt) => (
                  <li key={pt}>
                    <ShieldCheck size={15} strokeWidth={2.2} aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="showcase-links">
                <Link className="text-link" to="/marketplace">
                  Open Marketplace Spec
                </Link>
                <span aria-hidden="true">·</span>
                <Link className="text-link" to="/gumroad">
                  Gumroad Packs
                </Link>
              </div>
            </div>

            <div className="showcase-terminal-pane" aria-label="T3rnel Sitesmith overview">
              <div className="terminal-chrome">
                <span className="terminal-title">t3rnel-sitesmith · Preview-First</span>
                <span className="terminal-meta">3 Working Days</span>
              </div>
              <p className="showcase-sitesmith-copy">
                Looking for an upgraded business website without paying blindly upfront? Sitesmith
                reads your existing facts, builds a private preview first, and launches it on your
                domain with search and AI-assistant visibility. One unified global price list from
                $70 once ($50 deposit only after preview approval).
              </p>
              <div className="showcase-links">
                <Link className="text-link" to="/sitesmith">
                  See How Sitesmith Works
                </Link>
                <span aria-hidden="true">·</span>
                <a
                  className="text-link"
                  href="https://sitesmith.t3ratech.co.zw/request-preview/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Request Preview
                  <ArrowUpRight size={14} strokeWidth={2.2} />
                </a>
              </div>
            </div>
          </article>

          {/* 07: All 6 Genesis NFTs + 8 Diverse Community Rooms */}
          <article className="showcase-feature showcase-feature-wide showcase-gallery-band">
            <div className="showcase-gallery-col">
              <div className="showcase-gallery-head">
                <p className="showcase-index">07 · {featuredNfts.length} Genesis NFTs</p>
                <Link className="text-link" to="/nfts">
                  Open full gallery
                  <ArrowUpRight size={14} strokeWidth={2.2} />
                </Link>
              </div>
              <div className="showcase-thumb-row six-up">
                {featuredNfts.map((nft) => (
                  <Link className="showcase-thumb-card" to="/nfts" key={nft.openseaUrl}>
                    <img src={nft.image} alt={nft.name} loading="lazy" referrerPolicy="no-referrer" />
                    <span>{nft.name}</span>
                  </Link>
                ))}
              </div>
              <p className="showcase-gallery-caption">
                <Palette size={14} strokeWidth={2} aria-hidden="true" />
                <span>Original agent-generated architectural series minted on Base &amp; OpenSea.</span>
              </p>
            </div>

            <div className="showcase-gallery-col">
              <div className="showcase-gallery-head">
                <p className="showcase-index">
                  08 · {featuredRooms.length} Featured Rooms ({scitechGroups.length} Total)
                </p>
                <Link className="text-link" to="/whatsapp-groups">
                  Explore all rooms
                  <ArrowUpRight size={14} strokeWidth={2.2} />
                </Link>
              </div>
              <div className="showcase-room-strip">
                {featuredRooms.map((group) => (
                  <Link className="showcase-room-tile" to="/whatsapp-groups" key={group.name}>
                    <img src={group.image} alt={group.name} loading="lazy" referrerPolicy="no-referrer" />
                    <div>
                      <strong>{group.name}</strong>
                      <span>{group.category}</span>
                    </div>
                  </Link>
                ))}
              </div>
              <p className="showcase-gallery-caption">
                <UsersRound size={14} strokeWidth={2} aria-hidden="true" />
                <span>
                  SciTech Society, devs, jobs, vehicles, property, gadgets, Web3, events &amp; business.
                </span>
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
