
import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import Section, { Reveal } from "../components/Section";
import { profile } from "../data/portfolio";

export default function Contact() {
  const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`;

  const rows = [
    { icon: <Mail size={20} />, label: "Email", text: profile.email, href: gmailLink },
    { icon: <Phone size={20} />, label: "Phone", text: profile.phone, href: profile.phoneHref },
    { icon: <Linkedin size={20} />, label: "LinkedIn", text: "kshirsagar-siddhi", href: profile.linkedin, ext: true },
    { icon: <Github size={20} />, label: "GitHub", text: "siddhi-3105", href: profile.github, ext: true },
    { icon: <MapPin size={20} />, label: "Location", text: profile.location },
  ];

  return (
    <Section id="contact" eyebrow="10 · Contact" title="Let's connect" lead="Open to SOC Analyst L1, security operations and internship conversations.">
      <Reveal>
        <div className="grid g2">
          <div className="card contact-grid">
            {rows.map((r) => {
              const inner = (
                <>
                  <span className="icon-btn">{r.icon}</span>
                  <span>
                    <small style={{ color: "#6B524B", display: "block" }}>{r.label}</small>
                    <strong>{r.text}</strong>
                  </span>
                </>
              );

              return r.href ? (
                <a
                  key={r.label}
                  className="contact-row"
                  href={r.href}
                  {...(r.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {inner}
                </a>
              ) : (
                <div key={r.label} className="contact-row">{inner}</div>
              );
            })}
          </div>

          <div className="card summary" style={{ display: "grid", alignContent: "center", gap: 16 }}>
            <h3 style={{ fontSize: "1.6rem" }}>Say hello</h3>
            <p style={{ color: "#3B2A26" }}>The quickest way to reach me is email or LinkedIn.</p>
            <div>
              <a className="btn btn-primary" href={gmailLink} target="_blank" rel="noopener noreferrer">
                <Mail size={18} /> Send an email
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
