import { useEffect } from "react";
import { ProductSpecLayout } from "../components/ProductSpecLayout";

const LAST_UPDATED = "29 November 2026";
const CONTACT = "mailto:support@t3ratech.co.zw";

export function Terms() {
  useEffect(() => {
    document.title = "Terms of Service | Teratech Solutions";
  }, []);

  return (
    <ProductSpecLayout
      eyebrow="Legal"
      titleId="terms-title"
      title="Terms of Service"
      tagline={`Last updated ${LAST_UPDATED}`}
      lead='These terms govern your use of this website and the T3rnel family of products operated by Teratech Solutions (Private) Limited, a company registered in Zimbabwe (together with its products — Batika, WavePay, Market Pulse, T3rnel Power Testing, T3rnel Agent OS and related services — the "Services"). By using the Services you agree to these terms. If you do not agree, do not use the Services.'
      asideTitle="Document Info"
      asideBadge="Legal"
      asideContent={
        <div className="spec-rail-stats">
          <div className="spec-stat-row">
            <span>Effective</span>
            <strong>{LAST_UPDATED}</strong>
          </div>
          <div className="spec-stat-row">
            <span>Jurisdiction</span>
            <strong>Zimbabwe</strong>
          </div>
          <div className="spec-stat-row">
            <span>Contact</span>
            <strong>
              <a className="text-link" href={CONTACT}>support@t3ratech.co.zw</a>
            </strong>
          </div>
        </div>
      }
    >
      <div className="spec-section">
        <h3>Accounts</h3>
        <p className="chrome-description">
          You must provide accurate registration information and keep your credentials secure. You are
          responsible for activity under your account. You may sign in with supported third-party providers
          (such as Google, Facebook or X); your use of those providers is also governed by their own terms.
        </p>
      </div>

      <div className="spec-section">
        <h3>Marketplace rules (Batika)</h3>
        <p className="chrome-description">
          Batika connects people who request services with providers who offer them. The contract for any
          service is between the requester and the provider; Teratech Solutions provides the platform and payment
          rails but is not a party to the service agreement unless we expressly say otherwise. Providers must
          hold any licences their work requires, and all users must comply with applicable Zimbabwean law.
        </p>
      </div>

      <div className="spec-section">
        <h3>Payments</h3>
        <p className="chrome-description">
          Payments are processed through WavePay and supported mobile-money and card rails. Fees, limits and
          settlement times are shown at the point of transaction. Refunds follow the refund policy shown in
          the relevant product and Zimbabwean consumer protection law.
        </p>
      </div>

      <div className="spec-section">
        <h3>Acceptable use</h3>
        <p className="chrome-description">
          You may not use the Services to break the law, infringe others&apos; rights, upload malicious code,
          scrape the Services at scale, or attempt to access accounts or data that are not yours. We may
          suspend accounts that breach these terms.
        </p>
      </div>

      <div className="spec-section">
        <h3>Intellectual property</h3>
        <p className="chrome-description">
          The Services, including the T3rnel name, logos and software, are owned by Teratech Solutions
          (Private) Limited or its licensors. You keep ownership of content you submit; you grant us the
          licence needed to host, display and process it to operate the Services.
        </p>
      </div>

      <div className="spec-section">
        <h3>Disclaimers and liability</h3>
        <p className="chrome-description">
          The Services are provided &quot;as is&quot;. To the extent permitted by Zimbabwean law, Teratech Solutions is not
          liable for indirect or consequential losses, and our aggregate liability is limited to the amount
          you paid us for the relevant Service in the twelve months before the claim arose.
        </p>
      </div>

      <div className="spec-section">
        <h3>Changes and contact</h3>
        <p className="chrome-description">
          We may update these terms; continued use after changes take effect constitutes acceptance. Questions
          can be sent to <a className="text-link" href={CONTACT}>support@t3ratech.co.zw</a>.
        </p>
      </div>
    </ProductSpecLayout>
  );
}
