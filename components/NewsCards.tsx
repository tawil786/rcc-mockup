import Image from "next/image";
import Link from "next/link";

const posts = [
  {
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
    category: "Climate",
    date: "March 12, 2026",
    headline: "California's Fossil Fuel Phaseout and the Iran Oil Shock",
    excerpt:
      "How state-level ambition meets global energy volatility—and what it means for communities on the front lines.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=80",
    category: "Campus",
    date: "February 28, 2026",
    headline: "Terrapin Voices for a Greener Future",
    excerpt:
      "Student leaders chart bold campus climate goals while building bridges across disciplines and communities.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80",
    category: "Policy",
    date: "February 14, 2026",
    headline: "Rachel Carson, Cancer, and the NIH",
    excerpt:
      "Tracing the throughline from Carson’s warnings to today’s research priorities in environmental health.",
  },
];

export default function NewsCards() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="font-serif text-3xl font-semibold text-forest sm:text-4xl">Latest from RCC</h2>
          <Link
            href="#"
            className="text-sm font-semibold text-sage transition hover:text-forest"
          >
            View All News
            <span className="ml-1" aria-hidden>
              →
            </span>
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <article
              key={post.headline}
              className="group flex flex-col overflow-hidden rounded-2xl bg-white opacity-0 shadow-md transition-all duration-300 ease-out animate-fade-in-up hover:-translate-y-1 hover:shadow-xl"
              style={{ animationDelay: `${i * 90}ms` }}
            >
              <Link href="#" className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={post.image}
                  alt=""
                  fill
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide text-charcoal/60">
                  <span className="rounded-full bg-sage/15 px-2.5 py-0.5 text-sage">{post.category}</span>
                  <span>{post.date}</span>
                </div>
                <h3 className="font-serif text-xl font-semibold leading-snug text-forest transition group-hover:text-charcoal">
                  <Link href="#">{post.headline}</Link>
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal/80">{post.excerpt}</p>
                <Link
                  href="#"
                  className="mt-5 inline-flex items-center text-sm font-semibold text-sage transition group-hover:text-forest"
                >
                  Read More
                  <span className="ml-1" aria-hidden>
                    →
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
