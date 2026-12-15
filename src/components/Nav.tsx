import { useEffect, useState } from "react";
import { Github, Linkedin, Menu, X, ShieldCheck } from "lucide-react";
import { profile } from "../data/portfolio";

export const navItems = [
  ["home", "Home"], ["about", "About"], ["experience", "Experience"], ["projects", "Projects"],
  ["skills", "Skills"], ["tools", "Tools"], ["certifications", "Certifications"], ["education", "Education"],
  ["training", "Training"], ["contact", "Contact"],
] as const;

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const ids = [...navItems.map(([id]) => id), "summary"];
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id === "summary" ? "about" : e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  return (
    <header className="nav">
      <div className="container nav-in">
        <a href="#home" className="brand" aria-label="Siddhi Kshirsagar, home">
          <ShieldCheck color="#D26259" size={26} /> Siddhi K.
        </a>
        <nav aria-label="Primary">
          <ul className="nav-links">
            {navItems.map(([id, label]) => (
              <li key={id}><a href={`#${id}`} className={active === id ? "active" : ""} aria-current={active === id ? "true" : undefined}>{label}</a></li>
            ))}
          </ul>
        </nav>
        <div className="nav-right">
          <a className="icon-btn nav-social" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a>
          <a className="icon-btn nav-social" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={20} /></a>
          <button className="burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="mobile-menu" aria-label="Mobile">
          {navItems.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? "active" : ""} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      )}
    </header>
  );
}
