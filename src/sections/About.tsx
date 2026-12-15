import Section, { Reveal } from "../components/Section";
import { aboutParagraphs, careerInterests, summaryParagraphs } from "../data/portfolio";

export default function About() {
  return (
    <>
      <Section id="about" eyebrow="01 · About me" title="Defensive-minded, hands-on, still learning">
        <div className="two">
          <Reveal><div className="prose">{aboutParagraphs.map((p) => <p key={p}>{p}</p>)}</div></Reveal>
          <Reveal>
            <div className="card">
              <h3 style={{ fontSize: "1.3rem" }}>Career interests</h3>
              <div className="interest-list">
                {careerInterests.map((c, i) => <span key={c} className={`chip ${["", "coral", "olive"][i % 3]}`}>{c}</span>)}
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
      <section id="summary" className="sec" style={{ paddingTop: 0 }} aria-labelledby="summary-t">
        <div className="container">
          <Reveal>
            <div className="card summary">
              <div className="eyebrow">02 · Summary</div>
              <h2 id="summary-t" className="sec-title" style={{ fontSize: "clamp(1.6rem,3vw,2.2rem)" }}>Professional summary</h2>
              <div className="prose">{summaryParagraphs.map((p) => <p key={p} style={{ color: "#3B2A26" }}>{p}</p>)}</div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
