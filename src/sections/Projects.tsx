import { Github, ExternalLink, ArrowRight } from "lucide-react";
import Section, { Reveal } from "../components/Section";
import { projects } from "../data/portfolio";

export default function Projects({ onOpen }: { onOpen: (id: string) => void }) {
  return (
    <Section id="projects" eyebrow="04 · Projects" title="Security projects" lead="Seven projects across VAPT, IoT, network monitoring, email security, forensics and threat analysis. Open any card for the full case file. Prototypes and simulated environments are labelled honestly.">
      <div className="grid g3">
        {projects.map((p, i) => (
          <Reveal key={p.id}>
            <article className="card hover pcard">
              <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
                <span className="pnum">PROJECT {String(i + 1).padStart(2, "0")}</span>
                <span className="chip dusty">{p.badge}</span>
              </div>
              <h3>{p.title}</h3>
              <div className="row">{p.categories.map((c) => <span key={c} className="chip">{c}</span>)}</div>
              <p>{p.overview}</p>
              <div className="row">{p.tech.slice(0, 5).map((t) => <span key={t} className="chip mono olive">{t}</span>)}</div>
              <div className="pcard-foot">
                <button className="btn btn-primary" onClick={() => onOpen(p.id)}>Case details <ArrowRight size={16} /></button>
                {p.links.map((l) => (
                  <a key={l.href} className="link-sm" href={l.href} target="_blank" rel="noopener noreferrer">
                    {l.kind === "github" ? <Github size={16} /> : <ExternalLink size={16} />}{l.kind === "github" ? "GitHub" : "Live demo"}
                  </a>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
