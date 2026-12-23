import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  constellationNodes,
  nodeById,
  primaryNodeIds,
  type ConstellationNode,
} from "../constellationData";
import type { RobotTarget } from "./RobotSentinel";

/**
 * Spatial coordinates designed so every primary node — including T3rnel Browser,
 * WhatsApp Groups, T3rnel Marketplace, Market Pulse, and NFTs — has generous
 * clearance at 1080px+ while keeping the bottom-right Sentinel dock unobstructed.
 */
const PRIMARY_DISPLAY_POSITIONS: Record<string, { x: number; y: number }> = {
  "t3rnel-browser": { x: 20, y: 13 },
  "mcp-bridge": { x: 50, y: 24 },
  batika: { x: 78, y: 13 },
  "power-testing": { x: 34, y: 56 },
  sitesmith: { x: 18, y: 40 },
  "agent-os": { x: 50, y: 45 },
  wavepay: { x: 82, y: 37 },
  whatsapp: { x: 18, y: 64 },
  "market-pulse": { x: 81, y: 54 },
  marketplace: { x: 54, y: 66 },
  gumroad: { x: 25, y: 86 },
  nfts: { x: 56, y: 85 },
};

function getPrimaryCoords(node: ConstellationNode): { x: number; y: number } {
  if (node.kind !== "keyword" && PRIMARY_DISPLAY_POSITIONS[node.id]) {
    return PRIMARY_DISPLAY_POSITIONS[node.id];
  }
  return { x: node.x, y: node.y };
}

function estimateNodeHalfBoxPct(
  node: ConstellationNode,
  boxWidth: number,
  boxHeight: number,
): { hw: number; hh: number } {
  const safeW = Math.max(420, boxWidth);
  const safeH = Math.max(420, boxHeight);
  const isKeyword = node.kind === "keyword";
  const charPx = isKeyword ? 8.1 : 8.6;
  const chromePx = isKeyword ? 34 : 46;
  const pxW = Math.min(safeW * 0.44, node.label.length * charPx + chromePx);
  const pxH = isKeyword ? 30 : 38;
  return {
    hw: ((pxW / safeW) * 100) / 2,
    hh: ((pxH / safeH) * 100) / 2,
  };
}

/**
 * Dynamically places connected keyword pills using true label bounding boxes so
 * pills never collide with primary tiles, sibling pills, edges, or the Sentinel.
 */
