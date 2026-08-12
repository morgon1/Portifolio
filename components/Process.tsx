import { Reveal } from "@/components/Reveal";
import { process, testimonial } from "@/lib/content";

export function Process() {
  return (
    <section id="process" className="border-t border-[color:var(--color-line)] py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-4">
        <Reveal>
          <h2 className="max-w-[16ch] text-3xl font-semibold tracking-tighter md:text-5xl">
            How projects move from brief to production
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-4">
          {process.map((item, index) => (
            <Reveal key={item.step} delay={index * 0.07}>
              <article className="flex h-full flex-col rounded-[1.25rem] border border-[color:var(--color-line)] bg-[color:var(--color-surface-elevated)] p-6">
                <h3 className="text-lg font-semibold">{item.step}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[color:var(--color-ink-muted)]">
                  {item.detail}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16">
          <figure className="rounded-[1.5rem] border border-[color:var(--color-line)] bg-[color:var(--color-accent-soft)] p-8 md:p-10">
            <blockquote className="max-w-[48ch] text-xl font-medium leading-snug tracking-tight md:text-2xl">
              &ldquo;{testimonial.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-6 text-sm text-[color:var(--color-ink-muted)]">
              {testimonial.name} - {testimonial.role}, {testimonial.company}
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
