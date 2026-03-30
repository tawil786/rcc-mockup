"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "About", href: "#" },
  { label: "Our Work", href: "#" },
  { label: "Campus Network", href: "#" },
  { label: "Events", href: "#" },
  { label: "Take Action", href: "#" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-black/5 bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-md" : "shadow-none"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex min-w-0 flex-1 justify-start">
          <Link
            href="#"
            className="truncate font-serif text-lg font-semibold tracking-tight text-forest sm:text-xl"
          >
            Rachel Carson Council
          </Link>
        </div>

        <nav
          className="hidden flex-[1.5] justify-center gap-5 md:flex md:gap-6 lg:gap-8"
          aria-label="Main"
        >
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="whitespace-nowrap text-sm font-medium text-charcoal/90 transition-colors hover:text-forest"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden flex-1 items-center justify-end gap-5 md:flex">
          <Link
            href="#"
            className="rounded-md bg-forest px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Donate
          </Link>
          <Link
            href="#"
            className="text-sm font-medium text-charcoal/90 underline-offset-4 hover:text-forest hover:underline"
          >
            Subscribe
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-forest md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Open menu</span>
          {open ? (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="border-t border-black/5 bg-white px-4 py-4 md:hidden"
        >
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-base font-medium text-charcoal"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-3 border-t border-black/10 pt-4">
              <Link
                href="#"
                className="rounded-md bg-forest py-2.5 text-center text-sm font-semibold text-white"
                onClick={() => setOpen(false)}
              >
                Donate
              </Link>
              <Link href="#" className="text-center text-sm font-medium text-forest" onClick={() => setOpen(false)}>
                Subscribe
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
