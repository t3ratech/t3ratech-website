import { useEffect } from "react";

const LAST_UPDATED = "29 November 2026";
const CONTACT = "mailto:support@t3ratech.co.zw";

export function Privacy() {
  useEffect(() => {
    document.title = "Privacy Policy | T3raTech";
  }, []);

  return (
    <section className="page-section" aria-labelledby="privacy-title">
      <div className="section-inner">
        <div className="section-heading">
          <p className="section-label">Legal</p>
          <h2 id="privacy-title">Privacy Policy</h2>
          <p className="technology-lead">Last updated {LAST_UPDATED}</p>
        </div>

        <div className="chrome-card">
          <p className="chrome-description">
            T3raTech Solutions (Private) Limited (&quot;T3raTech&quot;, &quot;we&quot;, &quot;us&quot;) operates this
            website and the T3rnel family of products, including Konekted, WavePay, Market Pulse,
            T3rnel Agent OS and related services (together, the &quot;Services&quot;). This policy explains
            what personal information we collect, why we collect it, and the choices you have.
          </p>

          <h3>Information we collect</h3>
          <ul className="chrome-feature-list">
            <li>Account details you give us directly, such as your name, email address and phone number when you register.</li>
            <li>Sign-in data from the provider you choose. When you sign in with Google, Facebook or X, we receive the identifier, email address (where the provider shares it) and basic profile fields needed to create and secure your account.</li>
            <li>Content you submit, such as service requests, listings, messages, reviews and referral invitations on Konekted and related products.</li>
            <li>Transaction records processed through WavePay, including amounts, currencies and payment references. We never store full card or mobile-money PIN details.</li>
            <li>Usage data such as pages visited, approximate region, device type and referral sources, collected through privacy-respecting analytics.</li>
          </ul>

          <h3>How we use your information</h3>
          <ul className="chrome-feature-list">
            <li>To create, authenticate and protect your account, including recognising you across our products through T3rnel sign-in.</li>
            <li>To provide the Services you request, such as matching service requests with providers, processing payments and delivering notifications.</li>
            <li>To send service messages you asked for, such receipts, bid updates and account security alerts.</li>
            <li>To measure and improve the Services, prevent fraud and abuse, and comply with legal obligations.</li>
          </ul>

          <h3>Social sign-in and sharing</h3>
          <p className="chrome-description">
            If you choose &quot;Sign in with Facebook&quot; or &quot;Sign in with X&quot;, we use Facebook Login or
            X OAuth 2.0 only to authenticate you. We request the minimum scopes needed (for example your
            public profile and, where permitted, your email address). We do not post to your social accounts
            on your behalf unless you explicitly choose a share action or connect an account as described
            below, and share links you generate are plain URLs you send yourself.
          </p>

          <h3>Connected social accounts</h3>
          <p className="chrome-description">
            T3rnel Social lets you connect your Threads, Instagram and Facebook Pages accounts through
            Facebook Login for Business. With your authorization we access your profile, your posts and
            their comments and replies, engagement analytics (insights), and — where the platform permits —
            public content such as keyword search results and trending topics used to suggest and draft
            relevant posts and replies. We use this data only to provide the social features you enable:
            publishing scheduled posts, replying to comments, managing your content calendar, measuring
            engagement, and drafting suggestions. Draft text may be processed by the AI providers that
            power the Services (for example Groq and the model gateways we route through). We never sell
            this data, and we delete it when you disconnect an account or delete your data as described
            below.
          </p>

          <h3>Cookies and analytics</h3>
          <p className="chrome-description">
            We use cookies and similar technologies to keep you signed in, remember preferences and understand
            how the Services are used. You can control cookies through your browser settings; some features may
            not work without them.
          </p>

          <h3>Sharing</h3>
          <p className="chrome-description">
            We do not sell your personal information. We share data only with the processors that run the
            Services (for example Cloudflare for hosting, Neon for database storage, payment providers for
            transactions, and email delivery providers for notifications), and where the law requires it.
          </p>

          <h3>Your rights</h3>
          <p className="chrome-description">
            You may request access to, correction of, or deletion of your personal information, and you may
            object to or restrict certain processing. Contact us at{" "}
            <a className="text-link" href={CONTACT}>support@t3ratech.co.zw</a> and we will respond within a
            reasonable time. You can also delete your account from the account settings of the relevant
            product where that option is available.
          </p>

          <h3>Children</h3>
          <p className="chrome-description">
            The Services are not directed at children under 13, and we do not knowingly collect their personal
            information.
          </p>

          <h3>Changes and contact</h3>
          <p className="chrome-description">
            We may update this policy from time to time; the &quot;Last updated&quot; date above shows the current
            version. Questions or requests can be sent to{" "}
            <a className="text-link" href={CONTACT}>support@t3ratech.co.zw</a>.
          </p>
        </div>
      </div>
    </section>
  );
}
