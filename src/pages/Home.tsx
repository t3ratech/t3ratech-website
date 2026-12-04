import { useEffect, useState, type MouseEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowDownRight } from "lucide-react";
import {
  ecosystemPrinciples,
  socialLinks,
  technologyHighlights,
  values,
} from "../data";
import { LaunchpadBox } from "../components/LaunchpadBox";
import { HeroPrismStage } from "../components/HeroPrismStage";
import { SystemsWorkbench } from "../components/SystemsWorkbench";
import { ProductWindows } from "../components/ProductWindows";

const colophonGroups = [
  { id: "all", label: "All Technologies" },
  { id: "agentic", label: "Agentic & Code Mode" },
  { id: "runtime", label: "Runtime & Settlement" },
] as const;

type ColophonFilter = (typeof colophonGroups)[number]["id"];

const agenticTags = new Set([
  "Agent-first OS",
  "Code mode",
  "MCP tools",
  "MCP Session Bridge",
  "A2A protocol",
  "Agent swarms",
  "WASM skills",
  "Capability tokens",
  "Human approval gates",
  "App Bridge",
  "RBAC",
  "Tamper-evident audit chain",
  "Playwright & Cypress export",
  "Patrol UI testing",
  "LLM guardrails",
  "Knowledge graphs",
  "LanceDB & Vector search",
  "AGENTS.md & llms.txt",
]);

function handleGlowMove(event: MouseEvent<HTMLElement>) {
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${((event.clientX - rect.left) / rect.width) * 100}%`);
  el.style.setProperty("--my", `${((event.clientY - rect.top) / rect.height) * 100}%`);
}

export function Home() {
  useEffect(() => {
    document.title = "Teratech Solutions | AI-First Software Company";
  }, []);

  const [colophonFilter, setColophonFilter] = useState<ColophonFilter>("all");

  const filteredHighlights = technologyHighlights.filter((tag) => {
    if (colophonFilter === "all") return true;
    if (colophonFilter === "agentic") return agenticTags.has(tag);
    return !agenticTags.has(tag);
  });

  return (
    <>
      {/* ── Movement 1: AI-First Software Company Hero + 3D Matrix ──────── */}
      <section className="studio-hero" aria-label="Teratech Solutions introduction">
        <div className="section-inner studio-hero-grid">
          <div className="studio-hero-copy">
            <p className="kicker">AI-First Software Company</p>
            <h1>Teratech Solutions</h1>
            <p className="hero-tagline">Native control for agents. Clarity for humans.</p>
            <p className="studio-lead">
              We build safe, agent-native AI systems directed and managed by humans — spanning an
              agent-first OS, signed-in browser automation, multi-rail payments, and verified work
              indexes.
            </p>

            <LaunchpadBox />

            <div className="studio-hero-foot">
              <div className="editorial-socials" aria-label="Official social channels">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.name}
                      title={social.name}
                    >
                      <Icon size={17} strokeWidth={2} />
                    </a>
                  );
                })}
              </div>
              <a className="text-link" href="#workbench">
                <span>Jump to Constellation &amp; Sentinel</span>
                <ArrowDownRight size={15} strokeWidth={2.2} />
              </a>
            </div>
          </div>

          <HeroPrismStage />
        </div>

        <div className="hero-pillars-band">
          <div className="section-inner hero-pillars-grid">
            <div className="hero-focus-summary">
              <p className="section-label">Design Philosophy</p>
              <p>
                Agents should run inside real environments with clear human oversight—not guess
                buttons in throwaway browsers—while merchants settle seamlessly across mobile money,
                cards, PayPal, and 9 crypto networks.
              </p>
            </div>
            <div className="hero-values-row" aria-label="Core engineering tenets">
              {values.map((value, idx) => (
                <div className="hero-value-cell" key={value}>
                  <span className="hero-value-num">{String(idx + 1).padStart(2, "0")}</span>
                  <span className="hero-value-name">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Movement 2: Constellation & Single Robot Sentinel ───────────── */}
      <SystemsWorkbench />

      {/* ── Movement 3: Interactive Product Studio ──────────────────────── */}
      <ProductWindows />

      {/* ── Movement 4: Architecture Thesis & Complete Colophon ─────────── */}
      <section className="impact-section" aria-labelledby="principles-title">
        <div className="section-inner">
          <div className="impact-top-header">
            <p className="section-label">How Our Systems Think</p>
            <h2 id="principles-title" className="single-line-heading">
              Built around native control, human trust, and proof.
            </h2>
            <p className="impact-top-aside">
              Less cloud middleware. Zero opaque ranking scores. Every surface works seamlessly for
              both human operators and tool-calling agents.
            </p>
          </div>

          <div className="principles-cards-grid">
            {ecosystemPrinciples.map((pillar) => (
              <article
                className="principle-card glow-card"
                key={pillar.label}
                onMouseMove={handleGlowMove}
              >
                <span className="principle-label">{pillar.label}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
              </article>
            ))}
          </div>

          <div className="colophon-block dark-colophon">
            <div className="colophon-header">
              <div>
                <p className="section-label">
                  Engineering Colophon ({filteredHighlights.length})
                </p>
              </div>
              <div className="colophon-controls">
                <div className="segmented-tabs" role="group" aria-label="Filter stack layers">
                  {colophonGroups.map((grp) => (
                    <button
                      key={grp.id}
                      type="button"
                      className={colophonFilter === grp.id ? "active" : undefined}
                      onClick={() => setColophonFilter(grp.id)}
                    >
                      {grp.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="technology-tags" aria-label="Complete architecture stack">
              {filteredHighlights.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <div className="colophon-footer-links">
              <Link className="text-link" to="/skills">Read Agent Skills</Link>
              <span aria-hidden="true">·</span>
              <Link className="text-link" to="/gumroad">Browse Gumroad Packs</Link>
              <span aria-hidden="true">·</span>
              <a className="text-link" href="https://github.com/t3ratech" target="_blank" rel="noreferrer">
                Open Source on GitHub
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
