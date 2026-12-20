"use client";

import Image from "next/image";
import { useLanguage } from "@/components/LanguageProvider";

export function EngineeringSection() {
  const { content } = useLanguage();
  const { engineering } = content;

  return (
    <section id="muhendislik" className="relative border-y border-border bg-section-alt py-16 sm:py-20">
      <div className="section-shell">
        <div className="mb-10 grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <p className="section-label">{engineering.label}</p>
            <h2 className="mt-4 text-3xl font-black leading-tight text-foreground sm:text-4xl">{engineering.title}</h2>
          </div>
          <div className="max-w-xl">
            <p className="text-base leading-7 text-muted">{engineering.description}</p>
            <a
              href={engineering.storeLink.href}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex h-11 items-center justify-center rounded-full border border-border-strong bg-accent-soft px-5 text-xs font-black uppercase tracking-[0.12em] text-accent transition hover:-translate-y-0.5"
            >
              {engineering.storeLink.label} →
            </a>
          </div>
        </div>

        <div className="grid gap-px overflow-hidden rounded-[1.25rem] border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {engineering.items.map((item) => (
            <article key={item.title} className="flex flex-col bg-background p-5">
              <div className="flex items-center gap-3">
                {item.logoSrc ? (
                  <Image
                    src={item.logoSrc}
                    alt=""
                    width={40}
                    height={40}
                    className="size-10 rounded-xl border border-border bg-white object-contain"
                  />
                ) : (
                  <span className="grid size-10 place-items-center rounded-xl border border-border bg-surface text-sm font-black text-accent">
                    {item.title.slice(0, 2)}
                  </span>
                )}
                <div className="min-w-0">
                  <h3 className="font-black text-foreground">{item.title}</h3>
                  <p className="text-xs font-semibold text-muted">{item.category}</p>
                </div>
              </div>
              <p className="mt-3 flex-1 text-sm leading-6 text-muted">{item.description}</p>
              {item.links?.length ? (
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
                  {item.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-bold text-accent transition hover:text-accent-strong"
                    >
                      {link.label} →
                    </a>
                  ))}
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
