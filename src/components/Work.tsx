import { projects } from "./constants";
import ProjectCard from "./ProjectCard";
import SectionHeading from "./SectionHeading";

export default function Work() {
  return (
    <section id="work" className="scroll-mt-20 bg-[#0c0d12] px-5 py-24 text-white sm:px-8 sm:py-32 md:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="03 / SELECTED WORK"
          dark
          title={<>Systems I've designed<br />and shipped.</>}
          description="Platform engineering and lending product work at Craft Silicon Fintech — owned from research and system design through rollout."
        />
        <div className="mt-20 grid gap-5 md:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} number={String(i + 1).padStart(2, "0")} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
