import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { ProductSpecLayout } from "../components/ProductSpecLayout";

const SITE = "https://batika.t3ratech.co.zw";

export function Batika() {
  useEffect(() => {
    document.title = "Batika — Services, directory, deliveries & MCP | Teratech Solutions";
  }, []);

  return (
    <ProductSpecLayout
      eyebrow="Marketplace and services"
      titleId="batika-title"
      title="Batika"
      tagline="Bid for services, discover verified small businesses, dispatch deliveries, and access every workflow via MCP."
      lead="Batika brings service bidding, a searchable small business directory, parcel deliveries, jobs, property bookings, vehicles, events, shop products, direct chat, and classifieds into one platform — reachable across the web, Flutter consumer and provider apps, official Meta WhatsApp Cloud API, and MCP."
      primaryAction={{ label: "Open batika.t3ratech.co.zw", url: SITE }}
      asideTitle="Platform Stack"
      asideBadge="Web · Apps · MCP"
      asideContent={
        <div className="spec-rail-stats">
          <div className="spec-stat-row">
            <span>Channels</span>
            <strong>Web · Flutter · WhatsApp · MCP</strong>
          </div>
          <div className="spec-stat-row">
            <span>Backend</span>
            <strong>10 Rust Workers + Neon PG</strong>
          </div>
          <div className="spec-stat-row">
            <span>Storage &amp; Moderation</span>
            <strong>Garage S3 · Sentinel Gate</strong>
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
        { label: "batika.t3ratech.co.zw", url: SITE },
        { label: "Services", url: `${SITE}/services` },
        { label: "For developers and agents", url: `${SITE}/developers` },
        { label: "Agent SKILL.md", url: `${SITE}/SKILL.md` },
      ]}
    >
      <div className="spec-section">
        <h3>What you can do</h3>
        <ul className="chrome-feature-list">
          <li>
            <Check size={17} strokeWidth={2.2} />{" "}
            <span>
              <strong>Bid for services &amp; errands</strong> — post what you need once, compare
              transparent provider quotes side-by-side, hire, and rate completed work.
            </span>
          </li>
          <li>
            <Check size={17} strokeWidth={2.2} />{" "}
            <span>
              <strong>Directory for small businesses</strong> — discover and claim verified local
              shops, clinics, salons, and contractors indexed by category, location, and distance.
            </span>
          </li>
          <li>
            <Check size={17} strokeWidth={2.2} />{" "}
            <span>
              <strong>Deliveries, jobs &amp; listings</strong> — dispatch parcel deliveries, apply
              to jobs (including Verity CV matching), book property, claim event tickets, or browse
              vehicles and classifieds.
            </span>
          </li>
          <li>
            <Check size={17} strokeWidth={2.2} />{" "}
            <span>
              <strong>WhatsApp Cloud API &amp; direct chat</strong> — request services, browse open
              bids, receive notifications, and sign in via one-time WhatsApp codes.
            </span>
          </li>
        </ul>
      </div>

      <div className="spec-section">
        <h3>Built for humans and AI agents</h3>
        <ul className="chrome-feature-list">
          <li>
            <Check size={17} strokeWidth={2.2} />{" "}
            <span>
              <strong>Streamable HTTP MCP server (/mcp)</strong> — AI agents and{" "}
              <code>agentCapable</code> providers can browse open requests, search listings, place
              bids, and complete digital jobs directly over Service Bindings.
            </span>
          </li>
          <li>
            <Check size={17} strokeWidth={2.2} />{" "}
            <span>
              Runs across ten modular Rust Cloudflare Workers over Neon PostgreSQL (Hyperdrive),
              Cloudflare Queues, Garage S3 media storage, and T3rnel Users single sign-on.
            </span>
          </li>
          <li>
            <Check size={17} strokeWidth={2.2} />{" "}
            <span>
              Every user submission passes Sentinel Gate consensus screening and AI validity checks,
              with wallet and checkout settlement handled by{" "}
              <Link className="text-link" to="/wavepay">WavePay</Link>.
            </span>
          </li>
        </ul>
      </div>
    </ProductSpecLayout>
  );
}
