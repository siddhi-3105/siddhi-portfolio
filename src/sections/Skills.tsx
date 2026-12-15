import Section, { Reveal } from "../components/Section";
import { skillGroups, tools, devStack, type Level } from "../data/portfolio";
import { skillIcon } from "../components/Icons";

const levels: Level[] = ["Working Knowledge", "Familiar", "Practical Exposure"];

export function Skills() {
  return (
    <Section id="skills" eyebrow="05 · Technical skills" title="Skills by area" lead="Labelled by honest level of experience rather than percentages.">
      <div className="legend" aria-label="Legend">
        {levels.map((l) => <span key={l} className="chip" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><span className={`dot l-${l}`} />{l}</span>)}
      </div>
      <div className="grid g2">
        {skillGroups.map((g) => (
          <Reveal key={g.title}>
            <div className="card" style={{ height: "100%" }}>
              <div className="skill-title"><span className="skill-ic">{skillIcon(g.icon)}</span><h3 style={{ fontSize: "1.3rem" }}>{g.title}</h3></div>
              <div className="skills">
                {g.items.map(([n, l]) => <span key={n} className="skill" title={l}><span className={`dot l-${l}`} />{n}<span className="sr-only" style={{ position: "absolute", left: -9999 }}> ({l})</span></span>)}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Tools() {
  return (
    <Section id="tools" eyebrow="06 · Tools & technologies" title="Tools I work with" lead="Security tools used in lab and learning environments, plus the stack behind my projects.">
      <div className="grid g3">
        {tools.map((t) => (
          <Reveal key={t.name}>
            <div className="card hover tool" style={{ height: "100%" }}>
              <span className={`chip ${t.level === "Familiar" ? "" : "coral"}`}>{t.level}</span>
              <h3 style={{ marginTop: 12 }}>{t.name}</h3>
              <p>{t.use}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <div className="card" style={{ marginTop: 22 }}>
          <h3 style={{ fontSize: "1.2rem", marginBottom: 12 }}>Development stack (WiFi Sentinel)</h3>
          <div className="skills">{devStack.map((d) => <span key={d} className="chip mono olive">{d}</span>)}</div>
        </div>
      </Reveal>
    </Section>
  );
}
