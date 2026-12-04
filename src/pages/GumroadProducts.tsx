import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Globe2, Search } from "lucide-react";
import { gumroadProducts } from "../data";

type PriceFilter = "all" | "free" | "paid";

export function GumroadProducts() {
  useEffect(() => {
    document.title = "Gumroad Products | Teratech Solutions";
  }, []);

  const [priceFilter, setPriceFilter] = useState<PriceFilter>("all");
  const [query, setQuery] = useState("");

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return gumroadProducts.filter((product) => {
      if (priceFilter === "free" && product.price_usd > 0) return false;
      if (priceFilter === "paid" && product.price_usd === 0) return false;
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.summary.toLowerCase().includes(q)
      );
    });
  }, [priceFilter, query]);

  return (
    <section className="store-section page-section" aria-labelledby="gumroad-title">
      <div className="section-inner">
        <div className="spec-header">
          <div className="spec-header-main">
            <p className="section-label">Digital products</p>
            <h1 id="gumroad-title" className="spec-title">Gumroad Shop</h1>
            <p className="spec-lead">
              Agent team bundles, reports, datasets and courses built by the T3rnel revenue pipeline. Every listing has a clear price and a deliverable attached.
            </p>
          </div>
          <div className="spec-header-cta">
            <a
              className="button primary"
              href="https://t3rnel.gumroad.com/"
              target="_blank"
              rel="noreferrer"
            >
              <Globe2 size={17} strokeWidth={2} />
              <span>Visit the full shop</span>
              <ArrowUpRight size={16} strokeWidth={2.2} />
            </a>
          </div>
        </div>

        <div className="catalog-toolbar">
          <div className="segmented-tabs" role="group" aria-label="Filter by price">
            <button
              type="button"
              className={priceFilter === "all" ? "active" : undefined}
              onClick={() => setPriceFilter("all")}
              aria-pressed={priceFilter === "all"}
            >
              All ({gumroadProducts.length})
            </button>
            <button
              type="button"
              className={priceFilter === "free" ? "active" : undefined}
              onClick={() => setPriceFilter("free")}
              aria-pressed={priceFilter === "free"}
            >
              Free / PWYW
            </button>
            <button
              type="button"
              className={priceFilter === "paid" ? "active" : undefined}
              onClick={() => setPriceFilter("paid")}
              aria-pressed={priceFilter === "paid"}
            >
              Paid
            </button>
          </div>

          <label className="catalog-search">
            <Search size={16} strokeWidth={2} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter reports, datasets, bundles..."
              aria-label="Search Gumroad products"
            />
          </label>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="store-grid">
            {filteredProducts.map((product, idx) => (
              <article className="store-card" key={product.url}>
                <div className="store-card-top">
                  <span className="store-index">{String(idx + 1).padStart(2, "0")}</span>
                  <span className="store-price">
                    {product.price_usd === 0 ? "$0+" : `$${product.price_usd.toFixed(2)}`}
                  </span>
                </div>
                <h3>{product.name}</h3>
                <p className="store-summary">{product.summary}</p>
                <a
                  className="button store-button"
                  href={product.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>Buy on Gumroad</span>
                  <ArrowUpRight size={15} strokeWidth={2.1} />
                </a>
              </article>
            ))}
          </div>
        ) : (
          <div className="catalog-empty">
            <p>No listings matched &ldquo;{query}&rdquo;.</p>
            <button
              type="button"
              className="button secondary"
              onClick={() => {
                setPriceFilter("all");
                setQuery("");
              }}
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
