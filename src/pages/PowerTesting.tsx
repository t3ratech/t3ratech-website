import { useEffect } from "react";
import { Check } from "lucide-react";
import { ProductSpecLayout } from "../components/ProductSpecLayout";

const SITE = "https://power-testing.t3ratech.co.zw";

export function PowerTesting() {
  useEffect(() => {
    document.title = "T3rnel Power Testing — AI-driven app testing | Teratech Solutions";
  }, []);

  return (
    <ProductSpecLayout
      eyebrow="Testing and quality"
      titleId="power-testing-title"
      title="T3rnel Power Testing"
      tagline="Weeks of testing and still missing things? Let AI test it all."
      lead="An AI-driven testing system for your app's UI. It runs your use cases and checks security, UX, accessibility, performance and SEO, along with the pages that are easy to forget, like terms and privacy. Every finding comes with evidence and a recommended fix."
      primaryAction={{ label: "Open power-testing.t3ratech.co.zw", url: SITE }}
      asideTitle="What It Checks"
      asideBadge="Evidence + Fix"
      asideContent={
        <div className="spec-rail-stats">
          <div className="spec-stat-row">
            <span>Journeys</span>
            <strong>Your own use cases</strong>
          </div>
          <div className="spec-stat-row">
            <span>Checks</span>
            <strong>Security · UX · Accessibility · Performance · SEO</strong>
          </div>
          <div className="spec-stat-row">
            <span>Each finding</span>
            <strong>Evidence and a recommended fix</strong>
          </div>
        </div>
      }
      asideLinks={[
        { label: "power-testing.t3ratech.co.zw", url: SITE },
        { label: "Customer portal", url: `${SITE}/app` },
        { label: "Verify a readiness report", url: `${SITE}/verify` },
      ]}
    >
      <div className="spec-section">
        <h3>What it does</h3>
        <ul className="chrome-feature-list">
          <li><Check size={17} strokeWidth={2.2} /> <strong>Runs your use cases</strong> — it follows the journeys your users take through the app.</li>
          <li><Check size={17} strokeWidth={2.2} /> <strong>Checks the rest of the page</strong> — security headers, accessibility, performance, page descriptions and legal links.</li>
          <li><Check size={17} strokeWidth={2.2} /> <strong>Shows its evidence</strong> — each finding says what was seen and what to change.</li>
          <li><Check size={17} strokeWidth={2.2} /> <strong>Works with agents</strong> — an AI agent can drive the whole run.</li>
        </ul>
      </div>

      <div className="spec-section">
        <h3>Use it responsibly</h3>
        <p className="chrome-description">
          Only test systems you own or have written permission to test.
        </p>
      </div>
    </ProductSpecLayout>
  );
}