function placeCollisionFreeKeywords(
  activeNode: ConstellationNode | null,
  primaryNodes: ConstellationNode[],
  keywords: ConstellationNode[],
  stageSize: { width: number; height: number },
): Map<string, { x: number; y: number }> {
  const result = new Map<string, { x: number; y: number }>();
  if (!activeNode || keywords.length === 0) return result;

  const origin = getPrimaryCoords(activeNode);
  const primaryBoxes = primaryNodes.map((n) => ({
    ...getPrimaryCoords(n),
    ...estimateNodeHalfBoxPct(n, stageSize.width, stageSize.height),
  }));
  const placed: Array<{ x: number; y: number; hw: number; hh: number }> = [];

  const isInsideSafeCanvas = (x: number, y: number, hw: number, hh: number) => {
    if (x - hw < 2 || x + hw > 98 || y - hh < 2 || y + hh > 97.5) return false;
    // Keep clear of the docked Sentinel in bottom-right corner
    if (x + hw > 73 && y + hh > 65) return false;
    return true;
  };

  const hasClearance = (
    x: number,
    y: number,
    hw: number,
    hh: number,
    padX: number,
    padY: number,
  ) => {
    for (const p of primaryBoxes) {
      if (Math.abs(x - p.x) < hw + p.hw + padX && Math.abs(y - p.y) < hh + p.hh + padY) {
        return false;
      }
    }
    for (const k of placed) {
      if (Math.abs(x - k.x) < hw + k.hw + padX && Math.abs(y - k.y) < hh + k.hh + padY) {
        return false;
      }
    }
    return true;
  };

  // Angle pointing from active node toward open interior (50, 50)
  const inwardAngle = Math.atan2(50 - origin.y, 50 - origin.x);

  const rings = [
    { rx: 16, ry: 13, steps: 24 },
    { rx: 22, ry: 18, steps: 28 },
    { rx: 29, ry: 23, steps: 32 },
    { rx: 36, ry: 29, steps: 36 },
    { rx: 44, ry: 35, steps: 40 },
  ];

  for (const kw of keywords) {
    const { hw, hh } = estimateNodeHalfBoxPct(kw, stageSize.width, stageSize.height);
    let chosen: { x: number; y: number } | null = null;

    // Pass 1: Search concentric rings with generous breathing room
    for (const ring of rings) {
      for (let step = 0; step < ring.steps; step++) {
        const offset = (step % 2 === 0 ? 1 : -1) * Math.ceil(step / 2);
        const angle = inwardAngle + (offset / ring.steps) * Math.PI * 2;
        const cx = origin.x + Math.cos(angle) * ring.rx;
        const cy = origin.y + Math.sin(angle) * ring.ry;
        if (!isInsideSafeCanvas(cx, cy, hw, hh)) continue;
        if (hasClearance(cx, cy, hw, hh, 2.2, 2.0)) {
          chosen = { x: cx, y: cy };
          break;
        }
      }
      if (chosen) break;
    }

    // Pass 2: Full-canvas grid scan ranked by closeness to active node
    if (!chosen) {
      const candidates: Array<{ x: number; y: number; dist: number }> = [];
      for (let cy = 6; cy <= 94; cy += 3.5) {
        for (let cx = 6; cx <= 94; cx += 4) {
          if (!isInsideSafeCanvas(cx, cy, hw, hh)) continue;
          if (!hasClearance(cx, cy, hw, hh, 1.4, 1.4)) continue;
          candidates.push({ x: cx, y: cy, dist: Math.hypot(cx - origin.x, cy - origin.y) });
        }
      }
      candidates.sort((a, b) => a.dist - b.dist);
      if (candidates[0]) {
        chosen = { x: candidates[0].x, y: candidates[0].y };
      }
    }

    const pos = chosen ?? {
      x: Math.min(97 - hw, Math.max(3 + hw, 50)),
      y: Math.min(96 - hh, Math.max(4 + hh, 32)),
    };
    placed.push({ ...pos, hw, hh });
    result.set(kw.id, pos);
  }

  return result;
}

