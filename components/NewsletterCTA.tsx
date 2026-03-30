"use client";

function WaveTop() {
  return (
    <svg
      className="absolute left-0 right-0 top-0 h-12 w-full -translate-y-[99%] text-cream"
      preserveAspectRatio="none"
      viewBox="0 0 1440 48"
      fill="currentColor"
      aria-hidden
    >
      <path d="M0 48V20c120 20 240 20 360 8s240-28 360-28 240 16 360 28 240 12 360-8v28H0z" />
    </svg>
  );
}

export default function NewsletterCTA() {
  return (
    <section className="relative bg-sage py-20 sm:py-24">
      <WaveTop />
      <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 className="font-serif text-3xl font-semibold text-white sm:text-4xl">
          Stay Connected. Take Action.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/95">
          Join thousands of supporters receiving our eNews and alerts.
        </p>
        <form
          className="mx-auto mt-10 flex max-w-lg flex-col gap-3 sm:flex-row sm:items-stretch"
          onSubmit={(e) => e.preventDefault()}
        >
          <label htmlFor="email-cta" className="sr-only">
            Email address
          </label>
          <input
            id="email-cta"
            name="email"
            type="email"
            placeholder="Your email address"
            autoComplete="email"
            className="min-h-[48px] flex-1 rounded-md border-0 px-4 text-charcoal shadow-inner placeholder:text-charcoal/50 focus:outline-none focus:ring-2 focus:ring-white/80"
          />
          <button
            type="submit"
            className="min-h-[48px] rounded-md bg-forest px-8 text-sm font-semibold text-white transition hover:brightness-110"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
