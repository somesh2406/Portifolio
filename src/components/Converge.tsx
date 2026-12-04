import { useEffect, useRef, useState } from "react";
import { projects } from "./constants";
import RoleSymbol from "./Symbol";

// Scroll-driven: scattered application tiles collapse into a single role symbol.
const tiles = Array.from({ length: 18 }, (_, i) => {
  const p = projects[i % projects.length];
  const col = i % 6, row = Math.floor(i / 6);
  return { p, x: (col - 2.5) * 17, y: (row - 1) * 30, r: ((i * 37) % 11) - 5, d: (i % 5) * 0.04 };
});

export default function Converge() {
  const ref = useRef<HTMLElement>(null);
  const [t, setT] = useState(0);

  useEffect(() => {
    const on = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      setT(Math.min(1, Math.max(0, -r.top / total)));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  const ease = (v: number) => 1 - Math.pow(1 - v, 3);
  const symbol = ease(Math.min(1, Math.max(0, (t - 0.55) / 0.3)));

  return (
    <section ref={ref} className="relative h-[260vh] bg-[#f4f1ec]">
      <div className="sticky top-0 flex h-screen flex-col items-center overflow-hidden">
        <h2
          className="relative z-10 mt-24 px-6 text-center text-4xl leading-tight tracking-[-0.06em] text-[#0c0d12] sm:text-6xl"
          style={{ opacity: 1 - symbol * 0.2 }}
        >
          Many systems.
          <br />
          <span className="bg-gradient-to-r from-[#7c6cff] to-[#2fd6b5] bg-clip-text text-transparent">One platform mindset.</span>
        </h2>

        <div className="relative w-full flex-1">
          {tiles.map(({ p, x, y, r, d }, i) => {
            const k = ease(Math.min(1, Math.max(0, (t - d) / 0.6)));
            return (
              <div
                key={i}
                className="absolute left-1/2 top-1/2 w-[150px] rounded-xl border border-black/5 bg-white p-3 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.25)] sm:w-[190px]"
                style={{
                  transform: `translate(-50%,-50%) translate(${x * (1 - k)}vw, ${y * (1 - k)}vh) rotate(${r * (1 - k)}deg) scale(${1 - k * 0.85})`,
                  opacity: 1 - Math.max(0, (k - 0.75) / 0.25),
                  borderTop: `3px solid ${p.color}`,
                }}
              >
                <p className="text-[8px] tracking-[0.14em] text-gray-400">{p.category}</p>
                <p className="mt-1 truncate text-[11px] font-semibold text-gray-900">{p.title}</p>
                <div className="mt-2 flex gap-1">
                  {[60, 35, 80].map((w, j) => (
                    <span key={j} className="h-1.5 rounded-full" style={{ width: `${w / 3}%`, background: j === 0 ? p.color : "#e5e7eb" }} />
                  ))}
                </div>
                <div className="mt-2 flex h-6 items-end gap-0.5">
                  {[4, 7, 5, 9, 6, 10, 8].map((h, j) => (
                    <span key={j} className="flex-1 rounded-sm bg-gray-100" style={{ height: `${h * 10}%` }} />
                  ))}
                </div>
              </div>
            );
          })}

          <div
            className="absolute left-1/2 top-1/2 flex items-center justify-center rounded-full bg-white text-[#0c0d12]"
            style={{
              width: 220,
              height: 220,
              transform: `translate(-50%,-50%) scale(${0.3 + symbol * 0.7})`,
              opacity: symbol,
              boxShadow: `0 0 0 ${symbol * 40}px rgba(124,108,255,0.06), 0 0 ${symbol * 120}px rgba(47,214,181,0.35)`,
            }}
          >
            <RoleSymbol size={120} />
          </div>
          <p
            className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center text-[10px] tracking-[0.2em] text-gray-500"
            style={{ opacity: symbol }}
          >
            BACKEND · FULL-STACK · PLATFORM
          </p>
        </div>
      </div>
    </section>
  );
}