export function Constellation({
  onHoverChange,
  onSelectNode,
  selectedNodeId,
  robotAnchorPercent = { x: 88, y: 84 },
}: {
  onHoverChange: (target: RobotTarget) => void;
  onSelectNode?: (nodeId: string) => void;
  selectedNodeId?: string | null;
  robotAnchorPercent?: { x: number; y: number };
}) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const [stageSize, setStageSize] = useState({ width: 620, height: 540 });
  const containerRef = useRef<HTMLDivElement>(null);
  const edgesRef = useRef<SVGSVGElement>(null);

  const activeId = hoveredId ?? pinnedId ?? selectedNodeId ?? null;
  const activeNode = activeId ? nodeById.get(activeId) ?? null : null;

  const primaryNodes = useMemo(
    () => constellationNodes.filter((n) => n.kind !== "keyword"),
    [],
  );

  const connectedKeywords = useMemo(() => {
    if (!activeNode) return [];
    return activeNode.connections
      .map((id) => nodeById.get(id))
      .filter((n): n is ConstellationNode => Boolean(n && n.kind === "keyword"))
      .slice(0, 5);
  }, [activeNode]);

  const keywordPositions = useMemo(
    () => placeCollisionFreeKeywords(activeNode, primaryNodes, connectedKeywords, stageSize),
    [activeNode, primaryNodes, connectedKeywords, stageSize],
  );

  const visibleNodes = useMemo(
    () => [...primaryNodes, ...connectedKeywords],
    [primaryNodes, connectedKeywords],
  );

  const getDisplayCoords = useCallback(
    (node: ConstellationNode): { x: number; y: number } => {
      if (node.kind === "keyword") {
        return keywordPositions.get(node.id) ?? { x: node.x, y: node.y };
      }
      return getPrimaryCoords(node);
    },
    [keywordPositions],
  );

  const [anchors, setAnchors] = useState<Map<string, { x: number; y: number }>>(new Map());
  const measureDots = useCallback(() => {
    const layer = edgesRef.current;
    if (!layer) return;
    const box = layer.getBoundingClientRect();
    if (box.width === 0 || box.height === 0) return;
    setStageSize((prev) =>
      Math.abs(prev.width - box.width) > 4 || Math.abs(prev.height - box.height) > 4
        ? { width: box.width, height: box.height }
        : prev,
    );
    const next = new Map<string, { x: number; y: number }>();
    for (const node of visibleNodes) {
      const dot = document.getElementById(`node-${node.id}`)?.querySelector(".node-dot");
      if (!dot) continue;
      const r = dot.getBoundingClientRect();
      next.set(node.id, {
        x: ((r.left + r.width / 2 - box.left) / box.width) * 100,
        y: ((r.top + r.height / 2 - box.top) / box.height) * 100,
      });
    }
    setAnchors(next);
  }, [visibleNodes]);

  useLayoutEffect(() => {
    measureDots();
    const raf = requestAnimationFrame(measureDots);
    return () => cancelAnimationFrame(raf);
  }, [measureDots, activeId, keywordPositions]);

  useEffect(() => {
    const container = containerRef.current;
    const ro = new ResizeObserver(measureDots);
    if (container) ro.observe(container);
    if (edgesRef.current) ro.observe(edgesRef.current);
    void document.fonts?.ready.then(measureDots);
    window.addEventListener("resize", measureDots);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measureDots);
    };
  }, [measureDots]);

  const connectedIds = useMemo(() => {
    if (!activeNode) return new Set<string>();
    return new Set(activeNode.connections);
  }, [activeNode]);

  const activeEdges = useMemo(() => {
    if (!activeNode) return [];
    const visibleSet = new Set(visibleNodes.map((n) => n.id));
    return activeNode.connections
      .filter((id) => visibleSet.has(id))
      .map((targetId) => {
        const target = nodeById.get(targetId);
        if (!target) return null;
        return { from: activeNode, to: target };
      })
      .filter((e): e is { from: ConstellationNode; to: ConstellationNode } => e !== null);
  }, [activeNode, visibleNodes]);

  const reportTarget = useCallback(
    (node: ConstellationNode | null) => {
      if (!node) {
        onHoverChange(null);
        return;
      }
      const el = document.getElementById(`node-${node.id}`);
      if (el) {
        const rect = el.getBoundingClientRect();
        onHoverChange({
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
          label: node.label,
          color: node.color ?? "#19a866",
        });
      }
    },
    [onHoverChange],
  );

  const handleNodeEnter = useCallback(
    (node: ConstellationNode) => {
      setHoveredId(node.id);
      onSelectNode?.(node.id);
      reportTarget(node);
    },
    [onSelectNode, reportTarget],
  );

  const handleNodeLeave = useCallback(() => {
    setHoveredId(null);
    if (pinnedId) {
      reportTarget(nodeById.get(pinnedId) ?? null);
    } else if (selectedNodeId) {
      reportTarget(nodeById.get(selectedNodeId) ?? null);
    } else {
      onHoverChange(null);
    }
  }, [pinnedId, selectedNodeId, onHoverChange, reportTarget]);

  const handleNodeClick = useCallback(
    (node: ConstellationNode) => {
      if (pinnedId === node.id) {
        setPinnedId(null);
        setHoveredId(null);
        onHoverChange(null);
      } else {
        setPinnedId(node.id);
        onSelectNode?.(node.id);
        reportTarget(node);
      }
    },
    [pinnedId, onSelectNode, reportTarget, onHoverChange],
  );

  useEffect(() => {
    if (!pinnedId) return;
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) {
        setPinnedId(null);
      }
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [pinnedId]);

  const activePoint = activeNode
    ? anchors.get(activeNode.id) ?? getDisplayCoords(activeNode)
    : null;

  return (
    <div className="constellation" ref={containerRef}>
      <svg
        className="constellation-edges"
        ref={edgesRef}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <defs>
          <radialGradient id="node-halo-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={activeNode?.color ?? "#19a866"} stopOpacity="0.45" />
            <stop offset="100%" stopColor={activeNode?.color ?? "#19a866"} stopOpacity="0" />
          </radialGradient>
        </defs>

        <g className="base-edges" stroke="#19a866" strokeOpacity="0.16">
          {primaryNodeIds.map((id, i) =>
            primaryNodeIds.slice(i + 1).map((id2) => {
              const a = nodeById.get(id);
              const b = nodeById.get(id2);
              if (!a || !b) return null;
              if (!a.connections.includes(b.id) && !b.connections.includes(a.id)) {
                return null;
              }
              const pa = anchors.get(id) ?? getDisplayCoords(a);
              const pb = anchors.get(id2) ?? getDisplayCoords(b);
              return (
                <line
                  key={`${id}-${id2}`}
                  x1={pa.x}
                  y1={pa.y}
                  x2={pb.x}
                  y2={pb.y}
                  strokeWidth="1.2"
                  vectorEffect="non-scaling-stroke"
                />
              );
            }),
          )}
        </g>

        {/* Concept-26 style radial glow halo behind focused node */}
        {activePoint && activeNode && (
          <circle
            cx={activePoint.x}
            cy={activePoint.y}
            r="9"
            fill="url(#node-halo-grad)"
            className="constellation-halo"
          />
        )}

        {/* Dashed targeting sight-line from the single Robot Sentinel to the active node */}
        {activePoint && activeNode && (
          <line
            x1={robotAnchorPercent.x}
            y1={robotAnchorPercent.y}
            x2={activePoint.x}
            y2={activePoint.y}
            stroke={activeNode.color ?? "#36c484"}
            strokeWidth="1.6"
            strokeOpacity="0.58"
            strokeDasharray="3 4"
            className="sentinel-sightline"
            vectorEffect="non-scaling-stroke"
          />
        )}

        {activeEdges.map((edge) => {
          const from = anchors.get(edge.from.id) ?? getDisplayCoords(edge.from);
          const to = anchors.get(edge.to.id) ?? getDisplayCoords(edge.to);
          return (
            <line
              key={`${edge.from.id}-${edge.to.id}`}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke={edge.from.color ?? "#19a866"}
              strokeWidth="2.4"
              strokeOpacity="0.95"
              strokeLinecap="round"
              className="tentacle-edge animated-tentacle"
              style={{ "--edge-color": edge.from.color ?? "#19a866" } as React.CSSProperties}
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
      </svg>

      <div className="constellation-nodes">
        {visibleNodes.map((node) => {
          const isPrimary = node.kind !== "keyword";
          const coords = getDisplayCoords(node);
          const isActive = node.id === activeId;
          const isConnected = connectedIds.has(node.id);
          const isDimmed = activeId !== null && !isActive && !isConnected;

          return (
            <div
              key={node.id}
              id={`node-${node.id}`}
              className={`constellation-node ${node.kind} ${isActive ? "hovered" : ""} ${
                isConnected ? "connected" : ""
              } ${isDimmed ? "dimmed" : ""}`}
              style={{
                left: `${coords.x}%`,
                top: `${coords.y}%`,
                "--node-color": node.color ?? "var(--green)",
              } as React.CSSProperties}
              onPointerEnter={(event) =>
                event.pointerType === "mouse" && isPrimary && handleNodeEnter(node)
              }
              onPointerLeave={(event) =>
                event.pointerType === "mouse" &&
                isPrimary &&
                !(event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget)) &&
                handleNodeLeave()
              }
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  event.stopPropagation();
                  setPinnedId(null);
                  setHoveredId(null);
                  onHoverChange(null);
                }
              }}
            >
              {isPrimary ? (
                <button
                  className="node-trigger"
                  id={`trigger-${node.id}`}
                  type="button"
                  aria-pressed={pinnedId === node.id}
                  onClick={() => handleNodeClick(node)}
                  onFocus={() => handleNodeEnter(node)}
                >
                  <span className="node-dot" aria-hidden="true" />
                  <span className="node-label">{node.label}</span>
                </button>
              ) : (
                <>
                  <span className="node-dot" aria-hidden="true" />
                  <span className="node-label">{node.label}</span>
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* Responsive mobile card grid */}
      <div className="constellation-cards">
        {constellationNodes
          .filter((node) => node.hasPopup && node.popup)
          .map((node) => (
            <article
              key={node.id}
              className="constellation-card"
              style={{ "--popup-color": node.color } as React.CSSProperties}
            >
              <h3>{node.popup!.title}</h3>
              <p className="constellation-card-tagline">{node.popup!.tagline}</p>
              <p className="constellation-card-desc">{node.popup!.description}</p>
              {node.popup!.link && (
                <a
                  href={node.popup!.link.url}
                  target={node.popup!.link.url.startsWith("/") ? undefined : "_blank"}
                  rel={node.popup!.link.url.startsWith("/") ? undefined : "noreferrer"}
                  className="popup-link"
                >
                  {node.popup!.link.label} →
                </a>
              )}
            </article>
          ))}
      </div>
    </div>
  );
}
