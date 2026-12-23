import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, LayoutList, Network } from "lucide-react";
import {
  constellationNodes,
  nodeById,
  type ConstellationNode,
  type NodeKind,
} from "../constellationData";
import { Constellation } from "./Constellation";
import { RobotSentinel, type RobotTarget } from "./RobotSentinel";

type FilterKind = "all" | "product" | "community" | "commerce";

const filterOptions: Array<{ id: FilterKind; label: string }> = [
  { id: "all", label: "All Systems" },
  { id: "product", label: "Software & Agents" },
  { id: "community", label: "Community" },
  { id: "commerce", label: "Store & NFTs" },
];

const kindLabels: Record<Exclude<NodeKind, "keyword">, string> = {
  product: "Product",
  community: "Network",
  shop: "Catalog",
  nft: "Digital Art",
};

const sentinelQuips: Record<string, string> = {
  "t3rnel-browser": "Your logged-in browser, zero cookie leaks, full-page screenshots.",
  "mcp-bridge": "Connects your coding agent directly to tabs you already opened.",
  "agent-os": "Agents operate filesystems, windows, and APIs natively with approval gates.",
  marketplace: "Every plugin, skill, and connector verified with SHA-512 before install.",
  wavepay: "EcoCash, Telecash, OneMoney, PayPal, BTC, ETH, SOL, BNB, LTC, DOGE, TRX, USDT & USDC.",
  batika: "Service bids, local directory, deliveries, WhatsApp Cloud API, and MCP.",
  "power-testing": "Runs your use cases, then shows the evidence and the fix for each finding.",
  "market-pulse": "Graded A–F on observed proof — because hearsay never shipped a payload.",
  sitesmith: "Your website rebuilt privately first; pay only when you want it live.",
  whatsapp: "14 active rooms where Zimbabwe's developers and founders exchange signal.",
  gumroad: "Packs, datasets, and research shipped ready for teams and agents.",
  nfts: "Six Genesis agent-architecture artifacts minted on Base.",
};

function matchesFilter(node: ConstellationNode, filter: FilterKind): boolean {
  if (node.kind === "keyword") return false;
  if (filter === "all") return true;
  if (filter === "product") return node.kind === "product";
  if (filter === "community") return node.kind === "community";
  return node.kind === "shop" || node.kind === "nft";
}

