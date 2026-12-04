import { ArrowUpRight } from "lucide-react";
import type { Project } from "./constants";

export default function ProjectCard({ number, project }: { number: string; project: Project }) {
  const { category, title, stack, points } = project;
  return (
    <article
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-ember/50 sm:p-8"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "radial-gradient(420px circle at var(--mx) var(--my), rgba(228,87,46,0.16), transparent 60%)" }}
      />
      <div className="relative flex items-start justify-between">
        <span className="font-mono text-[10px] tracking-[0.16em] text-white/45">
          {number} / <span className="text-ember">{category}</span>
        </span>
        <ArrowUpRight size={18} className="text-white/40 transition-[transform,color] duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-ember" />
      </div>
      <h3 className="relative mt-8 text-2xl font-normal tracking-[-0.03em] text-white sm:text-3xl">{title}</h3>
      <ul className="relative mt-6 space-y-3">
        {points.map((pt) => (
          <li key={pt} className="flex gap-3 text-sm leading-6 text-white/60">
            <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-ember" />
            {pt}
          </li>
        ))}
      </ul>
      <div className="relative mt-8 flex flex-wrap gap-2">
        {stack.map((t) => (
          <span key={t} className="rounded-full border border-white/10 px-3 py-1.5 text-[11px] text-white/70">{t}</span>
        ))}
      </div>
      <div className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-ember transition-transform duration-700 group-hover:scale-x-100" />
    </article>
  );
}
