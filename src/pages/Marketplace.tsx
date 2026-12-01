import { useEffect } from "react";
import { ArrowUpRight, Check } from "lucide-react";

const MARKETPLACE = "https://marketplace.t3ratech.co.zw";
const AGENT_OS = "https://github.com/t3ratech/t3rnel/tree/main/products/os/t3rnel-agent-os";

export function Marketplace() {
  useEffect(() => {
    document.title = "T3rnel Marketplace — Plugins, Skills & Connectors | T3raTech";
  }, []);

  return (
    <section className="store-section page-section mcp-section" aria-labelledby="marketplace-title">
      <div className="section-inner">
        <div className="section-heading">
          <p className="section-label">Extension catalogue</p>
          <h2 id="marketplace-title">T3rnel Marketplace</h2>
          <p className="technology-lead">
            Signed plugins, skills and connectors for the T3rnel Agent OS — every bundle
            SHA-512 verified before it runs.
          </p>
          <p className="chrome-description">
            The marketplace is the distribution surface for the Agent OS: a public catalogue of
            first-party bundles that extend what an agent can do — new tools, skills, channels
            and integrations — each published with a verifiable signature so an install can prove
            it came from us and was not tampered with in transit.
          </p>
        </div>

        <div className="chrome-card mcp-card">
          <h3>What is listed</h3>
          <ul className="chrome-feature-list">
            <li><Check size={18} strokeWidth={2.2} /> Plugins that add capabilities to the Agent OS runtime.</li>
            <li><Check size={18} strokeWidth={2.2} /> Skills that teach agents how to use a product or workflow correctly.</li>
            <li><Check size={18} strokeWidth={2.2} /> Connectors that bridge the Agent OS to external services and channels.</li>
          </ul>

          <h3>Trust model</h3>
          <ul className="chrome-feature-list">
            <li><Check size={18} strokeWidth={2.2} /> Every bundle carries a SHA-512 signature checked before install.</li>
            <li><Check size={18} strokeWidth={2.2} /> First-party releases only — the catalogue is curated, not an open upload firehose.</li>
            <li><Check size={18} strokeWidth={2.2} /> Immutable release artifacts with a public smoke check against the live catalogue.</li>
          </ul>

          <h3>For agents and developers</h3>
          <ul className="chrome-feature-list">
            <li><Check size={18} strokeWidth={2.2} /> A public catalogue API an agent can query without a browser.</li>
            <li><Check size={18} strokeWidth={2.2} /> Publisher profiles, terms and package metadata behind authenticated APIs.</li>
            <li><Check size={18} strokeWidth={2.2} /> Built on the same Rust/Cloudflare Workers platform as the rest of the T3rnel stack.</li>
          </ul>

          <h3>Links</h3>
          <ul className="chrome-feature-list">
            <li>
              <Check size={16} strokeWidth={2.2} />
              <a className="text-link" href={MARKETPLACE} target="_blank" rel="noreferrer">Open marketplace.t3ratech.co.zw</a>
            </li>
            <li>
              <Check size={16} strokeWidth={2.2} />
              <a className="text-link" href={AGENT_OS} target="_blank" rel="noreferrer">T3rnel Agent OS source</a>
            </li>
          </ul>
          <p className="chrome-description">
            <a className="text-link" href={MARKETPLACE} target="_blank" rel="noreferrer">
              Browse the catalogue <ArrowUpRight size={14} style={{ verticalAlign: "middle" }} />
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
