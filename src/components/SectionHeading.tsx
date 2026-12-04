import type React from "react";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  dark = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  dark?: boolean;
}) {
  return (
    <div className="grid gap-6 md:grid-cols-[0.8fr_2fr] md:gap-12">
      <div
        className={[
          "font-mono text-[10px] tracking-[0.18em]",
          dark ? "text-ember/90" : "text-ember",
        ].join(" ")}
      >
        {eyebrow}
      </div>

      <div>
        <h2
          className={[
            "font-normal text-4xl leading-[1] tracking-[-0.035em] sm:text-5xl md:text-6xl",
            dark ? "text-white" : "text-ink",
          ].join(" ")}
        >
          {title}
        </h2>

        {description && (
          <p
            className={[
              "mt-6 max-w-2xl text-sm leading-7 sm:text-base",
              dark ? "text-white/60" : "text-muted",
            ].join(" ")}
          >
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
