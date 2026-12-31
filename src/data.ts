import React from "react";
import { Bot, Boxes, BrainCircuit, ClipboardCheck, Cpu, Facebook, Github, Globe2, Linkedin, MessageSquareText, Monitor, Moon, Palette, Radar, ShoppingBag, Store, Sun, TrendingUp, Twitter, UsersRound, Waves } from "lucide-react";
import gumroadProductsJson from "./data/gumroadProducts.json";
import nftsJson from "./data/nfts.json";

export type CommunityGroup = {
  name: string;
  category: string;
  description: string;
  image: string;
};

export type NFTSeries = {
  name: string;
  seriesKey: string;
  tagline: string;
  description: string;
  image: string;
  openseaUrl: string;
};

export type SocialLink = {
  name: string;
  label: string;
  url: string;
  category: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
};

export type ThemePreference = "light" | "dark" | "auto";

export const themeStorageKey = "t3ratech-theme";
export const defaultThemePreference: ThemePreference = "auto";

export const SUPPORTED_MCP_CLIENTS =
  "Claude Code/Desktop, Cursor, VS Code, Windsurf, Antigravity, IntelliJ, Codex, Grok Build, Kimi Code/Desktop, JCode, Cline, OpenCode, Continue.dev, KiloCode, Roo Code, Aider, OpenClaw, Hermes, OpenFang and any MCP client";

export const themeOptions: Array<{
  value: ThemePreference;
  label: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
}> = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "auto", label: "Auto", icon: Monitor },
];

export function isThemePreference(value: string | null): value is ThemePreference {
  return value === "light" || value === "dark" || value === "auto";
}

export function getInitialThemePreference(): ThemePreference {
  if (typeof window === "undefined") {
    return defaultThemePreference;
  }

  const storedPreference = window.localStorage.getItem(themeStorageKey);
  return isThemePreference(storedPreference) ? storedPreference : defaultThemePreference;
}

export function resolveTheme(preference: ThemePreference, mediaQuery: MediaQueryList): Exclude<ThemePreference, "auto"> {
  if (preference === "auto") {
    return mediaQuery.matches ? "dark" : "light";
  }

  return preference;
}

export const nftSeriesList: NFTSeries[] = nftsJson;

export const socialLinks: SocialLink[] = [
  {
    name: "Facebook",
    label: "Our #Facebook Page",
    url: "https://www.facebook.com/t3ratech",
    category: "Official Facebook Page",
    icon: Facebook,
  },
  {
    name: "LinkedIn",
    label: "Our #LinkedIn Company",
    url: "https://www.linkedin.com/company/t3ratech",
    category: "Official LinkedIn Channel",
    icon: Linkedin,
  },
  {
    name: "Gumroad Shop",
    label: "Our #Gumroad Digital Content Shop",
    url: "https://t3rnel.gumroad.com/",
    category: "Digital Products & Content",
    icon: Globe2,
  },
  {
    name: "GitHub",
    label: "Our #GitHub",
    url: "https://github.com/t3ratech",
    category: "Open Source Code & Repositories",
    icon: Github,
  },
  {
    name: "Twitter / X",
    label: "Our #Twitter / X account",
    url: "https://x.com/t3ratech",
    category: "Official Twitter / X Channel",
    icon: Twitter,
  },
  {
    name: "Reddit Page",
    label: "Our #Reddit Page",
    url: "https://www.reddit.com/user/t3ratech/",
    category: "Reddit Community & Discussions",
    icon: MessageSquareText,
  },
  {
    name: "OpenSea NFT Marketplace",
    label: "Our #OpenSea #NFT Marketplace",
    url: "https://opensea.io/collection/t3rnel-genesis",
    category: "Genesis NFT Collection",
    icon: Palette,
  },
];

