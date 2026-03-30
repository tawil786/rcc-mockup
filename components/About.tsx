import Image from "next/image";
import Link from "next/link";

const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1470071459606-115b6876769d?auto=format&fit=crop&w=1200&q=80";

export default function About() {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 lg:order-1">
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-forest sm:text-4xl">
              Carrying Rachel Carson&apos;s Legacy Forward
            </h2>
            <p className="mt-6 text-base leading-relaxed text-charcoal/90 sm:text-lg">
              Rooted in the courage and clarity of <em>Silent Spring</em>, the Rachel Carson Council works at
              the intersection of environmental health and justice—translating rigorous science into policy,
              lifting community voices, and equipping leaders to safeguard people and planet for generations
              to come.
            </p>
            <p className="mt-4 text-base leading-relaxed text-charcoal/85 sm:text-lg">
              From Bethesda to campuses across the country, we champion evidence-based action that honors
              Carson&apos;s belief that knowledge must serve the common good.
            </p>
            <Link
              href="#"
              className="mt-8 inline-flex items-center text-sm font-semibold text-sage transition hover:text-forest"
            >
              Learn About RCC
              <span className="ml-1" aria-hidden>
                →
              </span>
            </Link>
          </div>
          <div className="relative order-1 aspect-[4/5] overflow-hidden rounded-2xl shadow-lg lg:order-2">
            <Image
              src={ABOUT_IMAGE}
              alt="Misty mountain landscape representing stewardship of the natural world"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest/20 to-transparent"
              aria-hidden
            />
          </div>
        </div>
      </div>
    </section>
  );
}
