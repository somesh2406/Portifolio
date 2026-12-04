import { useEffect, useMemo, useRef, useState } from "react";
import { projects, skillGroups } from "./constants";
import Logo from "./Logo";
import { iconFor } from "./skillIcons";

/* ------------------------------------------------------------------
   One pinned scroll scene:
   1. a wall of app cards (real projects + empty skeleton cards)
   2. cards tilt and collapse into a stack at the centre
   3. the stack becomes the solid logo mark
   4. the mark shrinks into a white disc
   5. sand spreads out and skill icons burst out on radial lines
------------------------------------------------------------------- */

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const range = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const ease = (v: number) => 1 - Math.pow(1 - v, 3);
const easeInOut = (v: number) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);

// slots that hold real projects; every other slot is an empty card
const LAYOUTS = {
  wide: { cols: 7, rows: 3, data: [1, 5, 9, 11, 15, 19] },
  narrow: { cols: 3, rows: 5, data: [0, 4, 6, 8, 10, 14] },
};
const CARD_W = 176;
const CARD_H = 118;
const GAP = 16;

type Skill = { label: string; g: number; tx: number; ty: number; i: number };

function useViewport() {
  const [vp, setVp] = useState({ w: 1280, h: 800 });
  useEffect(() => {
    const on = () => setVp({ w: window.innerWidth, h: window.innerHeight });
    on();
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return vp;
}

/* ---------------- card faces ---------------- */

function DataCard({ index, variant }: { index: number; variant: "light" | "ink" | "ember" }) {
  const p = projects[index];
  const dark = variant !== "light";
  const bars = [5, 8, 6, 9, 7, 10, 8, 6].map((v, i) => ((v + index * 3 + i) % 9) + 2);
  return (
    <div className="flex h-full flex-col justify-between">
      <div>
        <p className={`font-mono text-[7px] tracking-[0.14em] ${dark ? "text-white/60" : "text-muted"}`}>
          {p.category}
        </p>
        <p className={`mt-1 line-clamp-2 text-[11px] font-medium leading-tight ${dark ? "text-white" : "text-ink"}`}>
          {p.title}
        </p>
      </div>
      {index % 2 === 0 ?
        <div className="flex h-7 items-end gap-[3px]">
          {bars.map((h, i) => (
            <span
              key={i}
              className="flex-1 rounded-[2px]"
              style={{
                height: `${h * 10}%`,
                background: dark ? "rgba(255,255,255,0.35)" : i === 5 ? "var(--color-ember)" : "var(--color-line)",
              }}
            />
          ))}
        </div>
      : <div className="flex flex-wrap gap-1">
          {p.stack.slice(0, 3).map((s) => (
            <span
              key={s}
              className={`rounded-full px-1.5 py-0.5 text-[7px] ${dark ? "bg-white/15 text-white/80" : "bg-paper text-muted"}`}
            >
              {s}
            </span>
          ))}
        </div>
      }
    </div>
  );
}

function EmptyCard({ seed }: { seed: number }) {
  const kind = seed % 4;
  return (
    <div className="flex h-full flex-col justify-between">
      <div className="space-y-1.5">
        <span className="block h-1.5 w-1/3 rounded-full bg-line" />
        <span className="block h-2 rounded-full bg-line/70" style={{ width: `${55 + (seed * 13) % 35}%` }} />
      </div>
      {kind === 0 && (
        <svg viewBox="0 0 100 24" className="h-6 w-full" preserveAspectRatio="none">
          <path d="M0 20 L15 14 L30 16 L45 8 L60 11 L75 5 L100 9" fill="none" stroke="var(--color-line)" strokeWidth="2" />
        </svg>
      )}
      {kind === 1 && (
        <div className="space-y-1">
          {[70, 45, 60].map((w, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-line" />
              <span className="h-1.5 rounded-full bg-line/70" style={{ width: `${w}%` }} />
            </div>
          ))}
        </div>
      )}
      {kind === 2 && (
        <div className="flex items-center justify-between">
          <span className="h-4 w-12 rounded bg-line/70" />
          <span className="h-3 w-6 rounded-full bg-line" />
        </div>
      )}
      {kind === 3 && (
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-line/60">
          <span className="block h-full w-2/5 rounded-full bg-line" />
        </div>
      )}
    </div>
  );
}

/* ---------------- scene ---------------- */

export default function Showcase() {
  const ref = useRef<HTMLElement>(null);
  const [t, setT] = useState(0);
  const vp = useViewport();
  const [mouse, setMouse] = useState({ x: -9999, y: -9999 });
  const [hoverGroup, setHoverGroup] = useState<number | null>(null);

  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        setT(clamp(-r.top / (r.height - window.innerHeight)));
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  const mobile = vp.w < 640;
  const cx = vp.w / 2;
  const cy = vp.h * (mobile ? 0.56 : 0.6);

  /* phases */
  const logoIn = range(t, 0.34, 0.44);
  const shrink = easeInOut(range(t, 0.47, 0.58));
  const sand = ease(range(t, 0.56, 0.68));
  const burst = range(t, 0.64, 0.84);
  const interactive = burst > 0.98;

  /* wall layout */
  const { cols: COLS, rows: ROWS, data: DATA_SLOTS } = mobile ? LAYOUTS.narrow : LAYOUTS.wide;
  const wallScale = Math.min(1, (vp.w - 24) / (COLS * (CARD_W + GAP)), (vp.h * 0.55) / (ROWS * (CARD_H + GAP)));
  const cards = useMemo(
    () =>
      Array.from({ length: COLS * ROWS }, (_, i) => {
        const col = i % COLS;
        const row = Math.floor(i / COLS);
        const dataIndex = DATA_SLOTS.indexOf(i);
        const dist = Math.hypot(col - (COLS - 1) / 2, (row - (ROWS - 1) / 2) * 1.6);
        return {
          i,
          x: (col - (COLS - 1) / 2) * (CARD_W + GAP),
          y: (row - (ROWS - 1) / 2) * (CARD_H + GAP),
          dataIndex,
          // outer cards travel later, so the wall folds inward
          delay: dist * 0.022,
          layer: dataIndex >= 0 ? dataIndex % 3 : i % 3,
          variant: (dataIndex === 2 ? "ember" : dataIndex === 4 ? "ink" : "light") as "light" | "ink" | "ember",
        };
      }),
    [COLS, ROWS, DATA_SLOTS],
  );

  /* skill web layout: fits inside the visible area so nothing leaves the screen */
  const skills: Skill[] = useMemo(() => {
    const top = vp.h * (mobile ? 0.3 : 0.28);
    const bottom = vp.h - (mobile ? 64 : 78);
    const ry = Math.max(80, Math.min(cy - top, bottom - cy) - 18);
    const rx = Math.max(100, Math.min(vp.w / 2 - (mobile ? 22 : 40), ry * 3));
    const n = skillGroups.length;
    const out: Skill[] = [];
    let k = 0;
    skillGroups.forEach((grp, g) =>
      grp.items.forEach((label, i) => {
        const a = ((g + (i + 0.5) / grp.items.length) / n) * Math.PI * 2 - Math.PI / 2;
        const ring = 0.42 + (((i * 47 + g * 29) % 58) / 100);
        out.push({ label, g, i: k++, tx: cx + Math.cos(a) * rx * ring, ty: cy + Math.sin(a) * ry * ring });
      }),
    );
    return out;
  }, [vp.w, vp.h, cx, cy, mobile]);

  const total = skills.length;
  const LOGO_BIG = mobile ? 150 : 210;
  const LOGO_SMALL = mobile ? 34 : 44;
  const DISC = mobile ? 76 : 96;
  const logoScale = (1 - shrink) * (0.7 + 0.3 * ease(logoIn)) + shrink * (LOGO_SMALL / LOGO_BIG);

  const headA = 1 - range(t, 0.4, 0.5);
  const headB = range(t, 0.62, 0.72);

  return (
    <section ref={ref} id="stack" className="relative h-[560vh] scroll-mt-0 bg-paper">
      <div
        className="sticky top-0 h-screen overflow-hidden"
        onMouseMove={(e) => setMouse({ x: e.clientX, y: e.clientY })}
        onMouseLeave={() => setMouse({ x: -9999, y: -9999 })}
      >
        {/* sand backdrop spreading from the disc */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 60%, #f3ece2 0%, var(--color-sand) 45%, var(--color-sand-deep) 100%)",
            clipPath: `circle(${sand * 150}vmax at 50% ${(cy / vp.h) * 100}%)`,
          }}
        />

        {/* radial rays */}
        <svg className="pointer-events-none absolute inset-0 h-full w-full" style={{ opacity: sand * 0.9 }}>
          {Array.from({ length: 72 }, (_, i) => {
            const a = (i / 72) * Math.PI * 2;
            const len = Math.max(vp.w, vp.h) * (0.4 + ((i * 37) % 10) / 12);
            return (
              <line
                key={i}
                x1={cx}
                y1={cy}
                x2={cx + Math.cos(a) * len * sand}
                y2={cy + Math.sin(a) * len * sand}
                stroke="#fff"
                strokeOpacity={0.5}
                strokeWidth={0.6}
              />
            );
          })}
        </svg>

        {/* headings */}
        <div className="pointer-events-none absolute inset-x-0 top-[13vh] z-30 px-6 text-center">
          <div style={{ opacity: headA, transform: `translateY(${(1 - headA) * -20}px)` }}>
            <p className="font-mono text-[10px] tracking-[0.18em] text-muted">04 / FROM PRODUCTS TO PLATFORM</p>
            <h2 className="mt-4 text-[clamp(2rem,5vw,4.25rem)] font-normal leading-[1.02] tracking-[-0.035em] text-ink">
              Every product I've shipped,
              <br />
              <span className="text-muted">one platform underneath.</span>
            </h2>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-[11vh] z-30 px-6 text-center">
          <div style={{ opacity: headB, transform: `translateY(${(1 - headB) * 24}px)` }}>
            <h2 className="text-[clamp(2rem,4.6vw,4rem)] font-normal leading-[1.05] tracking-[-0.035em] text-ink">
              Connected to what I already run
            </h2>
            <p className="mt-3 text-sm text-ink/60">
              {total} technologies across {skillGroups.length} domains — hover an icon to trace its domain
            </p>
          </div>
        </div>

        {/* card wall -> stack */}
        <div className="pointer-events-none absolute inset-0 z-10" style={{ perspective: "1400px" }}>
          {cards.map((c) => {
            const a = easeInOut(range(t, 0.06 + c.delay, 0.36 + c.delay * 0.4));
            const isData = c.dataIndex >= 0;
            const fade = isData ? 1 - range(t, 0.33, 0.39) : 1 - range(t, 0.26, 0.36);
            const stackY = (c.layer - 1) * 26;
            const x = c.x * wallScale * (1 - a);
            const y = c.y * wallScale * (1 - a) + stackY * a;
            const bg =
              c.variant === "ember" ? "var(--color-ember)"
              : c.variant === "ink" ? "var(--color-ink)"
              : "#fff";
            return (
              <div
                key={c.i}
                className="absolute rounded-xl border border-black/[0.06] p-3"
                style={{
                  left: cx - CARD_W / 2,
                  top: cy + 30 - CARD_H / 2,
                  width: CARD_W,
                  height: CARD_H,
                  background: bg,
                  zIndex: isData ? 20 + c.layer : 10 + c.layer,
                  opacity: Math.max(0, fade),
                  transform: `translate3d(${x}px, ${y - 30 * a}px, 0) rotateX(${a * 52}deg) rotateZ(${a * -38}deg) scale(${wallScale * (1 - a * 0.25)})`,
                  boxShadow: `0 ${10 + a * 20}px ${30 + a * 20}px -14px rgba(64,38,20,${0.18 + a * 0.12})`,
                }}
              >
                {isData ? <DataCard index={c.dataIndex} variant={c.variant} /> : <EmptyCard seed={c.i} />}
              </div>
            );
          })}
        </div>

        {/* lines to skills */}
        <svg className="pointer-events-none absolute inset-0 z-20 h-full w-full">
          {skills.map((s) => {
            const p = ease(range(burst, (s.i / total) * 0.5, (s.i / total) * 0.5 + 0.5));
            const x = cx + (s.tx - cx) * p;
            const y = cy + (s.ty - cy) * p;
            const near = interactive ? Math.max(0, 1 - Math.hypot(s.tx - mouse.x, s.ty - mouse.y) / 200) : 0;
            const active = hoverGroup === s.g;
            const dim = hoverGroup !== null && !active;
            return (
              <line
                key={s.label}
                x1={cx}
                y1={cy}
                x2={x}
                y2={y}
                stroke={active ? "var(--color-ember)" : "#fff"}
                strokeOpacity={p * (dim ? 0.25 : active ? 0.85 : 0.75 + near * 0.25)}
                strokeWidth={active ? 1.4 : 0.9 + near * 1.2}
                style={{ transition: "stroke 250ms, stroke-opacity 250ms" }}
              />
            );
          })}
        </svg>

        {/* skill icon chips */}
        <div className="absolute inset-0 z-30">
          {skills.map((s) => {
            const p = ease(range(burst, (s.i / total) * 0.5, (s.i / total) * 0.5 + 0.5));
            if (p <= 0) return null;
            const dx = s.tx - mouse.x;
            const dy = s.ty - mouse.y;
            const d = Math.hypot(dx, dy) || 1;
            const push = interactive ? Math.max(0, 1 - d / 150) * 12 : 0;
            const x = clamp(cx + (s.tx - cx) * p + (dx / d) * push, 18, vp.w - 18);
            const y = cy + (s.ty - cy) * p + (dy / d) * push;
            const active = hoverGroup === s.g;
            const dim = hoverGroup !== null && !active;
            const Icon = iconFor(s.label);
            const size = mobile ? 26 : 32;
            // label goes to the side with room, so it never leaves the screen
            const labelW = s.label.length * 6.6 + 20;
            const right = x + size / 2 + 8 + labelW < vp.w - 10;
            return (
              <div
                key={s.label}
                className="absolute"
                style={{ left: x, top: y, transform: `translate(-50%,-50%) scale(${0.3 + 0.7 * p})`, opacity: p }}
              >
                <button
                  type="button"
                  aria-label={s.label}
                  onMouseEnter={() => setHoverGroup(s.g)}
                  onMouseLeave={() => setHoverGroup(null)}
                  onFocus={() => setHoverGroup(s.g)}
                  onBlur={() => setHoverGroup(null)}
                  className="flex items-center justify-center rounded-lg border bg-white shadow-[0_1px_3px_rgba(64,38,20,0.15)] transition-[transform,opacity,border-color,background-color] duration-200 focus-visible:outline-2 focus-visible:outline-ember"
                  style={{
                    width: size,
                    height: size,
                    borderColor: active ? "var(--color-ember)" : "rgba(0,0,0,0.06)",
                    background: active ? "var(--color-ink)" : "#fff",
                    opacity: dim ? 0.35 : 1,
                    transform: `scale(${active ? 1.12 : 1})`,
                  }}
                >
                  <Icon size={mobile ? 13 : 15} strokeWidth={1.75} color={active ? "#fff" : "var(--color-ink)"} />
                </button>
                <span
                  className="pointer-events-none absolute top-1/2 whitespace-nowrap rounded-full bg-ink px-2.5 py-1 text-[10px] text-white transition-all duration-200"
                  style={{
                    [right ? "left" : "right"]: size + 6,
                    transform: `translateY(-50%) translateX(${active ? 0 : right ? -6 : 6}px)`,
                    opacity: active ? 1 : 0,
                  }}
                >
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* white disc + logo mark */}
        <div
          className="pointer-events-none absolute z-40 rounded-full bg-white"
          style={{
            left: cx - DISC / 2,
            top: cy - DISC / 2,
            width: DISC,
            height: DISC,
            transform: `scale(${ease(range(t, 0.5, 0.58))})`,
            boxShadow: "0 0 0 10px rgba(255,255,255,0.35), 0 0 70px 20px rgba(255,255,255,0.85), 0 12px 40px -10px rgba(64,38,20,0.35)",
          }}
        />
        <div
          className="pointer-events-none absolute z-50"
          style={{
            left: cx - LOGO_BIG / 2,
            top: cy - LOGO_BIG / 2,
            opacity: logoIn,
            transform: `scale(${logoScale}) rotate(${(1 - ease(logoIn)) * -12}deg)`,
          }}
        >
          <Logo size={LOGO_BIG} color="var(--color-ink)" />
        </div>
        <p
          className="pointer-events-none absolute inset-x-0 z-40 text-center font-mono text-[10px] tracking-[0.2em] text-muted"
          style={{ top: cy + LOGO_BIG / 2 + 20, opacity: logoIn * (1 - shrink) }}
        >
          BACKEND · FULL-STACK · PLATFORM
        </p>

        {/* domain legend */}
        <div
          className="absolute inset-x-0 bottom-5 z-40 flex gap-2 overflow-x-auto px-5 sm:flex-wrap sm:justify-center"
          style={{ opacity: headB, pointerEvents: headB > 0.9 ? "auto" : "none" }}
        >
          {skillGroups.map((g, i) => (
            <button
              key={g.title}
              type="button"
              onMouseEnter={() => setHoverGroup(i)}
              onMouseLeave={() => setHoverGroup(null)}
              onFocus={() => setHoverGroup(i)}
              onBlur={() => setHoverGroup(null)}
              className="shrink-0 rounded-full border px-3 py-1.5 text-[11px] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-ember"
              style={{
                borderColor: hoverGroup === i ? "var(--color-ink)" : "rgba(22,20,15,0.12)",
                background: hoverGroup === i ? "var(--color-ink)" : "rgba(255,255,255,0.65)",
                color: hoverGroup === i ? "#fff" : "var(--color-ink)",
              }}
            >
              {g.title}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
