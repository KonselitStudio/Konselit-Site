"use client";

import Image from "next/image";
import { useLanguage } from "@/components/LanguageProvider";
import type { SiteContent } from "@/content";

type Project = SiteContent["projects"][number];

export function ProjectsSection() {
  const { content } = useLanguage();
  const { projects, moreApps } = content;

  return (
    <section id="projeler" className="section-padding relative overflow-hidden bg-section-alt">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border-strong to-transparent" />
      <div className="section-shell">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="section-label">{content.projectsSection.label}</p>
            <h2 className="mt-4 text-4xl font-black leading-tight text-foreground sm:text-5xl lg:text-6xl">
              {content.projectsSection.title}
            </h2>
          </div>
          <p className="max-w-md text-base leading-7 text-muted">{content.projectsSection.description}</p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <AppCard key={project.title} project={project} wide={index === 0} privacyLabel={content.projectsSection.privacyLabel} />
          ))}
        </div>

        <div className="mt-14">
          <h3 className="text-lg font-black text-foreground">{moreApps.title}</h3>
          <div className="mt-5 flex flex-wrap gap-3">
            {moreApps.items.map((item) => (
              <div
                key={item.title}
                className="flex items-center gap-3 rounded-full border border-border bg-surface py-2 pl-2 pr-5"
              >
                {item.logoSrc ? (
                  <Image
                    src={item.logoSrc}
                    alt=""
                    width={40}
                    height={40}
                    className="size-10 rounded-full object-cover"
                  />
                ) : null}
                <div className="leading-tight">
                  <p className="text-sm font-bold text-foreground">{item.title}</p>
                  <p className="text-xs text-muted">{item.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function AppCard({ project, wide, privacyLabel }: { project: Project; wide: boolean; privacyLabel: string }) {
  const storeLinks = [
    project.playStoreUrl ? { label: "Google Play", href: project.playStoreUrl } : null,
    project.appStoreUrl ? { label: "App Store", href: project.appStoreUrl } : null,
  ].filter(Boolean) as Array<{ label: string; href: string }>;

  return (
    <article
      className={`surface-border group flex flex-col overflow-hidden rounded-[1.5rem] transition duration-300 hover:-translate-y-1 hover:border-border-strong hover:shadow-card-hover ${
        wide ? "md:col-span-2" : ""
      }`}
    >
      <div className="relative aspect-[1024/500] overflow-hidden border-b border-border">
        {project.featureSrc ? (
          <Image
            src={project.featureSrc}
            alt={project.title}
            fill
            sizes={wide ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"}
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className={`project-tone-${project.tone} grid h-full place-items-center`}>
            {project.logoSrc ? (
              <Image
                src={project.logoSrc}
                alt=""
                width={112}
                height={112}
                className="size-28 rounded-[1.6rem] object-cover shadow-card"
              />
            ) : null}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-4">
          {project.logoSrc ? (
            <Image
              src={project.logoSrc}
              alt={`${project.title} logo`}
              width={56}
              height={56}
              className="size-14 rounded-2xl border border-border object-cover shadow-card"
            />
          ) : null}
          <div className="min-w-0 flex-1">
            <h3 className="text-2xl font-black text-foreground">{project.title}</h3>
            <p className="text-sm font-semibold text-muted">{project.category}</p>
          </div>
          {project.downloads ? (
            <span className="rounded-full border border-border-strong bg-accent-soft px-3 py-1 text-sm font-black text-accent">
              {project.downloads}
            </span>
          ) : null}
        </div>

        <p className="mt-4 flex-1 leading-7 text-muted">{project.description}</p>

        {storeLinks.length > 0 ? (
          <div className="mt-6 flex flex-wrap gap-3">
            {storeLinks.map((link, index) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                lang="en"
                className={`inline-flex h-11 items-center justify-center rounded-full px-5 text-xs font-black uppercase tracking-[0.12em] transition duration-300 hover:-translate-y-0.5 ${
                  index === 0
                    ? "bg-accent text-accent-fg shadow-glow hover:bg-accent-strong"
                    : "border border-border bg-surface text-foreground hover:border-border-strong hover:text-accent"
                }`}
              >
                {link.label}
              </a>
            ))}
            {project.privacyUrl ? (
              <a
                href={project.privacyUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center px-2 text-xs font-bold text-muted transition hover:text-accent"
              >
                {privacyLabel}
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}