export const ecosystemPrinciples = [
  {
    label: "01 · Agent-Native Capability",
    title: "Agents should operate systems directly, not guess pixels from screenshots.",
    body: "Instead of fragile selectors and synthetic click-farms, software should expose explicit MCP tools, code execution sandboxes, and clear permission boundaries right at the operating layer.",
  },
  {
    label: "02 · Human-Directed Sessions",
    title: "Run AI inside the browser you are already signed into.",
    body: "Stop exporting cookies to remote cloud browsers. Keeping automation on loopback preserves session state while keeping sensitive clicks supervised and directed by the human operator.",
  },
  {
    label: "03 · Evidence & Settlement",
    title: "Real commerce rails paired with verifiable outcomes.",
    body: "EcoCash, OneMoney, Telecash, InnBucks, O'mari, ZimSwitch, PayPal, and 9 crypto rails settle cleanly alongside SHA-512 signed bundles and A–F evidence logs.",
  },
];

export const technologyHighlights = [
  "Agent-first OS",
  "Code mode",
  "MCP tools",
  "MCP Session Bridge",
  "A2A protocol",
  "Agent swarms",
  "WASM skills",
  "Capability tokens",
  "Human approval gates",
  "App Bridge",
  "RBAC",
  "Signed bundles (SHA-512)",
  "Evidence ledgers (SHA-256)",
  "Tamper-evident audit chain",
  "Rust kernels",
  "Cloudflare Workers",
  "Workers KV & R2",
  "D1 & SQLite",
  "Playwright & Cypress export",
  "Patrol UI testing",
  "React",
  "TypeScript",
  "Vite",
  "Flutter & Web",
  "React Native & Expo",
  "gRPC streams",
  "WebSockets & SSE",
  "HTTP / REST OpenAPI",
  "PostgreSQL & Neon",
  "Redis",
  "Kafka",
  "LanceDB & Vector search",
  "Knowledge graphs",
  "Argon2id & JWT",
  "Taint tracking & Egress guard",
  "Encrypted local vault (AES-256)",
  "OpenTelemetry",
  "Terraform & Docker",
  "LLM guardrails",
  "WhatsApp Cloud API",
  "PayNow · PayPal · BTC · ETH · SOL · BNB · LTC · DOGE · TRX · USDT · USDC",
  "Recurring billing, Reversals & Seats",
  "AGENTS.md & llms.txt",
  "SEO & JSON-LD",
];

export const values = ["Agent-Native", "Human-Gated", "Evidence-Backed", "Built to Ship"];

export const scitechCommunityUrl = "https://chat.whatsapp.com/JSFpsyPF2LvHYXmZRS8Y1C";

