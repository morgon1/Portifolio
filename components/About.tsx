import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { experience, profile } from "@/lib/content";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-[1400px] px-4 py-24 md:py-32">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <div className="sticky top-28">
            <h2 className="text-3xl font-semibold tracking-tighter md:text-5xl">
              About Christian
            </h2>
            <p className="mt-6 max-w-[42ch] text-base leading-relaxed text-[color:var(--color-ink-muted)]">
              {profile.bio}
            </p>
            <p className="mt-4 max-w-[42ch] text-base leading-relaxed text-[color:var(--color-ink-muted)]">
              Before design, I studied computer science in Campinas and spent two
              years photographing street markets. That mix still shows up in how I
              frame problems: close to the ground, allergic to decorative noise.
            </p>
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal>
            <div className="relative aspect-[16/10] overflow-hidden rounded-[1.75rem]">
              <Image
                src="https://picsum.photos/seed/christian-workspace/1200/750"
                alt="Christian Morgon workspace with sketches and monitor"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 55vw"
              />
            </div>
          </Reveal>

          <ol className="mt-10 space-y-6">
            {experience.map((item, index) => (
              <Reveal key={item.company} delay={index * 0.06}>
                <li className="grid gap-2 border-t border-[color:var(--color-line)] pt-6 md:grid-cols-[140px_1fr] md:gap-8">
                  <p className="text-sm text-[color:var(--color-ink-muted)]">
                    {item.period}
                  </p>
                  <div>
                    <p className="font-semibold">
                      {item.role}{" "}
                      <span className="text-[color:var(--color-ink-muted)]">
                        at {item.company}
                      </span>
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[color:var(--color-ink-muted)]">
                      {item.note}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
