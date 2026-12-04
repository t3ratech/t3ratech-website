import { useEffect } from "react";
import { Check } from "lucide-react";
import { ProductSpecLayout } from "../components/ProductSpecLayout";

const SITE = "https://sitesmith.t3ratech.co.zw";

export function Sitesmith() {
  useEffect(() => {
    document.title = "Sitesmith — Websites built before you pay | Teratech Solutions";
  }, []);

  return (
    <ProductSpecLayout
      eyebrow="Websites and visibility"
      titleId="sitesmith-title"
      title="T3rnel Sitesmith"
      tagline="Your new website, built before you pay a cent."
      lead="We study a business's current website, build a better one from the facts it already publishes, and show it privately. The owner decides after seeing it. Once they choose an option, the site is live on their own address within 3 working days, with the work that gets it found: directory listings, social pages, first posts and search registration."
      primaryAction={{ label: "Open sitesmith.t3ratech.co.zw", url: SITE }}
      asideTitle="Delivery Model"
      asideBadge="3 Working Days"
      asideContent={
        <div className="spec-rail-stats">
          <div className="spec-stat-row">
            <span>Preview</span>
            <strong>Private, before deposit</strong>
          </div>
          <div className="spec-stat-row">
            <span>US & UK</span>
            <strong>From $990</strong>
          </div>
          <div className="spec-stat-row">
            <span>Checkout</span>
            <strong>PayPal · USDT · PayNow</strong>
          </div>
        </div>
      }
      asideLinks={[
        { label: "sitesmith.t3ratech.co.zw", url: SITE },
        { label: "Full pricing", url: `${SITE}/pricing/` },
        { label: "Verify preview", url: `${SITE}/verify/` },
      ]}
    >
      <div className="spec-section">
        <h3>How it works</h3>
        <ul className="chrome-feature-list">
          <li><Check size={17} strokeWidth={2.2} /> We read the business&apos;s site and check how it shows on Google, Google Maps and AI assistants.</li>
          <li><Check size={17} strokeWidth={2.2} /> We build the new site first, as a private preview hidden from search engines.</li>
          <li><Check size={17} strokeWidth={2.2} /> The owner replies with the option they want and pays the deposit on a WavePay checkout, or says no thanks and we delete it.</li>
          <li><Check size={17} strokeWidth={2.2} /> We launch on their address and run the Visibility Launch.</li>
        </ul>
      </div>

      <div className="spec-section">
        <h3>Options</h3>
        <ul className="chrome-feature-list">
          <li><Check size={17} strokeWidth={2.2} /> <strong>Essential</strong>: a professional site we keep up to date.</li>
          <li><Check size={17} strokeWidth={2.2} /> <strong>Self-Managed</strong>: the owner&apos;s team updates pages, people, news and photos.</li>
          <li><Check size={17} strokeWidth={2.2} /> <strong>Signature</strong>: the cinematic design, with photos and video the team manages.</li>
        </ul>
        <p className="chrome-description">
          US and UK prices start at $990; Zimbabwe has its own list. Payment by PayPal, USDT on BNB
          Smart Chain, or PayNow in Zimbabwe, always through WavePay.
        </p>
      </div>

      <div className="spec-section">
        <h3>Received a preview from us?</h3>
        <p className="chrome-description">
          Genuine emails come only from admin@t3ratech.co.zw. We never ask for passwords or bank
          details, and never ask you to pay anywhere but a WavePay checkout.{" "}
          <a className="text-link" href={`${SITE}/verify/`} target="_blank" rel="noreferrer">How to check</a>.
        </p>
      </div>
    </ProductSpecLayout>
  );
}