export const scitechGroups: CommunityGroup[] = [
  {
    name: "SciTech Society",
    category: "Science and technology",
    description:
      "The general room for science, technology, innovation, opportunities, trends, useful news, and practical knowledge sharing.",
    image: "/assets/scitech/scitech-society.jpg",
  },
  {
    name: "Zim Developers",
    category: "Software development",
    description:
      "A developer space for software opportunities, technical discussion, jobs, ideas, and peer support.",
    image: "/assets/scitech/zim-developers.jpg",
  },
  {
    name: "WomenTech Zimbabwe",
    category: "Women in technology",
    description:
      "A support network for women in technology, covering learning, mentorship, resources, events, networking, jobs, and internships.",
    image: "/assets/scitech/womentech-zimbabwe.jpg",
  },
  {
    name: "SciTech Jobs",
    category: "STEM opportunities",
    description:
      "A focused jobs room for science and technology roles, remote work, projects, part-time work, and once-off technical tasks.",
    image: "/assets/scitech/scitech-jobs.jpg",
  },
  {
    name: "Wakanda Jobs",
    category: "Work and opportunity",
    description:
      "A broader jobs community connecting employers and workers across professional services, trades, creative work, logistics, retail, and hospitality.",
    image: "/assets/scitech/wakanda-jobs.jpg",
  },
  {
    name: "MotoVerse",
    category: "Mobility and vehicles",
    description:
      "A motoring network for vehicles, spares, repairs, services, imports, exports, events, trade, and legal transport information.",
    image: "/assets/scitech/motoverse.jpg",
  },
  {
    name: "Perfect Property Portal",
    category: "Real estate",
    description:
      "A dedicated property space for residential, student housing, commercial property, farms, stands, rentals, offices, warehouses, and verified listings.",
    image: "/assets/scitech/perfect-property-portal.jpg",
  },
  {
    name: "Gadget Galaxy",
    category: "Devices and electronics",
    description:
      "A practical space for gadgets, reviews, deals, phones, laptops, cameras, gaming devices, drones, Starlink, repairs, and tech know-how.",
    image: "/assets/scitech/gadget-galaxy.jpg",
  },
  {
    name: "Web3, Crypto & Trade Squad",
    category: "Web3 and markets",
    description:
      "A learning and discussion space for Web3, crypto, NFTs, smart contracts, market tools, trading systems, and safer peer exchange.",
    image: "/assets/scitech/web3-crypto-and-trade-squad.jpg",
  },
  {
    name: "T3raTrade Signals",
    category: "Market intelligence",
    description:
      "AI-assisted technical analysis and signal monitoring for gold, silver, synthetic indices, and market education, with clear non-advice framing.",
    image: "/assets/scitech/t3ratrade-signals.jpg",
  },
  {
    name: "Zim Gamers_Hub",
    category: "Gaming culture",
    description:
      "A home for gamers to discuss releases, share tips, organize sessions, and grow local gaming culture.",
    image: "/assets/scitech/zim-gamers-hub.jpg",
  },
  {
    name: "The Events Plug",
    category: "Events",
    description:
      "A hub for music, markets, conferences, workshops, church events, competitions, sports, networking, arts, and culture.",
    image: "/assets/scitech/the-events-plug.jpg",
  },
  {
    name: "The Link Loop",
    category: "Community directory",
    description:
      "A discovery lane for productive WhatsApp, Facebook, Telegram, and Discord groups, communities, channels, and public links.",
    image: "/assets/scitech/the-link-loop.jpg",
  },
  {
    name: "The Bees Knees",
    category: "Business and news",
    description:
      "A business and news room for entrepreneurs, market trends, industry insights, ideas, questions, and practical community discussion.",
    image: "/assets/scitech/the-bees-knees.jpg",
  },
];

export type GumroadProduct = {
  name: string;
  url: string;
  price_usd: number;
  summary: string;
};

export const gumroadProducts: GumroadProduct[] = gumroadProductsJson;

export type ChromeProduct = {
  name: string;
  tagline: string;
  description: string;
  url: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
};

export const chromeProduct: ChromeProduct = {
  name: "T3rnel Browser",
  tagline: "Let your AI use the browser you're signed in to. Plus a CSS inspector, full page screenshots, Markdown viewer and test recorder.",
  description:
    "Is your AI agent stuck at a login page you got past this morning? T3rnel Browser lets it work in your own tabs, on the sites you're already signed in to. You don't hand over a password, and browser control is free with no account. Without an AI, it's a CSS inspector, a full page screenshot tool that also captures a whole WhatsApp chat, a Markdown viewer and a test recorder. Your AI can also call the WebMCP tools a page offers, and block or fake requests while testing.",
  url: "https://browser.t3ratech.co.zw/",
  icon: Monitor,
};

export type McpProduct = {
  name: string;
  tagline: string;
  description: string;
  url: string;
  sourceUrl: string;
  skill: { name: string; url: string; registryUrl: string; summary: string };
  listings: { label: string; url: string }[];
  installCommand: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
};

export const mcpProduct: McpProduct = {
  name: "MCP Session Bridge",
  tagline: "Connect your logged-in browser directly to your AI assistant — take screenshots, fill forms, and automate safely.",
  description: `Stop forcing AI agents to log in from scratch in blind cloud containers. Connect ${SUPPORTED_MCP_CLIENTS} straight to your own signed-in browser over loopback to capture full-page screenshots, extract authenticated content, fill forms, and approve sensitive steps before they happen — or launch a local CDP browser automatically.`,
  url: "https://www.npmjs.com/package/@t3ratech/mcp-session-bridge",
  sourceUrl: "https://github.com/t3ratech/mcp-session-bridge",
  skill: {
    name: "signed-in-browser",
    url: "https://github.com/t3ratech/mcp-session-bridge/tree/main/agent-skills/signed-in-browser",
    registryUrl: "https://smithery.ai/skills/t3ratech-dev/signed-in-browser",
    summary:
      "Tools tell an agent what it can do; a skill tells it when — and when not to. This one says a public page should be fetched rather than driven through somebody's live browser, leads with the risk of acting in a browser logged into real accounts, and tells the agent to verify a change rather than assume a resolved call made one.",
  },
  listings: [
    { label: "npm", url: "https://www.npmjs.com/package/@t3ratech/mcp-session-bridge" },
    { label: "Source", url: "https://github.com/t3ratech/mcp-session-bridge" },
    { label: "Smithery", url: "https://smithery.ai/servers/t3ratech-dev/mcp-session-bridge" },
    { label: "Skill on Smithery", url: "https://smithery.ai/skills/t3ratech-dev/signed-in-browser" },
  ],
  installCommand: "npx -y @t3ratech/mcp-session-bridge",
  icon: Bot,
};

