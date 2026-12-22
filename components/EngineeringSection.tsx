"use client";

import Image from "next/image";
import { useLanguage } from "@/components/LanguageProvider";

export function EngineeringSection() {
  const { content } = useLanguage();
  const { engineering } = content;

  return (
    <section id="muhendislik" className="relative border-y border-border bg-section-alt py-16 sm:py-20">
      <div className="section-shell">
        <div className="mb-10 grid gap-6 lg:grid-cols-2 lg:items-end">
          <h2 className="text-3xl font-black leading-tight text-foreground sm:text-4xl">{engineering.title}</h2>
          <div>
            <p className="max-w-xl text-base leading-7 text-muted">{engineering.description}</p>
            <a
              href={engineering.storeLink.href}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex text-sm font-bold text-accent-ink underline-offset-4 hover:underline"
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
                    className="size-10 shrink-0 rounded-xl bg-white object-contain ring-1 ring-border"
                  />
                ) : null}
                <div className="min-w-0">
                  <h3 className="font-bold text-foreground">{item.title}</h3>
                  <p className="text-xs text-muted">{item.category}</p>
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
                      className="text-sm font-semibold text-accent-ink underline-offset-4 hover:underline"
                    >
                      {link.label}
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
