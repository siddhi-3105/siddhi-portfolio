import { useState, useCallback } from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import Petals from "./components/Petals";
import Nav from "./components/Nav";
import ProjectModal from "./components/ProjectModal";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import { Skills, Tools } from "./sections/Skills";
import { Certifications, Education, Training } from "./sections/Certs";
import Contact from "./sections/Contact";
import { projects, profile } from "./data/portfolio";

export default function App() {
  const [openId, setOpenId] = useState<string | null>(null);
  const close = useCallback(() => setOpenId(null), []);
  const project = projects.find((p) => p.id === openId);
  return (
    <>
      <Petals />
      <div id="app-root">
        <a className="skip" href="#main">Skip to content</a>
        <Nav />
        <main id="main">
          <Hero />
          <About />
          <Experience onOpen={setOpenId} />
          <Projects onOpen={setOpenId} />
          <Skills />
          <Tools />
          <Certifications />
          <Education />
          <Training />
          <Contact />
        </main>
        <footer>
          <div className="container foot">
            <span>© {new Date().getFullYear()} Siddhi Kshirsagar · Nashik, India</span>
            <span style={{ display: "flex", gap: 10 }}>
              <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
              <a className="icon-btn" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={18} /></a>
              <a className="icon-btn" href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18} /></a>
            </span>
          </div>
        </footer>
      </div>
      {project && <ProjectModal project={project} onClose={close} />}
    </>
  );
}
