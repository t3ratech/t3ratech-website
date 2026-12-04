import { useEffect } from "react";
import { Check } from "lucide-react";
import { wavepayProduct } from "../data";
import { ProductSpecLayout } from "../components/ProductSpecLayout";
import { CopyCodeBlock } from "../components/CopyCodeBlock";

const wavepayConfigJson = `{
  "mcpServers": {
    "wavepay": {
      "type": "http",
      "url": "https://wavepay.t3ratech.co.zw/mcp"
    }
  }
}`;

export function WavePay() {
  useEffect(() => {
    document.title = "WavePay — Merchant payments & billing | Teratech Solutions";
  }, []);

  return (
    <ProductSpecLayout
      eyebrow="Payment gateway"
      titleId="wavepay-title"
      title={wavepayProduct.name}
      tagline={wavepayProduct.tagline}
      lead={wavepayProduct.description}
      primaryAction={{ label: "Open wavepay.t3ratech.co.zw", url: wavepayProduct.url }}
      asideTitle="Gateway Specs"
      asideBadge="Live"
      asideContent={
        <div className="spec-rail-stats">
          <div className="spec-stat-row">
            <span>Mobile &amp; Switches</span>
            <strong>EcoCash · OneMoney · Telecash · InnBucks · O&apos;mari · ZimSwitch</strong>
          </div>
          <div className="spec-stat-row">
            <span>Cards &amp; Crypto</span>
            <strong>Visa · Mastercard · PayPal · BTC · ETH · SOL · BNB · LTC · DOGE · TRX · USDT · USDC</strong>
          </div>
          <div className="spec-stat-row">
            <span>Registry</span>
            <strong>io.github.t3ratech/wavepay</strong>
          </div>
          <CopyCodeBlock code={wavepayConfigJson} label="Streamable HTTP MCP" />
        </div>
      }
      asideLinks={wavepayProduct.listings}
    >
      <div className="spec-section">
        <h3>What it settles</h3>
        <ul className="chrome-feature-list">
          <li>
            <Check size={17} strokeWidth={2.2} />
            <strong>Local mobile money &amp; cards</strong> — EcoCash, OneMoney, Telecash, InnBucks,
            O&apos;mari, ZimSwitch, Visa, and Mastercard through PayNow on one integration.
          </li>
          <li>
            <Check size={17} strokeWidth={2.2} />
            <strong>PayPal</strong> — Visa, Mastercard, Amex, and PayPal balances for international buyers.
          </li>
          <li>
            <Check size={17} strokeWidth={2.2} />
            <strong>Cryptocurrency lanes</strong> — multi-chain wallet destinations recorded per merchant
            across BTC, ETH, SOL, BNB, LTC, DOGE, TRX, USDT, and USDC.
          </li>
        </ul>
      </div>

      <div className="spec-section">
        <h3>Recurring billing, reversals &amp; software licensing</h3>
        <ul className="chrome-feature-list">
          <li>
            <Check size={17} strokeWidth={2.2} />
            <strong>Recurring payments &amp; reversals</strong> — schedule recurring subscriptions and issue
            full or partial reversals straight from the API or merchant portal.
          </li>
          <li>
            <Check size={17} strokeWidth={2.2} />
            <strong>Entitlements, promo codes &amp; seats</strong> — issue license keys, assign multi-device
            seats, enforce entitlement checks, and run targeted promo code discounts.
          </li>
          <li>
            <Check size={17} strokeWidth={2.2} />
            <strong>Financial reports &amp; webhooks</strong> — real-time settlement reports, payments ledger,
            signed webhooks, and self-serve <code className="mcp-install-cmd">mk_live_</code> keys.
          </li>
        </ul>
      </div>

      <div className="spec-section">
        <h3>For the agent</h3>
        <ul className="chrome-feature-list">
          <li><Check size={16} strokeWidth={2.2} /> Streamable HTTP MCP at /mcp — register, mint keys, create checkouts, verify seats, and poll settlement as tools</li>
          <li><Check size={16} strokeWidth={2.2} /> Agent-readable <a className="text-link" href="https://wavepay.t3ratech.co.zw/skill.md" target="_blank" rel="noreferrer">skill.md</a> and <code className="mcp-install-cmd">llms.txt</code></li>
          <li><Check size={16} strokeWidth={2.2} /> Published to the official MCP registry as <code className="mcp-install-cmd">io.github.t3ratech/wavepay</code></li>
        </ul>
      </div>
    </ProductSpecLayout>
  );
}
