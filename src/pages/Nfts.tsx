import { useEffect, useState } from "react";
import { ArrowUpRight, Palette } from "lucide-react";
import { nftSeriesList } from "../data";

export function Nfts() {
  useEffect(() => {
    document.title = "NFTs | T3rnel Genesis Series";
  }, []);

  const [featuredIndex, setFeaturedIndex] = useState(0);
  const featured = nftSeriesList[featuredIndex] ?? nftSeriesList[0];

  return (
    <section className="nft-section page-section" id="nfts" aria-labelledby="nft-title">
      <div className="section-inner">
        <div className="section-heading">
          <p className="section-label">Agentic Art Collection · Base Network</p>
          <h1 id="nft-title" className="spec-title">Genesis Series NFTs</h1>
          <p className="technology-lead">
            Autonomous agent-generated artwork from the T3rnel Agent OS genesis collection. Each series represents a distinct core component of our autonomous agent architecture.
          </p>
        </div>

        {featured && (
          <div className="nft-spotlight" aria-label="Featured series artwork">
            <div className="nft-spotlight-media">
              <img src={featured.image} alt={featured.name} referrerPolicy="no-referrer" />
            </div>
            <div className="nft-spotlight-body">
              <p className="nft-series-key">
                {featured.seriesKey} · Selected Edition
              </p>
              <h2>{featured.name}</h2>
              <p className="nft-spotlight-tagline">{featured.tagline}</p>
              <p className="nft-description">{featured.description}</p>
              <div className="nft-spotlight-actions">
                <a className="button primary" href={featured.openseaUrl} target="_blank" rel="noreferrer">
                  <Palette size={16} strokeWidth={2} />
                  <span>View on OpenSea</span>
                  <ArrowUpRight size={16} strokeWidth={2.2} />
                </a>
              </div>
            </div>
          </div>
        )}

        <div className="nft-grid">
          {nftSeriesList.map((nft, index) => (
            <article
              className={`nft-card ${index === featuredIndex ? "active" : ""}`}
              key={nft.name}
            >
              <button
                type="button"
                className="nft-media-trigger"
                onClick={() => setFeaturedIndex(index)}
                aria-label={`Inspect ${nft.name} in spotlight`}
              >
                <div className="nft-media">
                  <img src={nft.image} alt={nft.name} loading="lazy" referrerPolicy="no-referrer" />
                </div>
              </button>
              <div className="nft-content">
                <span className="nft-series-key">{nft.seriesKey}</span>
                <h3>{nft.name}</h3>
                <p className="nft-description">{nft.description}</p>
                <a className="button store-button nft-button" href={nft.openseaUrl} target="_blank" rel="noreferrer">
                  <Palette size={15} strokeWidth={2} />
                  <span>View on OpenSea</span>
                  <ArrowUpRight size={15} strokeWidth={2.1} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
