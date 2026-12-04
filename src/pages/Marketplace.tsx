import { useEffect } from "react";
import { Check } from "lucide-react";
import { ProductSpecLayout } from "../components/ProductSpecLayout";

const MARKETPLACE = "https://marketplace.t3ratech.co.zw";
const AGENT_OS = "https://github.com/t3ratech/t3rnel/tree/main/products/os/t3rnel-agent-os";

export function Marketplace() {
  useEffect(() => {
    document.title = "T3rnel Marketplace — Plugins, Skills & Connectors | Teratech Solutions";
  }, []);

  return (
    <ProductSpecLayout
      eyebrow="Extension catalogue"
      titleId="marketplace-title"
      title="T3rnel Marketplace"
      tagline="Signed plugins, skills and connectors for the T3rnel Agent OS — every bundle SHA-512 verified before it runs."
      lead="The marketplace is the distribution surface for the Agent OS: a public catalogue of first-party bundles that extend what an agent can do — new tools, skills, channels and integrations — each published with a verifiable signature so an install can prove it came from us and was not tampered with in transit."
      primaryAction={{ label: "Browse the catalogue", url: MARKETPLACE }}
      asideTitle="Trust & Distribution"
      asideBadge="SHA-512 Verified"
      asideContent={
        <div className="spec-rail-stats">
          <div className="spec-stat-row">
            <span>Verification</span>
            <strong>SHA-512 signatures</strong>
          </div>
          <div className="spec-stat-row">
            <span>Curation</span>
            <strong>First-party releases</strong>
          </div>
          <div className="spec-stat-row">
            <span>Runtime</span>
            <strong>Rust / Cloudflare Workers</strong>
          </div>
        </div>
      }
      asideLinks={[
        { label: "marketplace.t3ratech.co.zw", url: MARKETPLACE },
        { label: "T3rnel Agent OS source", url: AGENT_OS },
      ]}
    >
      <div className="spec-section">
        <h3>What is listed</h3>
        <ul className="chrome-feature-list">
          <li><Check size={17} strokeWidth={2.2} /> Plugins that add capabilities to the Agent OS runtime.</li>
          <li><Check size={17} strokeWidth={2.2} /> Skills that teach agents how to use a product or workflow correctly.</li>
          <li><Check size={17} strokeWidth={2.2} /> Connectors that bridge the Agent OS to external services and channels.</li>
        </ul>
      </div>

      <div className="spec-section">
        <h3>Trust model</h3>
        <ul className="chrome-feature-list">
          <li><Check size={17} strokeWidth={2.2} /> Every bundle carries a SHA-512 signature checked before install.</li>
          <li><Check size={17} strokeWidth={2.2} /> First-party releases only — the catalogue is curated, not an open upload firehose.</li>
          <li><Check size={17} strokeWidth={2.2} /> Immutable release artifacts with a public smoke check against the live catalogue.</li>
        </ul>
      </div>

      <div className="spec-section">
        <h3>For agents and developers</h3>
        <ul className="chrome-feature-list">
          <li><Check size={17} strokeWidth={2.2} /> A public catalogue API an agent can query without a browser.</li>
          <li><Check size={17} strokeWidth={2.2} /> Publisher profiles, terms and package metadata behind authenticated APIs.</li>
          <li><Check size={17} strokeWidth={2.2} /> Built on the same Rust/Cloudflare Workers platform as the rest of the T3rnel stack.</li>
        </ul>
      </div>
    </ProductSpecLayout>
  );
}
