import { ArrowUpRight } from "lucide-react";
import type { Project } from "./constants";

export default function ProjectCard({ number, project }: { number: string; project: Project }) {
  const { category, title, stack, points, color } = project;
  return (
    <article
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white/25 sm:p-8"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: `radial-gradient(420px circle at var(--mx) var(--my), ${color}33, transparent 60%)` }}
      />
      <div className="relative flex items-start justify-between">
        <span className="text-[10px] font-semibold tracking-[0.16em] text-white/40">
          {number} / <span style={{ color }}>{category}</span>
        </span>
        <ArrowUpRight size={18} className="text-white/40 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
      </div>
      <h3 className="relative mt-8 text-2xl tracking-[-0.05em] sm:text-3xl">{title}</h3>
      <ul className="relative mt-6 space-y-3">
        {points.map((pt) => (
          <li key={pt} className="flex gap-3 text-[13px] leading-6 text-white/55">
            <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full" style={{ background: color }} />
            {pt}
          </li>
        ))}
      </ul>
      <div className="relative mt-8 flex flex-wrap gap-2">
        {stack.map((t) => (
          <span key={t} className="rounded-full bg-white/[0.07] px-3 py-1.5 text-[10px] tracking-wide text-white/65">{t}</span>
        ))}
      </div>
      <div className="absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 transition-transform duration-700 group-hover:scale-x-100" style={{ background: `linear-gradient(90deg, ${color}, transparent)` }} />
    </article>
  );
}
