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
            <span>Global Pricing</span>
            <strong>$70 · $120 · $180 USD</strong>
          </div>
          <div className="spec-stat-row">
            <span>Deposit</span>
            <strong>$50 after preview</strong>
          </div>
          <div className="spec-stat-row">
            <span>Checkout</span>
            <strong>PayNow · PayPal · USDT</strong>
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
        <h3>Options &amp; Pricing</h3>
        <p className="chrome-description">
          One unified price list in US dollars, wherever you are. Every option starts with a $50
          deposit once you approve your preview (with the balance due when your site goes live) and
          includes the Visibility Launch.
        </p>
        <ul className="chrome-feature-list">
          <li>
            <Check size={17} strokeWidth={2.2} />{" "}
            <span>
              <strong>Essential — $70 once, then $20/year</strong> for your address and hosting: a
              polished, professional site we keep up to date for you (2 changes a month included).
            </span>
          </li>
          <li>
            <Check size={17} strokeWidth={2.2} />{" "}
            <span>
              <strong>Self-Managed — $120 once, then $25/year</strong> for your address and hosting:
              your team updates pages, people, news and photos from any phone or computer.
            </span>
          </li>
          <li>
            <Check size={17} strokeWidth={2.2} />{" "}
            <span>
              <strong>Signature — $180 once, then $30/year</strong> for your address and hosting:
              the cinematic scroll-driven design with photos and video clips managed by your team.
            </span>
          </li>
        </ul>
        <p className="chrome-description">
          Optional <strong>Stay Visible</strong> add-on: $15 a month (8 posts drafted and scheduled
          for approval, directory upkeep, and a monthly report; cancel with 30 days&apos; notice).
          Payment by PayNow (EcoCash, OneMoney, InnBucks, ZimSwitch, cards) in Zimbabwe, PayPal,
          or USDT on BNB Smart Chain anywhere, always through WavePay.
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
