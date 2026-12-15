import Section, { Reveal } from "../components/Section";
import { experiences } from "../data/portfolio";

export default function Experience({ onOpen }: { onOpen: (id: string) => void }) {
  return (
    <Section id="experience" eyebrow="03 · Experience" title="Internships & practical work" lead="Practical work areas from two cyber security internships, carried out in learning and lab settings.">
      <div className="timeline">
        {experiences.map((e) => (
          <Reveal key={e.id}>
            <article className={`tl-item ${e.status === "Completed" ? "done" : ""}`}>
              <span className="tl-dot" aria-hidden="true" />
              <div className="card">
                <div className="tl-top">
                  <h3 style={{ fontSize: "1.45rem" }}>{e.org}</h3>
                  <span className="chip mono">{e.period}</span>
                </div>
                <div className="tl-role">{e.role}</div>
                <span className={`chip ${e.status === "Completed" ? "olive" : "coral"}`}>{e.status}</span>
                <p style={{ margin: "14px 0 0", color: "#6B524B" }}>{e.summary}</p>
                <ul className="tl-list">{e.areas.map((a) => <li key={a}>{a}</li>)}</ul>
                {e.projects && (
                  <div className="tl-projects">
                    {e.projects.map((p) => <button key={p.projectId} className="btn btn-ghost" onClick={() => onOpen(p.projectId)}>{p.title}</button>)}
                  </div>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
