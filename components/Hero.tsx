import Image from "next/image";
import Link from "next/link";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=2400&q=80";

function LeafAccent({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M60 8C38 28 12 52 12 88c0 28 18 44 48 44s48-16 48-44c0-36-26-60-48-80z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeOpacity="0.35"
      />
      <path
        d="M60 20v100M36 48c12 8 24 8 48 0M32 72c16 10 40 10 56 0"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.25"
      />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[90vh] flex-col items-center justify-center overflow-hidden px-4 py-24 text-center sm:px-6">
      <Image
        src={HERO_IMAGE}
        alt=""
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-forest/50" aria-hidden />
      <LeafAccent className="pointer-events-none absolute -left-8 top-16 h-32 w-28 text-white/20 sm:left-4" />
      <LeafAccent className="pointer-events-none absolute -right-6 bottom-24 h-28 w-24 rotate-12 scale-x-[-1] text-white/15 sm:right-8" />

      <div className="relative z-10 mx-auto max-w-4xl">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-white/90 sm:text-sm">
          Inspired by Rachel Carson
        </p>
        <h1 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-white text-balance sm:text-4xl md:text-5xl lg:text-[3.25rem]">
          Protecting Our Planet. Inspiring the Next Generation.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)] sm:text-lg">
          The Rachel Carson Council advances environmental health, sustainability, and justice through
          science, policy, and education.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
          <Link
            href="#"
            className="inline-flex min-w-[200px] items-center justify-center rounded-md border-2 border-white bg-transparent px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Explore Our Work
          </Link>
          <Link
            href="#"
            className="inline-flex min-w-[200px] items-center justify-center rounded-md bg-sage px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:brightness-105"
          >
            Donate Today
          </Link>
        </div>
      </div>

      <a
        href="#mission"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/80 transition hover:text-white"
        aria-label="Scroll to mission"
      >
        <svg
          className="h-8 w-8 animate-bounce-subtle"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </a>
    </section>
  );
}
