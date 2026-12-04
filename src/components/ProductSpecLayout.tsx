import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

export type SpecMetaLink = {
  label: string;
  url: string;
};

export function ProductSpecLayout({
  eyebrow,
  titleId,
  title,
  tagline,
  lead,
  secondaryLead,
  primaryAction,
  asideTitle = "Quick Reference",
  asideBadge,
  asideContent,
  asideLinks,
  children,
}: {
  eyebrow: string;
  titleId: string;
  title: string;
  tagline: string;
  lead: string;
  secondaryLead?: ReactNode;
  primaryAction?: SpecMetaLink;
  asideTitle?: string;
  asideBadge?: string;
  asideContent?: ReactNode;
  asideLinks?: SpecMetaLink[];
  children: ReactNode;
}) {
  return (
    <section className="spec-page page-section" aria-labelledby={titleId}>
      <div className="section-inner">
        <header className="spec-header">
          <div className="spec-header-main">
            <p className="section-label">{eyebrow}</p>
            <h1 id={titleId} className="spec-title">
              {title}
            </h1>
            <p className="spec-tagline">{tagline}</p>
            <p className="spec-lead">{lead}</p>
            {secondaryLead ? <p className="spec-lead">{secondaryLead}</p> : null}
          </div>
          {primaryAction ? (
            <div className="spec-header-cta">
              <a
                className="button primary"
                href={primaryAction.url}
                target="_blank"
                rel="noreferrer"
              >
                <span>{primaryAction.label}</span>
                <ArrowUpRight size={16} strokeWidth={2.2} />
              </a>
            </div>
          ) : null}
        </header>

        <div className="spec-body-grid">
          <aside className="spec-rail" aria-label={asideTitle}>
            <div className="spec-rail-panel">
              <div className="spec-rail-head">
                <span className="spec-rail-title">{asideTitle}</span>
                {asideBadge ? <span className="spec-rail-badge">{asideBadge}</span> : null}
              </div>
              {asideContent}
              {asideLinks && asideLinks.length > 0 ? (
                <div className="spec-rail-links">
                  <p className="spec-rail-sublabel">Endpoints & Listings</p>
                  <ul>
                    {asideLinks.map((item) => (
                      <li key={item.url}>
                        <a href={item.url} target="_blank" rel="noreferrer">
                          <span>{item.label}</span>
                          <ArrowUpRight size={14} strokeWidth={2} />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </aside>

          <div className="spec-main">{children}</div>
        </div>
      </div>
    </section>
  );
}
