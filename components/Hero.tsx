"use client";

import { ArrowUpRight } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { profile, stats } from "@/lib/content";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative mx-auto grid min-h-[100dvh] max-w-[1400px] grid-cols-1 items-end gap-10 px-4 pb-16 pt-24 md:grid-cols-12 md:gap-6 md:pb-20 md:pt-24">
      <div className="md:col-span-7 md:pb-8">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 max-w-md text-sm text-[color:var(--color-ink-muted)]"
        >
          {profile.role} · {profile.location}
        </motion.p>

        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[12ch] text-4xl font-semibold leading-[1.05] tracking-tighter md:text-6xl lg:text-7xl"
        >
          Design that ships in production.
        </motion.h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-[38ch] text-base leading-relaxed text-[color:var(--color-ink-muted)]"
        >
          {profile.tagline} I partner with product teams who need interfaces that
          hold up after launch day.
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          <Link
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full bg-[color:var(--color-accent)] px-5 py-3 text-sm font-medium text-white transition-transform duration-300 active:scale-[0.98]"
          >
            View work
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-px">
              <ArrowUpRight size={15} weight="bold" />
            </span>
          </Link>
          <Link
            href="#contact"
            className="rounded-full border border-[color:var(--color-line)] px-5 py-3 text-sm font-medium transition-colors duration-300 hover:border-[color:var(--color-accent)] hover:text-[color:var(--color-accent)]"
          >
            Start a project
          </Link>
        </motion.div>
      </div>

      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        className="md:col-span-5"
      >
        <div className="rounded-[1.75rem] bg-[color:var(--color-line)]/40 p-1.5 shadow-[0_24px_80px_color-mix(in_srgb,var(--color-ink)_10%,transparent)]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(1.75rem-0.375rem)] bg-[color:var(--color-surface-elevated)]">
            <Image
              src="https://picsum.photos/seed/christian-morgon-portrait/900/1125"
              alt="Christian Morgon at a studio desk"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[color:var(--color-ink)]/70 to-transparent p-6">
              <p className="text-sm font-medium text-white">{profile.name}</p>
              <p className="text-xs text-white/75">{profile.availability}</p>
            </div>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-3 gap-3">
          {stats.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-[color:var(--color-line)] bg-[color:var(--color-surface-elevated)] px-3 py-4"
            >
              <dt className="text-[11px] uppercase tracking-[0.14em] text-[color:var(--color-ink-muted)]">
                {item.label}
              </dt>
              <dd className="mt-1 text-2xl font-semibold tracking-tight">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </section>
  );
}
