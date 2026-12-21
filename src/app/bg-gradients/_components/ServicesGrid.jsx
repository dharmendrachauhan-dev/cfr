const SERVICES = [
  {
    title: "Custom Web Development",
    description:
      "Give teams full control to launch pages, ship updates fast, and continuously improve conversion rates.",
    icon: (
      <svg
        className="size-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M8 20h8M12 18v2M8 9l-2 2 2 2M16 9l2 2-2 2M13 8l-2 6" />
      </svg>
    ),
  },
  {
    title: "Platform Migration",
    description:
      "Move smoothly while protecting search rankings, existing content, analytics tracking, and performance.",
    icon: (
      <svg
        className="size-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="4" width="8" height="7" rx="1.5" />
        <rect x="13" y="13" width="8" height="7" rx="1.5" />
        <path d="M14 7h4a2 2 0 012 2v1M10 17H6a2 2 0 01-2-2v-1" />
      </svg>
    ),
  },
  {
    title: "Search Optimization",
    description:
      "Grow qualified visibility across search engines and AI platforms to generate more demos and bookings.",
    icon: (
      <svg
        className="size-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="6" />
        <path d="M20 20l-4.2-4.2M9 11h4M11 9v4" />
      </svg>
    ),
  },
  {
    title: "UI / UX Design Systems",
    description:
      "Design intuitive user journeys and scalable component libraries so key actions stay effortless.",
    icon: (
      <svg
        className="size-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M9 21V9" />
      </svg>
    ),
  },
  {
    title: "Enterprise Solutions",
    description:
      "Build multi-site ecosystems with the security, performance, and permissions large teams require.",
    icon: (
      <svg
        className="size-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="9" y="3" width="6" height="5" rx="1" />
        <rect x="3" y="16" width="5" height="5" rx="1" />
        <rect x="9.5" y="16" width="5" height="5" rx="1" />
        <rect x="16" y="16" width="5" height="5" rx="1" />
        <path d="M12 8v4M5.5 16v-4h13v4M12 12v4" />
      </svg>
    ),
  },
  {
    title: "Digital Growth",
    description:
      "Align paid, email, and landing experiences so qualified leads arrive on pages built to convert.",
    icon: (
      <svg
        className="size-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 18l5-5 4 4 7-8" />
        <path d="M16 9h4v4" />
      </svg>
    ),
  },
];

export function ServicesGrid({
  eyebrow = "WHAT WE DO",
  title = "Digital solutions built around your business goals",
  subtitle = "CFR Solution combines clean engineering, scalable design systems, and high-contrast interfaces tailored to your Navy & Amber theme.",
}) {
  return (
    <div className="flex w-full min-w-0 flex-col gap-10 lg:gap-12">
      <div className="flex max-w-2xl flex-col gap-4">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
          {eyebrow}
        </span>
        <h1 className="text-3xl font-bold leading-[1.12] tracking-tight text-background sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="text-sm leading-relaxed text-background/75 sm:text-base">
          {subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service) => (
          <article
            key={service.title}
            className="group flex min-w-0 flex-col justify-between gap-6 rounded-2xl border border-background/12 bg-background/[0.03] p-6 transition-colors duration-200 hover:border-primary/45 hover:bg-background/[0.06]"
          >
            <div className="flex flex-col gap-5">
              <div className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl border border-background/10 bg-accent/70 text-primary-100 transition-colors duration-200 group-hover:border-primary/35 group-hover:text-primary">
                {service.icon}
              </div>
              <div className="flex flex-col gap-2.5">
                <h2 className="text-lg font-semibold leading-snug tracking-tight text-background">
                  {service.title}
                </h2>
                <p className="text-sm leading-relaxed text-background/70">
                  {service.description}
                </p>
              </div>
            </div>

            <a
              href="#gradient-code"
              className="inline-flex w-fit items-center gap-2 text-sm font-medium text-background/90 transition-colors group-hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <span>Learn more</span>
              <span
                className="transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              >
                &rarr;
              </span>
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}

export default ServicesGrid;
