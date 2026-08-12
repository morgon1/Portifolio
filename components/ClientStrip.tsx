import { Reveal } from "@/components/Reveal";
import { clients } from "@/lib/content";

function ClientMark({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[color:var(--color-line)] bg-[color:var(--color-surface-elevated)]">
      <svg
        viewBox="0 0 40 40"
        aria-hidden="true"
        className="h-8 w-8 text-[color:var(--color-ink-muted)]"
      >
        <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <text
          x="20"
          y="24"
          textAnchor="middle"
          fontSize="11"
          fontWeight="600"
          fill="currentColor"
          fontFamily="system-ui, sans-serif"
        >
          {initials}
        </text>
      </svg>
      <span className="sr-only">{name}</span>
    </div>
  );
}

export function ClientStrip() {
  return (
    <section aria-label="Selected clients" className="border-y border-[color:var(--color-line)] py-10">
      <div className="mx-auto max-w-[1400px] px-4">
        <Reveal>
          <p className="mb-6 text-sm text-[color:var(--color-ink-muted)]">
            Teams I have shipped with
          </p>
        </Reveal>
        <div className="flex flex-wrap items-center gap-4 md:gap-6">
          {clients.map((client, index) => (
            <Reveal key={client.slug} delay={index * 0.05}>
              <ClientMark name={client.name} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
