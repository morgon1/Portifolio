"use client";

import { ArrowUpRight, List, X } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

export function FloatingNav() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  return (
    <>
      <header className="fixed left-0 right-0 top-5 z-50 flex justify-center px-4">
        <nav
          aria-label="Primary"
          className="flex w-full max-w-4xl items-center justify-between rounded-full border border-[color:var(--color-line)] bg-[color:var(--color-surface-elevated)]/80 px-4 py-2.5 shadow-[0_8px_32px_color-mix(in_srgb,var(--color-ink)_6%,transparent)] backdrop-blur-xl"
        >
          <Link
            href="#"
            className="pl-2 text-sm font-semibold tracking-tight text-[color:var(--color-ink)]"
          >
            C.Morgon
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-full px-3.5 py-1.5 text-sm text-[color:var(--color-ink-muted)] transition-colors duration-300 hover:bg-[color:var(--color-accent-soft)] hover:text-[color:var(--color-ink)]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Link
              href="#contact"
              className="group hidden items-center gap-2 rounded-full bg-[color:var(--color-ink)] px-4 py-2 text-sm font-medium text-[color:var(--color-surface)] transition-transform duration-300 active:scale-[0.98] sm:inline-flex"
            >
              Start a project
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-px">
                <ArrowUpRight size={14} weight="bold" />
              </span>
            </Link>

            <button
              type="button"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--color-line)] lg:hidden"
            >
              {open ? <X size={18} /> : <List size={18} />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-[color:var(--color-surface)]/90 backdrop-blur-2xl lg:hidden"
          >
            <motion.ul
              initial={reduce ? false : "hidden"}
              animate="visible"
              exit="hidden"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.08 } },
              }}
              className="flex min-h-[100dvh] flex-col justify-center gap-2 px-8"
            >
              {links.map((link) => (
                <motion.li
                  key={link.href}
                  variants={{
                    hidden: { opacity: 0, y: 24 },
                    visible: { opacity: 1, y: 0 },
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 text-4xl font-semibold tracking-tight"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
