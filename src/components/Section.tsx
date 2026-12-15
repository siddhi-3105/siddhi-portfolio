import { useEffect, useRef, type ReactNode } from "react";

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (el.getBoundingClientRect().top > window.innerHeight) el.classList.add("pre");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("in");
          el.classList.remove("pre");
          io.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

export default function Section({ id, eyebrow, title, lead, children }: { id: string; eyebrow: string; title: string; lead?: string; children: ReactNode }) {
  return (
    <section id={id} className="sec" aria-labelledby={`${id}-t`}>
      <div className="container">
        <Reveal>
          <div className="eyebrow">{eyebrow}</div>
          <h2 id={`${id}-t`} className="sec-title">{title}</h2>
          {lead && <p className="sec-lead">{lead}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
