import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { ProductSpecLayout } from "../components/ProductSpecLayout";

const SITE = "https://konekted.t3ratech.co.zw";

export function Konekted() {
  useEffect(() => {
    document.title = "Konekted — Services, directory, deliveries & MCP | Teratech Solutions";
  }, []);

  return (
    <ProductSpecLayout
      eyebrow="Marketplace and services"
      titleId="konekted-title"
      title="Konekted"
      tagline="Bid for services, discover verified small businesses, coordinate deliveries, and access every workflow via MCP."
      lead="Konekted brings service bidding, a searchable small business directory, deliveries, jobs, property, vehicles, gadgets, shop products, and classifieds into one platform—reachable on web, Flutter apps, WhatsApp Business, zero-data USSD, and MCP."
      primaryAction={{ label: "Open konekted.t3ratech.co.zw", url: SITE }}
      asideTitle="Platform Stack"
      asideBadge="Web · USSD · MCP"
      asideContent={
        <div className="spec-rail-stats">
          <div className="spec-stat-row">
            <span>Channels</span>
            <strong>Web · Apps · WhatsApp · USSD · MCP</strong>
          </div>
          <div className="spec-stat-row">
            <span>Backend</span>
            <strong>Rust Workers + Neon PG</strong>
          </div>
          <div className="spec-stat-row">
            <span>Payments</span>
            <strong>
              <Link className="text-link" to="/wavepay">WavePay</Link>
            </strong>
          </div>
        </div>
      }
      asideLinks={[
        { label: "konekted.t3ratech.co.zw", url: SITE },
        { label: "Services", url: `${SITE}/services` },
        { label: "For developers and agents", url: `${SITE}/developers` },
      ]}
    >
      <div className="spec-section">
        <h3>What you can do</h3>
        <ul className="chrome-feature-list">
          <li><Check size={17} strokeWidth={2.2} /> <strong>Bid for services</strong> — post what you need once, compare transparent provider quotes side-by-side, hire, and rate completed work.</li>
          <li><Check size={17} strokeWidth={2.2} /> <strong>Directory for small businesses</strong> — discover verified local shops, mechanics, clinics, salons, and contractors indexed cleanly by category and suburb.</li>
          <li><Check size={17} strokeWidth={2.2} /> <strong>Deliveries &amp; classifieds</strong> — dispatch couriers and shop deliveries, or browse jobs, property, vehicles, gadgets, and events.</li>
          <li><Check size={17} strokeWidth={2.2} /> <strong>Same menus on WhatsApp &amp; USSD</strong> — place requests or browse listings even without mobile data.</li>
        </ul>
      </div>

      <div className="spec-section">
        <h3>Built for humans and AI agents</h3>
        <ul className="chrome-feature-list">
          <li><Check size={17} strokeWidth={2.2} /> <strong>MCP-ready platform</strong> — coding assistants and autonomous agents can search directory listings, compare quotes, and inspect categories programmatically.</li>
          <li><Check size={17} strokeWidth={2.2} /> Powered by Rust Workers over a shared domain model and Neon PostgreSQL.</li>
          <li><Check size={17} strokeWidth={2.2} /> End-to-end settlement and escrow handled by <Link className="text-link" to="/wavepay">WavePay</Link>.</li>
        </ul>
      </div>
    </ProductSpecLayout>
  );
}
