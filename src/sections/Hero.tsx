import { Github, Linkedin, Download, Mail, FolderOpen } from "lucide-react";
import { profile, stats } from "../data/portfolio";
import Emblem from "../components/Emblem";

export default function Hero() {
  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="eyebrow">Cybersecurity portfolio</div>
            <h1 style={{ marginTop: 14 }}>Hi, I'm <em>Siddhi</em> Kshirsagar</h1>
            <p className="hero-title">{profile.title}</p>
            <p className="lead">{profile.intro}</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#projects"><FolderOpen size={18} /> View Projects</a>
              <a className="btn btn-dusty" href={profile.resume} download><Download size={18} /> Download Resume</a>
              <a className="btn btn-ghost" href="#contact"><Mail size={18} /> Contact Me</a>
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"><Linkedin size={20} /></a>
              <a className="icon-btn" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><Github size={20} /></a>
            </div>
          </div>
          <aside className="case" aria-label="Profile summary">
            <div className="case-head"><span>CASE FILE · PROFILE</span><span>NASHIK, IN</span></div>
            <div className="case-emblem"><Emblem /></div>
            <ul>
              <li><span>focus</span><b>SOC · Blue Team</b></li>
              <li><span>study</span><b>B.Sc. Cyber & Digital Science</b></li>
              <li><span>now</span><b>Cyber Security Intern</b></li>
              <li><span>toolkit</span><b>Nmap · Wireshark · Splunk</b></li>
              <li><span>status</span><b>Open to SOC L1 roles</b></li>
            </ul>
          </aside>
        </div>
        <div className="stats">
          {stats.map((s) => <div key={s.label} className="stat"><b>{s.value}</b><span>{s.label}</span></div>)}
        </div>
      </div>
    </section>
  );
}
