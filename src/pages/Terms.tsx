import { useEffect } from "react";
import { ProductSpecLayout } from "../components/ProductSpecLayout";

const LAST_UPDATED = "26 December 2026";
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
      lead='These terms govern your use of this website and the T3rnel family of products operated by Teratech Solutions (Private) Limited, a company registered in Zimbabwe (together with its products — Batika, WavePay, Market Pulse, T3rnel Browser, T3rnel Power Testing, T3rnel Connectors, T3rnel Agent OS and related services — the "Services"). By using the Services you agree to these terms. If you do not agree, do not use the Services.'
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
          settlement times are shown at the point of transaction. For everything except T3rnel software plans, refunds follow the refund policy shown in
          the relevant product and Zimbabwean consumer protection law.
        </p>
      </div>

      <div className="spec-section">
        <h3>T3rnel software plans</h3>
        <ul className="chrome-feature-list">
          <li>One paid plan covers T3rnel Browser, T3rnel Power Testing and T3rnel Connectors. You see the price, the tax and the ways to pay before you are charged. The free plan is the way to try the software first.</li>
          <li>A plan paid with PayPal renews by itself until you stop it. With any other way to pay we send a reminder and a payment link, and take nothing without you.</li>
          <li>Payments for plans, seats, upgrades and restored data are not refunded. An upgrade counts the unused part of the old plan towards the new one. A cancellation or a smaller plan takes effect at the next renewal.</li>
          <li>If you are a consumer in the European Union, the European Economic Area or the United Kingdom, you are asked before you buy to agree that the service starts at once and that you then lose the 14-day right to withdraw. Without that agreement you cannot buy.</li>
          <li>None of this removes a right the law gives you that cannot be given up, including your rights when the software does not work as described.</li>
          <li>When a paid plan ends, your Power Testing projects stay for three months under the limits of the free plan. They are then archived, and bringing them back costs US$100. Archived data is deleted ten years after the plan ended.</li>
        </ul>
      </div>

      <div className="spec-section">
        <h3>Using T3rnel Power Testing</h3>
        <ul className="chrome-feature-list">
          <li>Test only systems you own or have written permission to test. The program asks you to prove or confirm this before it runs active tests, and we may ask you to show the permission.</li>
          <li>Tests can slow, change or break the system they run against. Use a test copy where you can, and keep your own backups. You are responsible for what your tests do.</li>
          <li>Do not use it to attack, overload or spy on anyone, or to break the law where you are or where the tested system is.</li>
          <li>The testing program runs on your own computer and uses the AI model you choose. The provider of that model has its own terms and prices.</li>
          <li>Its results help you find problems. They do not prove that a system is free of faults, secure, or in line with a law or standard.</li>
          <li>The testing program is open source under the Apache License 2.0, which governs its code. These terms govern the hosted services and paid plans.</li>
        </ul>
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
