function LeafIcon() {
  return (
    <svg className="h-10 w-10" viewBox="0 0 40 40" fill="none" aria-hidden>
      <path
        d="M20 4C12 10 6 18 6 26c0 6 4 10 14 10s14-4 14-10c0-8-6-16-14-22z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M20 10v20M14 18h12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function PeopleIcon() {
  return (
    <svg className="h-10 w-10" viewBox="0 0 40 40" fill="none" aria-hidden>
      <circle cx="14" cy="14" r="5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M6 32c0-5 4-8 8-8h0c4 0 8 3 8 8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="28" cy="13" r="4" stroke="currentColor" strokeWidth="1.5" />
      <path d="M22 30c0-4 3-6 6-6s6 2 6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function DocumentIcon() {
  return (
    <svg className="h-10 w-10" viewBox="0 0 40 40" fill="none" aria-hidden>
      <path
        d="M10 6h14l6 6v22a2 2 0 01-2 2H10a2 2 0 01-2-2V8a2 2 0 012-2z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M24 6v8h8M14 22h12M14 28h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

const items = [
  {
    icon: LeafIcon,
    stat: "60+ Years",
    text: "of environmental advocacy",
  },
  {
    icon: PeopleIcon,
    stat: "Campus Network",
    text: "Engaging students nationwide",
  },
  {
    icon: DocumentIcon,
    stat: "Policy & Science",
    text: "Evidence-based environmental action",
  },
];

export default function MissionStrip() {
  return (
    <section
      id="mission"
      className="border-y border-white/10 bg-forest py-14 text-white sm:py-16"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 md:grid-cols-3 md:gap-8 lg:px-8">
        {items.map(({ icon: Icon, stat, text }) => (
          <div
            key={stat}
            className="flex flex-col items-center text-center transition-opacity duration-500 animate-fade-in-up"
          >
            <div className="mb-4 text-white/95">
              <Icon />
            </div>
            <p className="font-serif text-xl font-semibold sm:text-2xl">{stat}</p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/85">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
