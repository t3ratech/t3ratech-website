import { useEffect } from "react";
import { Check, Globe2, ShieldCheck } from "lucide-react";
import { SUPPORTED_MCP_CLIENTS, chromeProduct, mcpProduct } from "../data";
import { ProductSpecLayout } from "../components/ProductSpecLayout";
import { CopyCodeBlock } from "../components/CopyCodeBlock";

const mcpConfigJson = `{
  "mcpServers": {
    "t3rnel-session": {
      "command": "npx",
      "args": ["-y", "@t3ratech/mcp-session-bridge"],
      "env": { "T3RNEL_SESSION_MODE": "auto" }
    }
  }
}`;

export function Mcp() {
  useEffect(() => {
    document.title = "MCP Session Bridge | T3rnel Browser Tools";
  }, []);

  return (
    <ProductSpecLayout
      eyebrow="MCP server"
      titleId="mcp-title"
      title={mcpProduct.name}
      tagline={mcpProduct.tagline}
      lead={mcpProduct.description}
      secondaryLead={
        <>
          It pairs with the{" "}
          <a className="text-link" href={chromeProduct.url} target="_blank" rel="noreferrer">
            T3rnel Browser extension
          </a>
          , which gives these tools access to the browser you are already signed into.
        </>
      }
      primaryAction={{ label: "View on npm", url: mcpProduct.url }}
      asideTitle="Bridge Spec"
      asideBadge="100 tools listed"
      asideContent={
        <div className="spec-rail-stats">
          <div className="spec-stat-row">
            <span>Transport</span>
            <strong>stdio + Loopback WS</strong>
          </div>
          <div className="spec-stat-row">
            <span>Standalone CDP</span>
            <strong>27 tools included</strong>
          </div>
          <div className="spec-stat-row">
            <span>Skill</span>
            <strong>{mcpProduct.skill.name}</strong>
          </div>
          <CopyCodeBlock code={mcpProduct.installCommand} label="Run via npx" />
        </div>
      }
      asideLinks={mcpProduct.listings}
    >
      <div className="spec-section">
        <h3>What it does</h3>
        <p className="chrome-description">
          MCP Session Bridge serves MCP over stdio to {SUPPORTED_MCP_CLIENTS}.
          It uses a dual-transport design:
        </p>
        <ul className="chrome-feature-list">
          <li>
            <ShieldCheck size={17} strokeWidth={2.2} />
            <strong>Extension mode</strong> — the bridge serves a loopback WebSocket that the T3rnel Browser extension dials out to, then executes calls against your real logged-in tabs. Pairing is a single &ldquo;Approve connection&rdquo; card in the extension&apos;s side panel on first connect, and it covers every MCP action permanently. The bridge itself is free; the Pro tools it can reach are gated by the extension&apos;s own licence. On extension or bridge builds older than 1.3.0 it still works through the legacy native-messaging host.
          </li>
          <li>
            <Globe2 size={17} strokeWidth={2.2} />
            <strong>Standalone mode (free)</strong> — launches its own headful or headless CDP browser on a persistent profile. No licence, no extension, no access to your everyday browser.
          </li>
        </ul>
      </div>

      <div className="spec-section">
        <h3>Install & Configure</h3>
        <p className="chrome-description">
          There is nothing to install — bridge 1.4.1 runs through npx. With AI/MCP automation allowed — the extension&apos;s default — the first connection is approved automatically:
          no pairing prompt, and no per-action prompts ever. Arming the approval gate in the extension&apos;s Settings is
          what brings back a one-time &ldquo;Approve connection&rdquo; card for new bridges. The old{" "}
          <code className="mcp-install-cmd">mcp-session-bridge --install</code> native-messaging flow remains only
          as a legacy fallback for extensions and bridges older than 1.3.0.
        </p>
        <p className="chrome-description">
          Add to your MCP client config ({SUPPORTED_MCP_CLIENTS}):
        </p>
        <CopyCodeBlock code={mcpConfigJson} label="mcpServers.json" />
      </div>

      <div className="spec-section">
        <h3>Tools included</h3>
        <p className="chrome-description">
          The extension brings 107 browser tools and the bridge adds two of its own, setup help and a page reader. Some
          AI apps accept no more than 100 tools, so the bridge lists the 100 most useful; the rest still run when called
          by name. 27 tools work without the extension, in a separate browser the bridge opens.
        </p>
        <ul className="chrome-feature-list">
          <li><Check size={16} strokeWidth={2.2} /> session_health — extension health and available browser APIs</li>
          <li><Check size={16} strokeWidth={2.2} /> session_list_tabs — open tabs with ids, titles, URLs</li>
          <li><Check size={16} strokeWidth={2.2} /> session_navigate — navigate a tab to a URL</li>
          <li><Check size={16} strokeWidth={2.2} /> session_snapshot — semantic snapshot with interactive element refs</li>
          <li><Check size={16} strokeWidth={2.2} /> session_read_page — full page content of an authenticated page</li>
          <li><Check size={16} strokeWidth={2.2} /> session_click / session_fill / session_type / session_press</li>
          <li><Check size={16} strokeWidth={2.2} /> session_evaluate — run JavaScript in the page context</li>
          <li><Check size={16} strokeWidth={2.2} /> session_screenshot — visible-area screenshot, PNG or JPEG</li>
          <li><Check size={16} strokeWidth={2.2} /> session_wait — wait for load, URL, or selector</li>
        </ul>
      </div>

      <div className="spec-section">
        <h3>Why this matters</h3>
        <p className="chrome-description">
          Other MCP tools can only read public pages. MCP Session Bridge uses the T3rnel Browser extension to extract
          data from the tab the user is already logged into. Great for pulling account details into an AI workflow,
          filling forms from existing page state, and building context-aware agents without sending cookies to a cloud browser.
        </p>
      </div>

      <div className="spec-section">
        <h3>The skill & source</h3>
        <p className="chrome-description">{mcpProduct.skill.summary}</p>
        <p className="chrome-description">
          <a href={mcpProduct.skill.url} target="_blank" rel="noreferrer">
            {mcpProduct.skill.name}
          </a>{" "}
          is published beside the server, so the tool names and counts it quotes are
          covered by that repository&apos;s tests. It is also on{" "}
          <a href={mcpProduct.skill.registryUrl} target="_blank" rel="noreferrer">Smithery</a>. The bridge is source-available — the same source the npm package ships. The T3rnel Browser extension it connects to is closed source and ships through the browser stores.
        </p>
      </div>
    </ProductSpecLayout>
  );
}