export const wavepayProduct: McpProduct = {
  name: "WavePay",
  tagline: "Unified payments, subscriptions, promo codes, license seats, and MCP settlement across mobile money, cards, PayPal, and 9 crypto rails.",
  description:
    "Accept EcoCash, OneMoney, Telecash, InnBucks, O'mari, ZimSwitch, Visa, Mastercard, PayPal, BTC, ETH, SOL, BNB, LTC, DOGE, TRX, USDT, and USDC in one gateway. Includes recurring payments, reversals, financial reports, entitlements, promo codes, seat management, signed webhooks, and an agent-ready Streamable HTTP MCP endpoint.",
  url: "https://wavepay.t3ratech.co.zw",
  sourceUrl: "https://github.com/t3ratech/wavepay",
  skill: {
    name: "wavepay",
    url: "https://wavepay.t3ratech.co.zw/skill.md",
    registryUrl: "https://registry.modelcontextprotocol.io",
    summary:
      "Register a merchant, mint a key, manage seats and promo codes, create checkouts, trigger reversals, and poll to settlement via MCP.",
  },
  listings: [
    { label: "Live site", url: "https://wavepay.t3ratech.co.zw" },
    { label: "Pricing", url: "https://wavepay.t3ratech.co.zw/pricing.html" },
    { label: "Docs", url: "https://wavepay.t3ratech.co.zw/docs.html" },
    { label: "Skill", url: "https://wavepay.t3ratech.co.zw/skill.md" },
  ],
  installCommand: `curl -s "https://wavepay.t3ratech.co.zw/skill.md" | head -40`,
  icon: Waves,
};

export const t3rnelMarketPulseProduct: McpProduct = {
  name: "T3rnel Market Pulse",
  tagline: "The verified yellow pages of the agent economy — graded A–F on observed proof.",
  description:
    "Find work lanes, MCP servers, tools, skills, models, and platforms backed by an immutable evidence ledger. Every listing is graded A–F or Unknown from real observed payouts and responses; rankings cannot be bought, and every record is queryable via Streamable HTTP MCP.",
  url: "https://t3rnel-market-pulse.t3ratech.workers.dev",
  sourceUrl: "https://github.com/t3ratech/t3rnel/tree/main/products/websites/t3rnel-market-pulse",
  skill: {
    name: "t3rnel-market-pulse",
    url: "https://github.com/t3ratech/t3rnel/tree/main/products/websites/t3rnel-market-pulse",
    registryUrl: "",
    summary:
      "Ask should-i-bid before working a lane; Unknown is a valid answer, evidence is not for sale.",
  },
  listings: [
    { label: "Live directory", url: "https://t3rnel-market-pulse.t3ratech.workers.dev" },
    { label: "Agent card", url: "https://t3rnel-market-pulse.t3ratech.workers.dev/.well-known/agent-card.json" },
    { label: "Source", url: "https://github.com/t3ratech/t3rnel/tree/main/products/websites/t3rnel-market-pulse" },
  ],
  installCommand: `curl -s "https://t3rnel-market-pulse.t3ratech.workers.dev/.well-known/agent-card.json"`,
  icon: Radar,
};

export type NavItem = {
  path: string;
  label: string;
  group?: string;
};

export type AgentSkill = {
  name: string;
  tagline: string;
  description: string;
  points: string[];
  sourceUrl: string;
  registryUrl?: string;
};

