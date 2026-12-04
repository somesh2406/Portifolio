import { ArrowUp, ArrowUpRight } from "lucide-react";
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "./constants";
import Globe from "./Globe";

const links = [
  { label: "LinkedIn", href: LINKEDIN_URL, external: true },
  { label: "GitHub", href: GITHUB_URL, external: true },
  { label: "Email me", href: `mailto:${EMAIL}`, external: false },
];

export default function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden bg-paper text-ink">
      <div className="relative z-10 mx-auto max-w-7xl px-5 pt-24 sm:px-8 sm:pt-32 md:px-12">
        <p className="font-mono text-[10px] tracking-[0.18em] text-muted">07 / CONTACT</p>

        <h2 className="mt-8 max-w-5xl text-5xl font-normal leading-[0.95] tracking-[-0.045em] sm:text-7xl md:text-8xl">
          Let's build
          <br />
          something <span className="text-ember">useful.</span>
        </h2>

        <p className="mt-8 max-w-xl text-base leading-7 text-muted">
          Open to software engineering opportunities, interesting technical problems and collaborations
          across backend, platform and full-stack work.
        </p>

        <div className="mt-12 flex flex-wrap gap-3">
          {links.map((l, i) => (
            <a
              key={l.label}
              href={l.href}
              {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}
              className={[
                "group flex items-center gap-6 rounded-full px-6 py-3.5 text-sm font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember active:scale-[0.98]",
                i === 2 ?
                  "bg-ember text-white hover:bg-ink"
                : "border border-ink/15 text-ink hover:border-ink hover:bg-ink hover:text-white",
              ].join(" ")}
            >
              {l.label}
              <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          ))}
        </div>

        <div className="mt-20 flex items-end justify-between border-t border-line pt-6">
          <span className="font-mono text-[10px] tracking-[0.15em] text-muted">© 2026 SOMESWARA RAO GORLE</span>
          <button
            type="button"
            onClick={() => document.getElementById("home")?.scrollIntoView({ behavior: "smooth" })}
            className="flex items-center gap-2 font-mono text-[10px] tracking-[0.15em] text-muted transition-colors hover:text-ember focus-visible:outline-2 focus-visible:outline-ember"
          >
            BACK TO TOP
            <ArrowUp size={12} />
          </button>
        </div>
      </div>

      <Globe />
    </section>
  );
}
