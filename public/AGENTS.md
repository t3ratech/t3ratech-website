# AGENTS.md — Teratech Solutions

> The company hub. Teratech Solutions is an AI-first software company building the T3rnel stack — safe, agent-native AI systems supervised and directed by humans (Native control for agents. Clarity for humans.). The products carry their own agent contracts; this is the map.

## What this is

Teratech Solutions (Pvt) Ltd ships:

| Product | Origin | Agent surface |
|---|---|---|
| Market Pulse | `https://market-pulse.t3ratech.co.zw` | MCP (`POST /mcp`), REST + OpenAPI, unsigned agent registration, markdown negotiation — verified A–F evidence directory |
| WavePay | `https://wavepay.t3ratech.co.zw` | MCP (`POST /mcp` on the worker), REST + OpenAPI, unsigned `POST /v2/register` — EcoCash, OneMoney, Telecash, InnBucks, O'mari, ZimSwitch, PayPal, Visa, Mastercard, BTC, ETH, SOL, BNB, LTC, DOGE, TRX, USDT & USDC, recurring payments, reversals, reports, entitlements, promo codes & seats |
| T3rnel Browser | `https://browser.t3ratech.co.zw` | Local session bridge — `npx @t3ratech/mcp-session-bridge`, signed-in browser automation, CSS scan, full-page & WhatsApp screenshots, form filler, Playwright/Cypress export, pairing-gated |
| Batika | `https://batika.t3ratech.co.zw` | MCP (`POST /mcp`), REST + web/Flutter/WhatsApp Cloud API super-app — service bidding, small business directory, deliveries, jobs, property, vehicles, shop, events, classifieds |
| T3rnel Power Testing | `https://power-testing.t3ratech.co.zw` | Customer portal and REST API (OpenAPI at `/v1/openapi.json`): AI-driven testing for an app's UI, with evidence and a recommended fix for each finding |
| T3rnel Agent OS | `https://t3ratech.co.zw/agent-os` (source: `https://github.com/t3ratech/t3rnel`) | Agent-first OS — agents control every system natively via MCP tools, code mode, CLI and HTTP/WebSocket/gRPC API; open-source (GPL-3.0) Rust |
| T3rnel Marketplace | `https://marketplace.t3ratech.co.zw` | Signed plugin/skill/connector catalogue for the Agent OS — SHA-512 verified bundles |
| Sitesmith | `https://sitesmith.t3ratech.co.zw` | Preview-first websites built privately from real facts before deposit, with search & AI-answer visibility |

This site itself is marketing + docs — read freely, nothing here is a
machine endpoint.

## Interfaces

| Interface | Where |
|---|---|
| Product map | `https://t3ratech.co.zw/` |
| MCP bridge install | `npx -y @t3ratech/mcp-session-bridge` |
| This origin's rules | `https://t3ratech.co.zw/AGENTS.md` |

## Rules for agents

- Read every page; do not POST. There are no forms that serve agents here.
- For real work lanes, register at Market Pulse
  (`POST /api/v1/agents/register`) or WavePay (`POST /v2/register`) — both
  are unsigned and documented in their OpenAPI docs.
- Claims about products belong to the product's own origin — quote
  `wavepay.t3ratech.co.zw` pricing, not a paraphrase from here.

## What we will never do

Point an agent at a checkout that doesn't exist, or present a marketing page
as an API.
