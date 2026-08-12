import Link from "next/link";
import { profile } from "@/lib/content";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[color:var(--color-line)] py-10">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-lg font-semibold tracking-tight">{profile.name}</p>
          <p className="mt-1 text-sm text-[color:var(--color-ink-muted)]">
            {profile.role}
          </p>
        </div>

        <ul className="flex flex-wrap gap-4 text-sm text-[color:var(--color-ink-muted)]">
          <li>
            <Link href={profile.social.github} className="hover:text-[color:var(--color-ink)]">
              GitHub
            </Link>
          </li>
          <li>
            <Link
              href={profile.social.linkedin}
              className="hover:text-[color:var(--color-ink)]"
            >
              LinkedIn
            </Link>
          </li>
          <li>
            <Link
              href={profile.social.dribbble}
              className="hover:text-[color:var(--color-ink)]"
            >
              Dribbble
            </Link>
          </li>
        </ul>

        <p className="text-sm text-[color:var(--color-ink-muted)]">
          © {year} {profile.name}
        </p>
      </div>
    </footer>
  );
}