export const agentSkills: AgentSkill[] = [
  {
    name: "signed-in-browser",
    tagline: "Working safely inside a browser the operator is already signed into.",
    description:
      "The capability is the easy half. Most of this skill is about restraint: when the tool is the wrong choice, and what to confirm before acting in a session that holds someone's real accounts.",
    points: [
      "Says when not to use it — a public page should be fetched, not driven through a live browser.",
      "Leads with the risk: a wrong click sends mail, cancels a subscription or moves money.",
      "Never enters a credential the model generated — passwords, one-time codes and card numbers are refused.",
      "Says to verify: a click that resolves is not a click that worked.",
    ],
    sourceUrl: "https://github.com/t3ratech/mcp-session-bridge/tree/main/agent-skills/signed-in-browser",
    registryUrl: "https://smithery.ai/skills/t3ratech-dev/signed-in-browser",
  },
];

export const navItems: NavItem[] = [
  { path: "/", label: "Home" },
  { path: "/extensions", label: "Browser & Extensions", group: "Products" },
  { path: "/mcp", label: "MCP Bridge", group: "Products" },
  { path: "/market-pulse", label: "Market Pulse", group: "Products" },
  { path: "/wavepay", label: "WavePay", group: "Products" },
  { path: "/sitesmith", label: "Sitesmith", group: "Products" },
  { path: "/batika", label: "Batika", group: "Products" },
  { path: "/power-testing", label: "Power Testing", group: "Products" },
  { path: "/agent-os", label: "Agent OS", group: "Products" },
  { path: "/marketplace", label: "Marketplace", group: "Products" },
  { path: "/skills", label: "Agent Skills" },
  { path: "/nfts", label: "NFTs" },
  { path: "/gumroad", label: "Gumroad" },
  { path: "/whatsapp-groups", label: "WhatsApp Groups" },
  { path: "/privacy", label: "Privacy" },
  { path: "/terms", label: "Terms" },
];

export type PageLink = {
  path: string;
  label: string;
  description: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
};

export const exploreLinks: PageLink[] = [
  { path: "/whatsapp-groups", label: "WhatsApp Groups", description: "SciTech community rooms for devs, jobs, gadgets, property, and vehicles.", icon: UsersRound },
  { path: "/nfts", label: "NFTs", description: "Six Genesis agent-art series on OpenSea.", icon: Palette },
  { path: "/gumroad", label: "Gumroad", description: "Reports, datasets, courses and digital products.", icon: ShoppingBag },
  { path: "/chrome", label: "Chrome", description: "T3rnel Browser extension for signed-in automation & screenshots.", icon: Monitor },
  { path: "/mcp", label: "MCP", description: "MCP Session Bridge for AI coding assistants.", icon: Bot },
  { path: "/wavepay", label: "WavePay", description: "EcoCash, OneMoney, Telecash, InnBucks, O'mari, ZimSwitch, PayPal, BTC, ETH, SOL, BNB, LTC, DOGE, TRX, USDT, USDC & billing.", icon: Waves },
  { path: "/sitesmith", label: "Sitesmith", description: "Websites built privately before you pay, with visibility launch.", icon: Globe2 },
  { path: "/batika", label: "Batika", description: "Super-app for service bidding, small business directory, deliveries, jobs & MCP.", icon: Store },
  { path: "/power-testing", label: "T3rnel Power Testing", description: "AI-driven app testing: security, UX, accessibility, performance and SEO, with evidence and a fix for each finding.", icon: ClipboardCheck },
  { path: "/agent-os", label: "T3rnel Agent OS", description: "The agent-first operating system: an environment where agents control every system natively.", icon: Cpu },
  { path: "/marketplace", label: "T3rnel Marketplace", description: "Signed plugins, skills and connectors for the Agent OS — SHA-512 verified bundles.", icon: Boxes },
  { path: "/market-pulse", label: "Market Pulse", description: "Evidence-graded A–F yellow pages and MCP directory for the agent economy.", icon: TrendingUp },
  { path: "/skills", label: "Agent Skills", description: "Battle-tested skills that teach agents how to act safely.", icon: BrainCircuit },
];
