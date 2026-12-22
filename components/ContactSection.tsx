"use client";

import { useLanguage } from "@/components/LanguageProvider";

export function ContactSection() {
  const { content } = useLanguage();
  const { contact } = content;

  return (
    <section id="iletisim" className="section-padding relative overflow-hidden">
      <div className="absolute inset-x-0 bottom-0 h-80 bg-radial-accent opacity-90" />
      <div className="section-shell relative">
        <div className="glass rounded-[2rem] p-7 sm:p-10 lg:p-14">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-3xl">
              <h2 className="text-4xl font-black leading-tight text-foreground sm:text-5xl">{contact.title}</h2>
              <p className="mt-5 text-lg leading-8 text-muted">{contact.description}</p>
            </div>

            <div className="flex flex-col gap-4 lg:items-end">
              <a
                href={contact.email.href}
                className="inline-flex h-14 items-center justify-center rounded-full bg-accent px-7 text-base font-bold text-accent-fg shadow-glow transition duration-300 hover:-translate-y-0.5 hover:bg-accent-strong"
              >
                {contact.email.label}
              </a>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-muted lg:justify-end">
                {contact.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="transition hover:text-foreground"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
