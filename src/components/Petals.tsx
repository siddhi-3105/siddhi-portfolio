import { useMemo } from "react";

const PETAL_COLORS = ["#FFA29E", "#FFB875", "#D26259", "#FFD2C2", "#FFC9C4", "#F7B39A"];
const LEAF = "#B7B16B";

type P = { x: string; s: string; t: string; d: string; sw: string; dx: string; r0: string; r1: string; color: string; leaf: boolean };

function rand(a: number, b: number) {
  return a + Math.random() * (b - a);
}

export default function Petals() {
  const items = useMemo<P[]>(() => {
    const small = typeof window !== "undefined" && window.innerWidth < 700;
    const n = small ? 12 : 22;
    return Array.from({ length: n }, (_, i) => {
      const leaf = i % 6 === 5;
      return {
        x: `${rand(0, 100).toFixed(1)}%`,
        s: `${rand(leaf ? 14 : 12, leaf ? 22 : 26).toFixed(0)}px`,
        t: `${rand(14, 26).toFixed(1)}s`,
        d: `${(-rand(0, 26)).toFixed(1)}s`,
        sw: `${rand(2.5, 4.5).toFixed(1)}s`,
        dx: `${rand(-90, 90).toFixed(0)}px`,
        r0: `${rand(-70, 0).toFixed(0)}deg`,
        r1: `${rand(40, 200).toFixed(0)}deg`,
        color: leaf ? LEAF : PETAL_COLORS[i % PETAL_COLORS.length],
        leaf,
      };
    });
  }, []);

  return (
    <div className="petals" aria-hidden="true">
      {items.map((p, i) => (
        <span
          key={i}
          className="petal"
          style={{ "--x": p.x, "--s": p.s, "--t": p.t, "--d": p.d, "--sw": p.sw, "--dx": p.dx, "--r0": p.r0, "--r1": p.r1 } as React.CSSProperties}
        >
          {p.leaf ? (
            <svg viewBox="0 0 24 24"><path d="M3 21C3 9 11 3 21 3c0 10-6 18-18 18z" fill={p.color} /><path d="M4 20L16 8" stroke="#8d8847" strokeWidth="1" fill="none" /></svg>
          ) : (
            <svg viewBox="0 0 24 24"><path d="M12 2C18 7 20 14 12 22 4 14 6 7 12 2z" fill={p.color} /><path d="M12 5v14" stroke="#fff" strokeOpacity=".4" strokeWidth=".8" /></svg>
          )}
        </span>
      ))}
    </div>
  );
}