export function SystemsWorkbench() {
  const primaryNodes = useMemo(
    () => constellationNodes.filter((n) => n.kind !== "keyword"),
    [],
  );
  const [viewMode, setViewMode] = useState<"spatial" | "index">("spatial");
  const [filter, setFilter] = useState<FilterKind>("all");
  const [selectedId, setSelectedId] = useState<string>(primaryNodes[0]?.id ?? "t3rnel-browser");
  const [robotTarget, setRobotTarget] = useState<RobotTarget>(null);

  const visibleNodes = useMemo(
    () => primaryNodes.filter((node) => matchesFilter(node, filter)),
    [primaryNodes, filter],
  );

  const activeNode = useMemo(() => {
    const found = primaryNodes.find((n) => n.id === selectedId);
    return found ?? visibleNodes[0] ?? primaryNodes[0];
  }, [primaryNodes, visibleNodes, selectedId]);

  const connectedNodes = useMemo(() => {
    if (!activeNode) return { primary: [] as ConstellationNode[], keywords: [] as ConstellationNode[] };
    const resolved = activeNode.connections
      .map((id) => nodeById.get(id))
      .filter((n): n is ConstellationNode => Boolean(n));
    return {
      primary: resolved.filter((n) => n.kind !== "keyword"),
      keywords: resolved.filter((n) => n.kind === "keyword"),
    };
  }, [activeNode]);

  const activeQuip =
    (activeNode && sentinelQuips[activeNode.id]) ??
    "Hover or select any node — the Sentinel tracks and illuminates every connection.";

  return (
    <section className="workbench-section" id="workbench" aria-labelledby="workbench-title">
      <div className="section-inner">
        <div className="workbench-header">
          <div className="workbench-title-wrap">
            <p className="section-label">T3rnel Sentinel &amp; Constellation</p>
            <h2 id="workbench-title" className="single-line-heading">
              One ecosystem map. Every connection live.
            </h2>
          </div>
          <div className="workbench-controls">
            <div className="segmented-tabs" role="tablist" aria-label="View mode">
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "spatial"}
                className={viewMode === "spatial" ? "active" : undefined}
                onClick={() => setViewMode("spatial")}
              >
                <Network size={15} strokeWidth={2} aria-hidden="true" />
                <span>Constellation Map</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "index"}
                className={viewMode === "index" ? "active" : undefined}
                onClick={() => setViewMode("index")}
              >
                <LayoutList size={15} strokeWidth={2} aria-hidden="true" />
                <span>Filtered Index</span>
              </button>
            </div>
          </div>
        </div>

        {viewMode === "spatial" ? (
          <div className="spatial-workbench-grid">
            <div className="topology-stage" aria-label="Interactive product constellation with Sentinel">
              <div className="topology-hint">
                <span>Hover any system — Sentinel locks on and traces live connections</span>
                <span className="topology-hint-badge">
                  {activeNode?.label ?? "T3rnel Browser"}
                </span>
              </div>

              <Constellation
                selectedNodeId={activeNode?.id}
                onSelectNode={(id) => setSelectedId(id)}
                onHoverChange={(target) => setRobotTarget(target)}
                robotAnchorPercent={{ x: 88, y: 84 }}
              />

              {/* Single Robot Sentinel docked inside the Constellation bottom-right, inspired by Concept 26 */}
              <div className="constellation-sentinel-dock" aria-hidden="true">
                <RobotSentinel target={robotTarget} />
              </div>
            </div>

            {activeNode && activeNode.popup && (
              <aside
                className="spatial-inspector"
                style={{ "--dossier-accent": activeNode.color ?? "var(--green)" } as React.CSSProperties}
                aria-label="Selected system inspector"
              >
                <div className="inspector-quip-bar">
                  <span className="inspector-quip-label">Sentinel Note</span>
                  <p>{activeQuip}</p>
                </div>

                <div className="inspector-body">
                  <div className="dossier-meta">
                    <span>
                      {activeNode.kind !== "keyword" ? kindLabels[activeNode.kind] : "System"}
                    </span>
                    <span aria-hidden="true">/</span>
                    <span>
                      {connectedNodes.primary.length} linked{" "}
                      {connectedNodes.primary.length === 1 ? "system" : "systems"}
                    </span>
                  </div>

                  <h3>{activeNode.popup.title}</h3>
                  <p className="dossier-tagline">{activeNode.popup.tagline}</p>
                  <p className="dossier-desc">{activeNode.popup.description}</p>

                  {connectedNodes.primary.length > 0 && (
                    <div className="dossier-block">
                      <p className="dossier-sublabel">Jump to Connected</p>
                      <div className="dossier-connections">
                        {connectedNodes.primary.map((peer) => (
                          <button
                            key={peer.id}
                            type="button"
                            className="dossier-peer-btn"
                            onClick={() => setSelectedId(peer.id)}
                          >
                            {peer.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="dossier-actions">
                    {activeNode.popup.link &&
                      (activeNode.popup.link.url.startsWith("/") ? (
                        <Link className="button primary" to={activeNode.popup.link.url}>
                          <span>{activeNode.popup.link.label}</span>
                          <ArrowUpRight size={16} strokeWidth={2.2} />
                        </Link>
                      ) : (
                        <a
                          className="button primary"
                          href={activeNode.popup.link.url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <span>{activeNode.popup.link.label}</span>
                          <ArrowUpRight size={16} strokeWidth={2.2} />
                        </a>
                      ))}
                    {activeNode.popup.links?.map((ext) => (
                      <a
                        key={ext.url}
                        className="button secondary"
                        href={ext.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <span>{ext.label}</span>
                        <ArrowUpRight size={15} strokeWidth={2} />
                      </a>
                    ))}
                  </div>
                </div>
              </aside>
            )}
          </div>
        ) : (
          <div className="workbench-shell">
            <div className="workbench-filters" role="group" aria-label="Filter systems">
              {filterOptions.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className={filter === option.id ? "active" : undefined}
                  aria-pressed={filter === option.id}
                  onClick={() => {
                    setFilter(option.id);
                    const first = primaryNodes.find((n) => matchesFilter(n, option.id));
                    if (first) setSelectedId(first.id);
                  }}
                >
                  {option.label}
                </button>
              ))}
            </div>

            <div className="workbench-grid">
              <div className="workbench-rail" role="listbox" aria-label="Systems directory">
                {visibleNodes.map((node, index) => {
                  const isActive = activeNode?.id === node.id;
                  const kindText = node.kind !== "keyword" ? kindLabels[node.kind] : "";
                  return (
                    <button
                      key={node.id}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      className={`workbench-item ${isActive ? "active" : ""}`}
                      onClick={() => setSelectedId(node.id)}
                      onMouseEnter={() => setSelectedId(node.id)}
                    >
                      <span className="workbench-index">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="workbench-item-body">
                        <span className="workbench-item-title">{node.label}</span>
                        <span className="workbench-item-kind">{kindText}</span>
                      </span>
                      <span
                        className="workbench-item-marker"
                        style={{ background: node.color ?? "var(--green)" }}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>

              {activeNode && activeNode.popup && (
                <article
                  className="workbench-dossier"
                  style={{ "--dossier-accent": activeNode.color ?? "var(--green)" } as React.CSSProperties}
                >
                  <div className="dossier-meta">
                    <span>
                      {activeNode.kind !== "keyword" ? kindLabels[activeNode.kind] : "System"}
                    </span>
                    <span aria-hidden="true">/</span>
                    <span>
                      {connectedNodes.primary.length} linked{" "}
                      {connectedNodes.primary.length === 1 ? "system" : "systems"}
                    </span>
                  </div>

                  <h3>{activeNode.popup.title}</h3>
                  <p className="dossier-tagline">{activeNode.popup.tagline}</p>
                  <p className="dossier-desc">{activeNode.popup.description}</p>

                  {connectedNodes.keywords.length > 0 && (
                    <div className="dossier-block">
                      <p className="dossier-sublabel">Capabilities &amp; Protocols</p>
                      <p className="dossier-keywords">
                        {connectedNodes.keywords.map((kw, idx) => (
                          <span key={kw.id}>
                            {kw.label}
                            {idx < connectedNodes.keywords.length - 1 ? " · " : ""}
                          </span>
                        ))}
                      </p>
                    </div>
                  )}

                  {connectedNodes.primary.length > 0 && (
                    <div className="dossier-block">
                      <p className="dossier-sublabel">Connected In Ecosystem</p>
                      <div className="dossier-connections">
                        {connectedNodes.primary.map((peer) => (
                          <button
                            key={peer.id}
                            type="button"
                            className="dossier-peer-btn"
                            onClick={() => {
                              setFilter("all");
                              setSelectedId(peer.id);
                            }}
                          >
                            {peer.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="dossier-actions">
                    {activeNode.popup.link &&
                      (activeNode.popup.link.url.startsWith("/") ? (
                        <Link className="button primary" to={activeNode.popup.link.url}>
                          <span>{activeNode.popup.link.label}</span>
                          <ArrowUpRight size={16} strokeWidth={2.2} />
                        </Link>
                      ) : (
                        <a
                          className="button primary"
                          href={activeNode.popup.link.url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <span>{activeNode.popup.link.label}</span>
                          <ArrowUpRight size={16} strokeWidth={2.2} />
                        </a>
                      ))}
                    {activeNode.popup.links?.map((ext) => (
                      <a
                        key={ext.url}
                        className="button secondary"
                        href={ext.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <span>{ext.label}</span>
                        <ArrowUpRight size={15} strokeWidth={2} />
                      </a>
                    ))}
                  </div>
                </article>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
