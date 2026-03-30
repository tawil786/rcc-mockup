import Image from "next/image";
import Link from "next/link";

const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80";

export default function About() {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 lg:order-1">
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-forest sm:text-4xl">
              About the Rachel Carson Council
            </h2>
            <p className="mt-6 text-base leading-relaxed text-charcoal/90 sm:text-lg">
              While writing <em>Silent Spring</em>, Rachel Carson was dying of metastasizing breast cancer.
              Often in agony before she died, Carson asked her friends and colleagues to form an organization,
              the Rachel Carson Council (RCC), to carry on her work.
            </p>
            <p className="mt-4 text-base leading-relaxed text-charcoal/85 sm:text-lg">
              Rachel Carson&apos;s vision, values, and credibility are sorely needed today. They are reflected
              in our mission and throughout every aspect of our organization and our work—as RCC carries forward
              the organization she envisioned, founded in 1965 by her closest friends and colleagues.
            </p>
            <Link
              href="https://rachelcarsoncouncil.org/about-rcc/"
              className="mt-8 inline-flex items-center text-sm font-semibold text-sage transition hover:text-forest"
              target="_blank"
              rel="noopener noreferrer"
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
              alt="Mountain landscape"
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
