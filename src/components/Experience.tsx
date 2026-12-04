import { awards, roles } from "./constants";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 bg-ink px-5 py-24 text-white sm:px-8 sm:py-32 md:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="02 / EXPERIENCE"
          dark
          title={
            <>
              Growing through
              <br />
              engineering.
            </>
          }
          description="3 years of fintech lending experience across backend, full-stack and platform engineering — from research and system design through development, testing, deployment and organization-wide rollout."
        />

        <div className="mt-20 border-t border-white/10">
          <div className="grid gap-8 border-b border-white/10 py-10 md:grid-cols-[180px_1fr_260px]">
            <div>
              <p className="font-mono text-xs tracking-[0.12em] text-white/50">
                15 NOV 2023
              </p>
              <p className="mt-2 text-xs text-white/30">CAREER START</p>
            </div>

            <div>
              <p className="text-xs tracking-[0.14em] text-white/40">
                CRAFT SILICON FINTECH · BENGALURU
              </p>

              <h3 className="mt-3 text-2xl tracking-[-0.025em] sm:text-3xl">
                Software Development Engineer
              </h3>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-white/55">
                Designed and delivered the company's SSO & application access
                portal, an internal package registry for five ecosystems, and an
                event-driven observability platform now integrated across all
                organizational applications. Primarily Go and React, with
                production Java/Spring Boot, React Native, Kafka and KYC /
                credit-bureau integrations.
              </p>
            </div>

            <div className="md:text-right">
              <div className="space-y-4">
                {roles.map((r, i) => (
                  <div key={r.title} className="relative border-l border-white/10 pl-4 md:border-l-0 md:border-r md:pl-0 md:pr-4">
                    <span className={`absolute top-1.5 h-2 w-2 rounded-full -left-1 md:left-auto md:-right-1 ${i === 0 ? "bg-ember shadow-[0_0_12px_#e4572e]" : "bg-white/25"}`} />
                    <p className="font-mono text-[10px] tracking-[0.12em] text-white/35">{r.period}</p>
                    <p className={`mt-1 text-xs ${i === 0 ? "text-white" : "text-white/55"}`}>{r.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            "Backend & distributed systems",
            "Identity & security",
            "Platform & developer tooling",
            "Lending products & mobile",
          ].map((item, index) => (
            <div
              key={item}
              className="rounded-xl border border-white/10 bg-white/[0.025] p-6"
            >
              <span className="font-mono text-[10px] text-ember">0{index + 1}</span>

              <p className="mt-12 text-sm text-white/75">{item}</p>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-white/35">AWARDS & CERTIFICATIONS</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {awards.map((a) => (
              <div key={a} className="rounded-xl border border-white/10 bg-gradient-to-br from-ember/10 to-transparent p-6 text-sm leading-6 text-white/70 transition-colors hover:border-ember/50">
                {a}
              </div>
            ))}
          </div>
          <p className="mt-8 text-xs text-white/40">B.Tech, Computer Science & Engineering — JNTU Gurajada, Vizianagaram · 2023</p>
        </div>
      </div>
    </section>
  );
}
