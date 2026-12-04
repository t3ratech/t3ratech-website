import { useEffect, useMemo, useState } from "react";
import { Search, UsersRound } from "lucide-react";
import { scitechCommunityUrl, scitechGroups } from "../data";

type GroupFilter = "all" | "tech" | "work" | "community";

function classifyGroup(category: string): Exclude<GroupFilter, "all"> {
  const c = category.toLowerCase();
  if (
    c.includes("software") ||
    c.includes("science") ||
    c.includes("women") ||
    c.includes("web3") ||
    c.includes("market intelligence") ||
    c.includes("devices")
  ) {
    return "tech";
  }
  if (
    c.includes("opportunities") ||
    c.includes("work") ||
    c.includes("business") ||
    c.includes("real estate") ||
    c.includes("mobility")
  ) {
    return "work";
  }
  return "community";
}

export function WhatsAppGroups() {
  useEffect(() => {
    document.title = "WhatsApp Groups | SciTech Zimbabwe";
  }, []);

  const [filter, setFilter] = useState<GroupFilter>("all");
  const [query, setQuery] = useState("");

  const visibleGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return scitechGroups.filter((group) => {
      if (filter !== "all" && classifyGroup(group.category) !== filter) return false;
      if (!q) return true;
      return (
        group.name.toLowerCase().includes(q) ||
        group.category.toLowerCase().includes(q) ||
        group.description.toLowerCase().includes(q)
      );
    });
  }, [filter, query]);

  return (
    <section className="community-section page-section" id="community" aria-labelledby="community-title">
      <div className="section-inner">
        <div className="spec-header">
          <div className="spec-header-main">
            <p className="section-label">SciTech Zimbabwe</p>
            <h1 id="community-title" className="spec-title">
              A national WhatsApp community for Zimbabwe&apos;s science and technology people.
            </h1>
            <p className="spec-lead">
              SciTech Zimbabwe is the community layer around our work: an active network where builders,
              technologists, entrepreneurs, job seekers, traders, gamers, property people, event organizers,
              and curious citizens find each other across {scitechGroups.length} real rooms.
            </p>
          </div>
          <div className="spec-header-cta">
            <a className="button primary" href={scitechCommunityUrl} target="_blank" rel="noreferrer">
              <UsersRound size={17} strokeWidth={2} />
              <span>Join SciTech Zimbabwe</span>
            </a>
          </div>
        </div>

        <div className="community-feature">
          <img src="/assets/scitech/scitech-zimbabwe.jpg" alt="SciTech Zimbabwe" loading="lazy" referrerPolicy="no-referrer" />
          <div>
            <p className="section-label">Community operating system</p>
            <h2>Built in the channels Zimbabweans already use.</h2>
            <p>
              The community reflects the same Teratech Solutions philosophy as our products: meet people where real
              activity already happens, organize the signal, and turn scattered energy into useful networks.
            </p>
          </div>
        </div>

        <div className="catalog-toolbar">
          <div className="segmented-tabs" role="group" aria-label="Filter community rooms">
            <button
              type="button"
              className={filter === "all" ? "active" : undefined}
              onClick={() => setFilter("all")}
              aria-pressed={filter === "all"}
            >
              All ({scitechGroups.length})
            </button>
            <button
              type="button"
              className={filter === "tech" ? "active" : undefined}
              onClick={() => setFilter("tech")}
              aria-pressed={filter === "tech"}
            >
              Tech & Dev
            </button>
            <button
              type="button"
              className={filter === "work" ? "active" : undefined}
              onClick={() => setFilter("work")}
              aria-pressed={filter === "work"}
            >
              Jobs & Commerce
            </button>
            <button
              type="button"
              className={filter === "community" ? "active" : undefined}
              onClick={() => setFilter("community")}
              aria-pressed={filter === "community"}
            >
              Events & Culture
            </button>
          </div>

          <label className="catalog-search">
            <Search size={16} strokeWidth={2} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search rooms..."
              aria-label="Search SciTech Zimbabwe groups"
            />
          </label>
        </div>

        {visibleGroups.length > 0 ? (
          <div className="community-grid">
            {visibleGroups.map((group) => (
              <article className="community-card" key={group.name}>
                <img src={group.image} alt="" loading="lazy" referrerPolicy="no-referrer" />
                <div>
                  <span>{group.category}</span>
                  <h3>{group.name}</h3>
                  <p>{group.description}</p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="catalog-empty">
            <p>No rooms matched &ldquo;{query}&rdquo;.</p>
            <button
              type="button"
              className="button secondary"
              onClick={() => {
                setFilter("all");
                setQuery("");
              }}
            >
              Show all {scitechGroups.length} rooms
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
