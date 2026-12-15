import { Award, ExternalLink } from "lucide-react";
import Section, { Reveal } from "../components/Section";
import { certGroups, education, training } from "../data/portfolio";
import { GraduationCap } from "lucide-react";

export function Certifications() {
  return (
    <Section id="certifications" eyebrow="07 · Certifications & courses" title="Certifications, courses & learning" lead="Kept in separate groups so each item is described accurately. Certificate links can be added in the data file when available.">
      {certGroups.map((g) => (
        <div key={g.title} className="cert-grp">
          <h3>{g.title}</h3>
          <p>{g.blurb}</p>
          <div className="grid g3">
            {g.items.map((c) => (
              <Reveal key={c.name + c.org}>
                <div className={`card hover cert ${c.credentialId ? "main" : ""}`} style={{ height: "100%" }}>
                  <span className={`chip ${c.type === "Certificate" ? "dusty" : c.type === "Training" ? "coral" : "olive"}`} style={{ alignSelf: "flex-start" }}>{c.type}</span>
                  <h4>{c.name}</h4>
                  <div className="org">{c.org}</div>
                  {c.issued && <div className="meta">Issued: {c.issued}</div>}
                  {c.credentialId && <div className="meta">Credential ID: {c.credentialId}</div>}
                  {c.detail && <small>{c.detail}</small>}
                  {c.link && <a className="link-sm" href={c.link} target="_blank" rel="noopener noreferrer"><ExternalLink size={14} /> Verify</a>}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      ))}
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" eyebrow="08 · Education" title="Education">
      <Reveal>
        <div className="card" style={{ display: "grid", gap: 18 }}>
          <div style={{ display: "flex", gap: 18, alignItems: "center", flexWrap: "wrap" }}>
            <span className="skill-ic" style={{ width: 64, height: 64 }}><GraduationCap size={30} /></span>
            <div>
              <h3 style={{ fontSize: "1.6rem" }}>{education.degree}</h3>
              <p style={{ color: "#D1823C", fontWeight: 600 }}>{education.college}</p>
              <p style={{ color: "#6B524B" }}>Affiliated with {education.university}</p>
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <span className="chip mono">{education.period}</span><span className="chip coral">{education.status}</span>
          </div>
          <ul className="tl-list">{education.focus.map((f) => <li key={f}>{f}</li>)}</ul>
        </div>
      </Reveal>
    </Section>
  );
}

export function Training() {
  return (
    <Section id="training" eyebrow="09 · Industrial training & recognition" title="Industrial training & recognition" lead="Short-term industrial training, listed separately from internships.">
      <Reveal>
        <div className="card award">
          <div className="medal"><Award size={52} /></div>
          <div>
            <span className="chip dusty">{training.recognition}</span>
            <h3 style={{ fontSize: "1.6rem", margin: "10px 0 4px" }}>{training.programme}</h3>
            <p style={{ color: "#D1823C", fontWeight: 600 }}>{training.org}</p>
            <p style={{ color: "#3B2A26", margin: "8px 0 14px" }}>{training.duration} · {training.year}</p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{training.areas.map((a) => <span key={a} className="chip olive">{a}</span>)}</div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
