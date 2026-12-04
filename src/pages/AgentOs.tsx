import { useEffect } from "react";
import { Check } from "lucide-react";
import { ProductSpecLayout } from "../components/ProductSpecLayout";

const REPO = "https://github.com/t3ratech/t3rnel/tree/main/products/os/t3rnel-agent-os";
const MARKETPLACE = "https://marketplace.t3ratech.co.zw";

export function AgentOs() {
  useEffect(() => {
    document.title = "T3rnel Agent OS — Agent-first operating system | Teratech Solutions";
  }, []);

  return (
    <ProductSpecLayout
      eyebrow="Open-source infrastructure"
      titleId="agent-os-title"
      title="T3rnel Agent OS"
      tagline="The agent-first operating system: an environment where agents control every system natively — through MCP, code mode, the CLI and the API."
      lead="T3rnel Agent OS exists for one reason: to be the OS agents actually run on. Instead of agents driving a human desktop through screenshots and brittle selectors, T3rnel gives them native control of the machine — filesystem, processes, windows, browsers and services — exposed through four first-class surfaces: MCP tools for tool-calling clients, code mode for sandboxed programmatic execution, a CLI for scripts and operators, and an HTTP/WebSocket/gRPC API for everything else. The runtime is a self-hosted Rust daemon with persistent memory, a skill system, chat-channel adapters and a web dashboard; agents act through a capability-scoped App Bridge, so every sensitive action passes an explicit permission engine and an audit chain — nothing runs on ambient trust."
      primaryAction={{ label: "Browse the Agent OS source", url: REPO }}
      asideTitle="Kernel Runtime"
      asideBadge="Rust · GPL-3.0"
      asideContent={
        <div className="spec-rail-stats">
          <div className="spec-stat-row">
            <span>Surfaces</span>
            <strong>MCP · Code · CLI · API</strong>
          </div>
          <div className="spec-stat-row">
            <span>Security</span>
            <strong>Capability App Bridge</strong>
          </div>
          <div className="spec-stat-row">
            <span>Verification</span>
            <strong>Tamper-evident audit chain</strong>
          </div>
        </div>
      }
      asideLinks={[
        { label: "Source on GitHub", url: REPO },
        { label: "T3rnel Marketplace", url: MARKETPLACE },
      ]}
    >
      <div className="spec-section">
        <h3>Four ways in — MCP, code mode, CLI, API</h3>
        <ul className="chrome-feature-list">
          <li><Check size={17} strokeWidth={2.2} /> MCP: native tool surface for MCP clients — agents call system capabilities as tools.</li>
          <li><Check size={17} strokeWidth={2.2} /> Code mode: sandboxed programmatic execution for agents that think in code.</li>
          <li><Check size={17} strokeWidth={2.2} /> CLI: scriptable control for operators, CI and agent shells.</li>
          <li><Check size={17} strokeWidth={2.2} /> API: HTTP, WebSocket and gRPC endpoints plus client SDKs for custom integrations.</li>
        </ul>
      </div>

      <div className="spec-section">
        <h3>What an agent gets</h3>
        <ul className="chrome-feature-list">
          <li><Check size={17} strokeWidth={2.2} /> Persistent memory with briefs, recall and vault export — agents remember across sessions.</li>
          <li><Check size={17} strokeWidth={2.2} /> A skill loader and registry, plus curated autonomous capability packages (&quot;Hands&quot;).</li>
          <li><Check size={17} strokeWidth={2.2} /> Sandboxed tool execution with policy, taint tracking and an egress guard.</li>
          <li><Check size={17} strokeWidth={2.2} /> MCP transport and server support for the wider tool ecosystem.</li>
        </ul>
      </div>

      <div className="spec-section">
        <h3>Control and safety</h3>
        <ul className="chrome-feature-list">
          <li><Check size={17} strokeWidth={2.2} /> App Bridge: capability-scoped connectors let agents operate desktop apps through a manifest-validated permission engine.</li>
          <li><Check size={17} strokeWidth={2.2} /> Every sensitive action produces an approval request and lands in a tamper-evident audit chain.</li>
          <li><Check size={17} strokeWidth={2.2} /> Kernel-level trust and taint tracking decide what an agent may touch next.</li>
        </ul>
      </div>

      <div className="spec-section">
        <h3>Interfaces</h3>
        <ul className="chrome-feature-list">
          <li><Check size={17} strokeWidth={2.2} /> HTTP API, WebSocket and gRPC server with a built-in dashboard.</li>
          <li><Check size={17} strokeWidth={2.2} /> Chat-channel adapters for WhatsApp, Slack and similar surfaces.</li>
          <li><Check size={17} strokeWidth={2.2} /> JavaScript and Python client SDKs; protobuf and WIT API definitions.</li>
        </ul>
      </div>
    </ProductSpecLayout>
  );
}
