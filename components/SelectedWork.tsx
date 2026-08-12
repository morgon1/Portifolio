"use client";

import { ArrowUpRight } from "@phosphor-icons/react";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { projects } from "@/lib/content";

const spanClasses = {
  large: "md:col-span-7 md:row-span-2",
  tall: "md:col-span-5 md:row-span-2",
  wide: "md:col-span-7",
  square: "md:col-span-5",
};

export function SelectedWork() {
  return (
    <section id="work" className="mx-auto max-w-[1400px] px-4 py-24 md:py-32">
      <Reveal>
        <h2 className="max-w-[14ch] text-3xl font-semibold tracking-tighter md:text-5xl">
          Selected work from the last three years
        </h2>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-12 md:auto-rows-[220px]">
        {projects.map((project, index) => (
          <Reveal
            key={project.id}
            delay={index * 0.06}
            className={`group ${spanClasses[project.span]}`}
          >
            <article className="flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-[color:var(--color-line)] bg-[color:var(--color-surface-elevated)]">
              <div className="relative min-h-[220px] flex-1 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--color-ink)]/55 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-5 text-white">
                  <div>
                    <p className="text-xs uppercase tracking-[0.16em] text-white/70">
                      {project.category} · {project.year}
                    </p>
                    <h3 className="mt-1 text-xl font-semibold tracking-tight md:text-2xl">
                      {project.title}
                    </h3>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-px">
                    <ArrowUpRight size={16} weight="bold" />
                  </span>
                </div>
              </div>
              <div className="border-t border-[color:var(--color-line)] p-5">
                <p className="max-w-prose text-sm leading-relaxed text-[color:var(--color-ink-muted)]">
                  {project.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full bg-[color:var(--color-accent-soft)] px-3 py-1 text-xs font-medium text-[color:var(--color-accent)]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
