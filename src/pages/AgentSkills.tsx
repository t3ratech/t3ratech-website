import { useEffect } from "react";
import { ArrowUpRight, BookOpen, Check } from "lucide-react";
import { agentSkills } from "../data";
import { ProductSpecLayout } from "../components/ProductSpecLayout";

export function AgentSkills() {
  useEffect(() => {
    document.title = "Agent Skills | Teratech Solutions";
  }, []);

  const primarySkill = agentSkills[0];

  return (
    <ProductSpecLayout
      eyebrow="Agent skills"
      titleId="skills-title"
      title="Teaching an assistant when — and when not to"
      tagline="Tools tell an assistant what it can do. A skill tells it when."
      lead="A skill is a Markdown file an AI client reads before it decides how to approach a task. Ours are free and open, they work with Claude Code, Claude Desktop and any other client that reads skills, and they are written from the things that actually went wrong rather than from the happy path."
      primaryAction={
        primarySkill ? { label: "Read the skill on GitHub", url: primarySkill.sourceUrl } : undefined
      }
      asideTitle="Published Skills"
      asideBadge="Open Markdown"
      asideContent={
        <div className="spec-rail-stats">
          <div className="spec-stat-row">
            <span>Format</span>
            <strong>SKILL.md</strong>
          </div>
          <div className="spec-stat-row">
            <span>Clients</span>
            <strong>Claude Code · Desktop · Any</strong>
          </div>
        </div>
      }
      asideLinks={
        primarySkill
          ? [
              { label: "Source on GitHub", url: primarySkill.sourceUrl },
              ...(primarySkill.registryUrl
                ? [{ label: "Smithery Registry", url: primarySkill.registryUrl }]
                : []),
            ]
          : undefined
      }
    >
      {agentSkills.map((skill) => (
        <div className="spec-section" key={skill.name}>
          <div className="skill-head-inline">
            <BookOpen size={18} strokeWidth={2} aria-hidden="true" />
            <span>Skill</span>
          </div>
          <h3>{skill.name}</h3>
          <p className="technology-lead">{skill.tagline}</p>
          <p className="chrome-description">{skill.description}</p>
          <ul className="chrome-feature-list">
            {skill.points.map((point) => (
              <li key={point}>
                <Check size={16} strokeWidth={2.2} /> {point}
              </li>
            ))}
          </ul>
          <div className="chrome-actions">
            <a className="button primary" href={skill.sourceUrl} target="_blank" rel="noreferrer">
              <span>Read the skill</span>
              <ArrowUpRight size={16} strokeWidth={2.2} />
            </a>
            {skill.registryUrl ? (
              <a className="button secondary" href={skill.registryUrl} target="_blank" rel="noreferrer">
                <span>On Smithery</span>
                <ArrowUpRight size={16} strokeWidth={2.2} />
              </a>
            ) : null}
          </div>
        </div>
      ))}
    </ProductSpecLayout>
  );
}
