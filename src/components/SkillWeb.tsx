import { useEffect, useMemo, useRef, useState } from "react";
import { skillGroups } from "./constants";
import RoleSymbol from "./Symbol";

const palette = ["#7c6cff", "#2fd6b5", "#ff8a5c", "#f2c94c", "#5cb8ff", "#ff6fa8", "#a3e635", "#c084fc", "#38bdf8", "#fb7185"];

// Radial web of skills; lines react to the pointer and to hovered groups.
export default function SkillWeb() {
  const wrap = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: -9999, y: -9999 });
  const [size, setSize] = useState({ w: 1200, h: 800 });
  const [hover, setHover] = useState<number | null>(null);

  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    if (wrap.current) ro.observe(wrap.current);
    return () => ro.disconnect();
  }, []);

  const nodes = useMemo(() => {
    const out: { label: string; g: number; x: number; y: number }[] = [];
    const cx = size.w / 2, cy = size.h / 2;
    const n = skillGroups.length;
    skillGroups.forEach((grp, g) => {
      grp.items.forEach((label, i) => {
        const a = ((g + (i + 0.5) / grp.items.length) / n) * Math.PI * 2 - Math.PI / 2;
        const ring = 0.55 + ((i * 53) % 40) / 100;
        out.push({ label, g, x: cx + Math.cos(a) * (size.w / 2.15) * ring, y: cy + Math.sin(a) * (size.h / 2.2) * ring });
      });
    });
    return out;
  }, [size]);

  const cx = size.w / 2, cy = size.h / 2;

  return (
    <section
      id="stack"
      className="relative scroll-mt-20 overflow-hidden bg-[radial-gradient(ellipse_at_center,#fbf8f3_0%,#e9dfd2_70%,#dccfbe_100%)] px-5 pt-24 sm:px-8 md:px-12"
    >
      <div className="mx-auto max-w-7xl text-center">
        <p className="text-[10px] font-semibold tracking-[0.18em] text-[#8a7a66]">05 / TECHNOLOGY</p>
        <h2 className="mt-6 text-4xl tracking-[-0.06em] text-[#0c0d12] sm:text-6xl">Connected to what I already run</h2>
        <p className="mt-4 text-sm text-[#6b5e4f]">{skillGroups.reduce((a, g) => a + g.items.length, 0)}+ technologies across {skillGroups.length} domains — hover to trace the web.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {skillGroups.map((g, i) => (
            <button
              key={g.title}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              className="rounded-full border px-3 py-1.5 text-[10px] tracking-wide transition-all"
              style={{
                borderColor: hover === i ? palette[i] : "rgba(0,0,0,0.1)",
                background: hover === i ? palette[i] : "rgba(255,255,255,0.6)",
                color: hover === i ? "#0c0d12" : "#5b4f42",
              }}
            >
              {g.title}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={wrap}
        className="relative mx-auto h-[720px] max-w-7xl"
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setMouse({ x: e.clientX - r.left, y: e.clientY - r.top });
        }}
        onMouseLeave={() => setMouse({ x: -9999, y: -9999 })}
      >
        <svg className="absolute inset-0 h-full w-full">
          {nodes.map((n, i) => {
            const d = Math.hypot(n.x - mouse.x, n.y - mouse.y);
            const near = Math.max(0, 1 - d / 220);
            const active = hover === n.g;
            const dim = hover !== null && !active;
            return (
              <line
                key={i}
                x1={cx}
                y1={cy}
                x2={n.x}
                y2={n.y}
                stroke={active || near > 0.2 ? palette[n.g] : "#ffffff"}
                strokeOpacity={dim ? 0.15 : active ? 0.9 : 0.45 + near * 0.5}
                strokeWidth={active ? 1.6 : 0.8 + near * 1.4}
                style={{ transition: "stroke 300ms, stroke-opacity 300ms" }}
              />
            );
          })}
          {Array.from({ length: 60 }, (_, i) => {
            const a = (i / 60) * Math.PI * 2;
            return (
              <line key={`r${i}`} x1={cx} y1={cy} x2={cx + Math.cos(a) * size.w} y2={cy + Math.sin(a) * size.w} stroke="#fff" strokeOpacity="0.25" strokeWidth="0.5" />
            );
          })}
        </svg>

        {nodes.map((n) => {
          const dx = n.x - mouse.x, dy = n.y - mouse.y;
          const d = Math.hypot(dx, dy) || 1;
          const push = Math.max(0, 1 - d / 160) * 18;
          const active = hover === n.g;
          const dim = hover !== null && !active;
          return (
            <span
              key={n.label}
              onMouseEnter={() => setHover(n.g)}
              onMouseLeave={() => setHover(null)}
              className="absolute -translate-x-1/2 -translate-y-1/2 cursor-default whitespace-nowrap rounded-full border bg-white/85 px-2.5 py-1 text-[10px] text-[#2b2520] shadow-sm backdrop-blur transition-[opacity,transform,background] duration-300"
              style={{
                left: n.x + (dx / d) * push,
                top: n.y + (dy / d) * push,
                borderColor: active ? palette[n.g] : "rgba(0,0,0,0.06)",
                background: active ? palette[n.g] : undefined,
                opacity: dim ? 0.3 : 1,
                transform: `translate(-50%,-50%) scale(${active ? 1.12 : 1})`,
              }}
            >
              {n.label}
            </span>
          );
        })}

        <div className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#0c0d12] shadow-[0_0_60px_rgba(255,255,255,0.9)]">
          <span className="absolute inset-0 animate-ping rounded-full bg-white/50" />
          <RoleSymbol size={52} />
        </div>
      </div>
    </section>
  );
}
