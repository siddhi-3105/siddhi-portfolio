import { useEffect, useRef } from "react";
import { X, Github, ExternalLink, FileText } from "lucide-react";
import type { Project } from "../data/portfolio";

function Block({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4>{title}</h4>
      <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>
    </div>
  );
}

export default function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prev?.focus();
    };
  }, [onClose]);

  return (
    <div className="modal-back" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-head">
          <button ref={closeRef} className="modal-close" onClick={onClose} aria-label="Close project details"><X size={20} /></button>
          <div className="row" style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 10 }}>
            <span className="chip dusty">{project.badge}</span>
            {project.categories.map((c) => <span key={c} className="chip">{c}</span>)}
          </div>
          <h3 id="modal-title" style={{ fontSize: "clamp(1.4rem,3.5vw,2rem)" }}>{project.title}</h3>
          {project.subtitle && <p style={{ marginTop: 6, fontStyle: "italic", color: "#3B2A26" }}>{project.subtitle}</p>}
          {project.context && <p style={{ marginTop: 6, fontSize: ".9rem", color: "#3B2A26" }}>{project.context}</p>}
        </div>
        <div className="modal-body">
          <div><h4>Overview</h4><p>{project.overview}</p></div>
          {project.note && <div className="note"><strong>Please note: </strong>{project.note}</div>}
          <div><h4>Problem statement</h4><p>{project.problem}</p></div>
          <Block title="Objectives" items={project.objectives} />
          <Block title="My contribution" items={project.contribution} />
          <Block title="Technical implementation" items={project.implementation} />
          <div><h4>Technologies & tools</h4><div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{project.tech.map((t) => <span key={t} className="chip mono">{t}</span>)}</div></div>
          <div><h4>Security concepts</h4><div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{project.concepts.map((t) => <span key={t} className="chip olive">{t}</span>)}</div></div>
          <Block title="Key features" items={project.features} />
          <div><h4>Results & current status</h4><p>{project.status}</p></div>
          {project.links.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              {project.links.map((l) => (
                <a key={l.href} className="btn btn-primary" href={l.href} target="_blank" rel="noopener noreferrer">
                  {l.kind === "github" ? <Github size={18} /> : l.kind === "live" ? <ExternalLink size={18} /> : <FileText size={18} />}
                  {l.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
