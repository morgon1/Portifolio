import { Reveal } from "@/components/Reveal";
import { capabilities } from "@/lib/content";

export function Capabilities() {
  return (
    <section className="border-t border-[color:var(--color-line)] bg-[color:var(--color-surface-elevated)] py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-4">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-4">
            <h2 className="text-3xl font-semibold tracking-tighter md:text-4xl">
              What I do on a typical engagement
            </h2>
          </Reveal>

          <div className="grid gap-px bg-[color:var(--color-line)] md:col-span-8 md:grid-cols-2">
            {capabilities.map((item, index) => (
              <Reveal
                key={item.title}
                delay={index * 0.05}
                className="bg-[color:var(--color-surface-elevated)] p-8"
              >
                <h3 className="text-lg font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[color:var(--color-ink-muted)]">
                  {item.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
