import { useEffect } from "react";
import { ArrowUpRight, Check } from "lucide-react";

const REPO = "https://github.com/t3ratech/t3rnel/tree/main/products/os/t3rnel-agent-os";
const MARKETPLACE = "https://marketplace.t3ratech.co.zw";

export function AgentOs() {
  useEffect(() => {
    document.title = "T3rnel Agent OS — Open-source agent operating system | T3raTech";
  }, []);

  return (
    <section className="store-section page-section mcp-section" aria-labelledby="agent-os-title">
      <div className="section-inner">
        <div className="section-heading">
          <p className="section-label">Open-source infrastructure</p>
          <h2 id="agent-os-title">T3rnel Agent OS</h2>
          <p className="technology-lead">
            The agent-first operating system: an environment where agents control every system
            natively — through MCP, code mode, the CLI and the API.
          </p>
          <p className="chrome-description">
            T3rnel Agent OS exists for one reason: to be the OS agents actually run on. Instead of
            agents driving a human desktop through screenshots and brittle selectors, T3rnel gives
            them native control of the machine — filesystem, processes, windows, browsers and
            services — exposed through four first-class surfaces: MCP tools for tool-calling
            clients, code mode for sandboxed programmatic execution, a CLI for scripts and
            operators, and an HTTP/WebSocket/gRPC API for everything else. The runtime is a
            self-hosted Rust daemon with persistent memory, a skill system, chat-channel adapters
            and a web dashboard; agents act through a capability-scoped App Bridge, so every
            sensitive action passes an explicit permission engine and an audit chain — nothing
            runs on ambient trust.
          </p>
        </div>

        <div className="chrome-card mcp-card">
          <h3>Four ways in — MCP, code mode, CLI, API</h3>
          <ul className="chrome-feature-list">
            <li><Check size={18} strokeWidth={2.2} /> MCP: native tool surface for MCP clients — agents call system capabilities as tools.</li>
            <li><Check size={18} strokeWidth={2.2} /> Code mode: sandboxed programmatic execution for agents that think in code.</li>
            <li><Check size={18} strokeWidth={2.2} /> CLI: scriptable control for operators, CI and agent shells.</li>
            <li><Check size={18} strokeWidth={2.2} /> API: HTTP, WebSocket and gRPC endpoints plus client SDKs for custom integrations.</li>
          </ul>

          <h3>What an agent gets</h3>
          <ul className="chrome-feature-list">
            <li><Check size={18} strokeWidth={2.2} /> Persistent memory with briefs, recall and vault export — agents remember across sessions.</li>
            <li><Check size={18} strokeWidth={2.2} /> A skill loader and registry, plus curated autonomous capability packages (&quot;Hands&quot;).</li>
            <li><Check size={18} strokeWidth={2.2} /> Sandboxed tool execution with policy, taint tracking and an egress guard.</li>
            <li><Check size={18} strokeWidth={2.2} /> MCP transport and server support for the wider tool ecosystem.</li>
          </ul>

          <h3>Control and safety</h3>
          <ul className="chrome-feature-list">
            <li><Check size={18} strokeWidth={2.2} /> App Bridge: capability-scoped connectors let agents operate desktop apps through a manifest-validated permission engine.</li>
            <li><Check size={18} strokeWidth={2.2} /> Every sensitive action produces an approval request and lands in a tamper-evident audit chain.</li>
            <li><Check size={18} strokeWidth={2.2} /> Kernel-level trust and taint tracking decide what an agent may touch next.</li>
          </ul>

          <h3>Interfaces</h3>
          <ul className="chrome-feature-list">
            <li><Check size={18} strokeWidth={2.2} /> HTTP API, WebSocket and gRPC server with a built-in dashboard.</li>
            <li><Check size={18} strokeWidth={2.2} /> Chat-channel adapters for WhatsApp, Slack and similar surfaces.</li>
            <li><Check size={18} strokeWidth={2.2} /> JavaScript and Python client SDKs; protobuf and WIT API definitions.</li>
          </ul>

          <h3>Source and extensions</h3>
          <ul className="chrome-feature-list">
            <li>
              <Check size={16} strokeWidth={2.2} />
              <a className="text-link" href={REPO} target="_blank" rel="noreferrer">Source on GitHub</a>
              {" "}(GPL-3.0-or-later)
            </li>
            <li>
              <Check size={16} strokeWidth={2.2} />
              <a className="text-link" href={MARKETPLACE} target="_blank" rel="noreferrer">T3rnel Marketplace</a>
              {" "}— signed plugins, skills and connectors for the Agent OS
            </li>
          </ul>
          <p className="chrome-description">
            <a className="text-link" href={REPO} target="_blank" rel="noreferrer">
              Browse the Agent OS source <ArrowUpRight size={14} style={{ verticalAlign: "middle" }} />
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
