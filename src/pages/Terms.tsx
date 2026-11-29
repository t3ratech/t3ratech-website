import { useEffect } from "react";

const LAST_UPDATED = "29 November 2026";
const CONTACT = "mailto:support@t3ratech.co.zw";

export function Terms() {
  useEffect(() => {
    document.title = "Terms of Service | T3raTech";
  }, []);

  return (
    <section className="page-section" aria-labelledby="terms-title">
      <div className="section-inner">
        <div className="section-heading">
          <p className="section-label">Legal</p>
          <h2 id="terms-title">Terms of Service</h2>
          <p className="technology-lead">Last updated {LAST_UPDATED}</p>
        </div>

        <div className="chrome-card">
          <p className="chrome-description">
            These terms govern your use of this website and the T3rnel family of products operated by
            T3raTech Solutions (Private) Limited, a company registered in Zimbabwe (together with its
            products — Konekted, WavePay, Market Pulse, T3rnel Intelligence and related services — the
            &quot;Services&quot;). By using the Services you agree to these terms. If you do not agree, do not
            use the Services.
          </p>

          <h3>Accounts</h3>
          <p className="chrome-description">
            You must provide accurate registration information and keep your credentials secure. You are
            responsible for activity under your account. You may sign in with supported third-party providers
            (such as Google, Facebook or X); your use of those providers is also governed by their own terms.
          </p>

          <h3>Marketplace rules (Konekted)</h3>
          <p className="chrome-description">
            Konekted connects people who request services with providers who offer them. The contract for any
            service is between the requester and the provider; T3raTech provides the platform and payment
            rails but is not a party to the service agreement unless we expressly say otherwise. Providers must
            hold any licences their work requires, and all users must comply with applicable Zimbabwean law.
          </p>

          <h3>Payments</h3>
          <p className="chrome-description">
            Payments are processed through WavePay and supported mobile-money and card rails. Fees, limits and
            settlement times are shown at the point of transaction. Refunds follow the refund policy shown in
            the relevant product and Zimbabwean consumer protection law.
          </p>

          <h3>Acceptable use</h3>
          <p className="chrome-description">
            You may not use the Services to break the law, infringe others&apos; rights, upload malicious code,
            scrape the Services at scale, or attempt to access accounts or data that are not yours. We may
            suspend accounts that breach these terms.
          </p>

          <h3>Intellectual property</h3>
          <p className="chrome-description">
            The Services, including the T3rnel name, logos and software, are owned by T3raTech Solutions
            (Private) Limited or its licensors. You keep ownership of content you submit; you grant us the
            licence needed to host, display and process it to operate the Services.
          </p>

          <h3>Disclaimers and liability</h3>
          <p className="chrome-description">
            The Services are provided &quot;as is&quot;. To the extent permitted by Zimbabwean law, T3raTech is not
            liable for indirect or consequential losses, and our aggregate liability is limited to the amount
            you paid us for the relevant Service in the twelve months before the claim arose.
          </p>

          <h3>Changes and contact</h3>
          <p className="chrome-description">
            We may update these terms; continued use after changes take effect constitutes acceptance. Questions
            can be sent to <a className="text-link" href={CONTACT}>support@t3ratech.co.zw</a>.
          </p>
        </div>
      </div>
    </section>
  );
}
