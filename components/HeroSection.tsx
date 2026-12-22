"use client";

import Image from "next/image";
import { useLanguage } from "@/components/LanguageProvider";

export function HeroSection() {
  const { content } = useLanguage();
  const { hero } = content;

  return (
    <section id="anasayfa" className="relative isolate overflow-hidden pt-32 sm:pt-36 lg:pt-44">
      <div className="hero-glow absolute inset-0 -z-10" />
      <div className="absolute inset-x-0 top-0 -z-10 h-[42rem] bg-grid-soft bg-[length:42px_42px] opacity-[0.16] [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      <div className="section-shell grid items-center gap-14 pb-20 lg:grid-cols-[1.05fr_0.95fr] lg:pb-32">
        <div className="fade-up max-w-3xl">
          <h1 className="text-5xl font-black leading-[0.98] text-foreground sm:text-6xl lg:text-7xl">{hero.title}</h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-muted sm:text-xl">{hero.description}</p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href={hero.primaryButton.href}
              className="inline-flex h-14 items-center justify-center rounded-full bg-accent px-7 text-base font-bold text-accent-fg shadow-glow transition duration-300 hover:-translate-y-0.5 hover:bg-accent-strong"
            >
              {hero.primaryButton.label}
            </a>
            <a
              href={hero.secondaryButton.href}
              className="inline-flex h-14 items-center justify-center rounded-full border border-border bg-surface px-7 text-base font-bold text-foreground backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-border-strong"
            >
              {hero.secondaryButton.label}
            </a>
          </div>
        </div>

        <div className="fade-up relative" style={{ animationDelay: "120ms" }}>
          <div className="absolute -inset-6 rounded-[3rem] bg-radial-accent blur-3xl" />
          <div className="glass relative rounded-[2rem] p-6 sm:p-8">
            <div className="grid grid-cols-4 gap-3 sm:gap-5">
              {hero.visual.apps.map((app, index) => (
                <div key={app.name} className="fade-up text-center" style={{ animationDelay: `${200 + index * 60}ms` }}>
                  <Image
                    src={app.logoSrc}
                    alt={app.name}
                    width={128}
                    height={128}
                    priority
                    className="aspect-square w-full rounded-[22%] object-cover shadow-card ring-1 ring-border"
                  />
                  <p className="mt-2 truncate text-xs text-muted sm:text-sm">{app.name}</p>
                </div>
              ))}
            </div>
            <p className="mt-7 border-t border-border pt-5 text-sm font-semibold text-muted-strong">{hero.visual.caption}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
