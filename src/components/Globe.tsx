import { useEffect, useMemo, useRef } from "react";
import { allSkills } from "./constants";
import Logo from "./Logo";
import { iconFor } from "./skillIcons";

/* Wireframe network globe rising from the footer: linked nodes,
   icon chips riding on the front hemisphere, wordmark in front. */

const N = 320; // sphere nodes
const CHIP_EVERY = 2; // every 2nd node carries an icon chip

export default function Globe() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const chipRefs = useRef<(HTMLDivElement | null)[]>([]);

  const { pts, edges } = useMemo(() => {
    const pts = Array.from({ length: N }, (_, i) => {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = i * Math.PI * (3 - Math.sqrt(5));
      return { x: Math.cos(th) * r, y, z: Math.sin(th) * r };
    });
    const edges: [number, number][] = [];
    pts.forEach((p, i) => {
      pts
        .map((q, j) => ({ j, d: (p.x - q.x) ** 2 + (p.y - q.y) ** 2 + (p.z - q.z) ** 2 }))
        .filter((e) => e.j > i)
        .sort((a, b) => a.d - b.d)
        .slice(0, 3)
        .forEach((e) => edges.push([i, e.j]));
    });
    return { pts, edges };
  }, []);

  const chips = useMemo(
    () =>
      pts
        .map((_, i) => i)
        .filter((i) => i % CHIP_EVERY === 0)
        .map((node, k) => ({ node, skill: allSkills[k % allSkills.length], accent: k % 9 === 4 })),
    [pts],
  );

  useEffect(() => {
    const c = canvas.current;
    const el = wrap.current;
    const ctx = c?.getContext("2d");
    if (!c || !el || !ctx) return;
    let raf = 0;
    let rot = 0;
    let vel = 0.0016;
    let targetVel = 0.0016;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      targetVel = 0.0016 + ((e.clientX - r.left) / r.width - 0.5) * 0.006;
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", () => (targetVel = 0.0016));

    const tilt = 0.62;
    const draw = () => {
      raf = requestAnimationFrame(draw);
      if (!visible) return;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      vel += (targetVel - vel) * 0.04;
      rot += vel;
      const R = Math.min(Math.max(w * 0.62, 420), 820);
      const cx = w / 2;
      const cy = h - R * 0.5 + R; // sphere centre below the fold, top cap visible
      const cosR = Math.cos(rot), sinR = Math.sin(rot);
      const cosT = Math.cos(tilt), sinT = Math.sin(tilt);
      const proj = pts.map((p) => {
        const x = p.x * cosR + p.z * sinR;
        const z0 = -p.x * sinR + p.z * cosR;
        const y = p.y * cosT - z0 * sinT;
        const z = p.y * sinT + z0 * cosT;
        return { x: cx + x * R, y: cy - y * R, z };
      });

      // outline
      ctx.strokeStyle = "rgba(22,20,15,0.08)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      // network edges
      for (const [a, b] of edges) {
        const p = proj[a], q = proj[b];
        const z = (p.z + q.z) / 2;
        if (z < -0.1) continue;
        ctx.strokeStyle = `rgba(22,20,15,${0.04 + Math.max(0, z) * 0.12})`;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.stroke();
      }
      // bare nodes
      proj.forEach((p, i) => {
        if (p.z < 0 || i % CHIP_EVERY === 0) return;
        ctx.fillStyle = `rgba(22,20,15,${0.1 + p.z * 0.25})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      });

      chips.forEach((chip, k) => {
        const node = chipRefs.current[k];
        if (!node) return;
        const p = proj[chip.node];
        const show = p.z > -0.05 && p.y < h + 20;
        node.style.opacity = show ? String(Math.min(1, 0.3 + p.z * 1.6)) : "0";
        node.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%,-50%) scale(${0.72 + p.z * 0.38})`;
        node.style.zIndex = String(Math.round(p.z * 100));
      });
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointermove", onMove);
    };
  }, [pts, edges, chips]);

  return (
    <div ref={wrap} className="relative h-[380px] w-full overflow-hidden sm:h-[460px]" aria-hidden="true">
      <canvas ref={canvas} className="absolute inset-0 h-full w-full" />
      {chips.map((chip, k) => {
        const Icon = iconFor(chip.skill);
        return (
          <div
            key={k}
            ref={(n) => {
              chipRefs.current[k] = n;
            }}
            className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-lg border border-black/[0.06] bg-white shadow-[0_1px_3px_rgba(64,38,20,0.15)]"
            style={{ opacity: 0, willChange: "transform, opacity" }}
          >
            <Icon size={15} strokeWidth={1.75} color={chip.accent ? "var(--color-ember)" : "var(--color-ink)"} />
          </div>
        );
      })}
      {/* wordmark in front of the globe */}
      <div className="pointer-events-none absolute inset-x-0 bottom-6 z-[200] flex items-center justify-center gap-3 sm:bottom-10 sm:gap-4">
        <span className="absolute h-28 w-[min(620px,90vw)] rounded-full bg-paper/85 blur-2xl" />
        <span className="relative">
          <Logo size={44} color="#c9c0b3" />
        </span>
        <span className="relative text-[clamp(2.75rem,8vw,6rem)] font-medium leading-none tracking-[-0.05em] text-[#c9c0b3]">
          someswara
        </span>
      </div>
    </div>
  );
}
