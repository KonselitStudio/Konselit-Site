"use client";

import { useLanguage } from "@/components/LanguageProvider";

export function AboutSection() {
  const { content } = useLanguage();
  const { about } = content;

  return (
    <section id="hakkimizda" className="section-padding relative">
      <div className="section-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <h2 className="section-title">{about.title}</h2>
        <div className="space-y-5 text-lg leading-8 text-muted">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>

      <div className="section-shell mt-14">
        <div className="grid gap-px overflow-hidden rounded-[1.5rem] border border-border bg-border sm:grid-cols-3">
          {about.stats.map((stat) => (
            <div key={stat.label} className="bg-background p-7">
              <p className="text-5xl font-black text-foreground">{stat.value}</p>
              <p className="mt-2 text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="section-shell mt-14">
        <h3 className="text-lg font-bold text-foreground">{about.foundersTitle}</h3>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {about.founders.map((person) => (
            <article
              key={person.name}
              className="surface-border flex flex-wrap items-center justify-between gap-4 rounded-[1.25rem] p-6"
            >
              <div>
                <p className="text-2xl font-black text-foreground">{person.name}</p>
                <p className="mt-1 text-muted">{person.role}</p>
              </div>
              {person.linkedinUrl ? (
                <a
                  href={person.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center justify-center rounded-full border border-border bg-surface px-5 text-sm font-bold text-foreground transition hover:-translate-y-0.5 hover:border-border-strong"
                >
                  LinkedIn
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
