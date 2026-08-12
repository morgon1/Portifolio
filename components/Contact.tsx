"use client";

import { PaperPlaneTilt } from "@phosphor-icons/react";
import { FormEvent, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { profile } from "@/lib/content";

type FormState = "idle" | "loading" | "success" | "error";

export function Contact() {
  const [state, setState] = useState<FormState>("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("loading");

    window.setTimeout(() => {
      setState("success");
    }, 900);
  }

  return (
    <section id="contact" className="mx-auto max-w-[1400px] px-4 py-24 md:py-32">
      <div className="grid gap-12 rounded-[2rem] border border-[color:var(--color-line)] bg-[color:var(--color-surface-elevated)] p-8 md:grid-cols-2 md:p-12">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-tighter md:text-5xl">
            Start a project
          </h2>
          <p className="mt-4 max-w-[36ch] text-sm leading-relaxed text-[color:var(--color-ink-muted)]">
            Tell me about the product, timeline, and what success looks like. I
            reply within two business days.
          </p>
          <dl className="mt-8 space-y-4 text-sm">
            <div>
              <dt className="text-[color:var(--color-ink-muted)]">Email</dt>
              <dd className="mt-1 font-medium">{profile.email}</dd>
            </div>
            <div>
              <dt className="text-[color:var(--color-ink-muted)]">Availability</dt>
              <dd className="mt-1 font-medium">{profile.availability}</dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={0.08}>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium">
                Name
              </label>
              <input
                id="name"
                name="name"
                required
                className="w-full rounded-xl border border-[color:var(--color-line)] bg-[color:var(--color-surface)] px-4 py-3 text-sm outline-none transition-shadow duration-300 focus:ring-2 focus:ring-[color:var(--color-accent)]/30"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full rounded-xl border border-[color:var(--color-line)] bg-[color:var(--color-surface)] px-4 py-3 text-sm outline-none transition-shadow duration-300 focus:ring-2 focus:ring-[color:var(--color-accent)]/30"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium">
                Project details
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                className="w-full resize-none rounded-xl border border-[color:var(--color-line)] bg-[color:var(--color-surface)] px-4 py-3 text-sm outline-none transition-shadow duration-300 focus:ring-2 focus:ring-[color:var(--color-accent)]/30"
              />
            </div>

            {state === "error" && (
              <p className="text-sm text-red-600" role="alert">
                Something went wrong. Try again or email me directly.
              </p>
            )}

            {state === "success" ? (
              <p className="rounded-xl bg-[color:var(--color-accent-soft)] px-4 py-3 text-sm font-medium text-[color:var(--color-accent)]">
                Message received. I will get back to you soon.
              </p>
            ) : (
              <button
                type="submit"
                disabled={state === "loading"}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[color:var(--color-ink)] px-5 py-3 text-sm font-medium text-[color:var(--color-surface)] transition-transform duration-300 active:scale-[0.98] disabled:opacity-70 sm:w-auto"
              >
                {state === "loading" ? "Sending..." : "Send message"}
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
                  <PaperPlaneTilt size={15} weight="bold" />
                </span>
              </button>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
