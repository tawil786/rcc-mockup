const programs = [
  {
    emoji: "🌿",
    title: "Policy & Advocacy",
    description: "We engage lawmakers and agencies to advance environmental health protections.",
  },
  {
    emoji: "🎓",
    title: "Campus Network",
    description: "Our fellowship programs empower the next generation of environmental leaders.",
  },
  {
    emoji: "🦅",
    title: "Nature & Education",
    description: "From Bird of the Week to Momentary Meditations, we connect people to nature.",
  },
];

export default function Programs() {
  return (
    <section className="border-y border-black/5 bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-serif text-3xl font-semibold text-forest sm:text-4xl">
          What We Do
        </h2>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {programs.map((p, i) => (
            <div
              key={p.title}
              className="rounded-2xl border border-transparent bg-white/80 p-8 opacity-0 shadow-sm transition-all duration-300 animate-fade-in-up hover:-translate-y-0.5 hover:border-sage/50 hover:shadow-md"
              style={{ animationDelay: `${120 + i * 80}ms` }}
            >
              <div className="text-4xl" aria-hidden>
                {p.emoji}
              </div>
              <h3 className="mt-5 font-serif text-xl font-semibold text-forest">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/85">{p.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
