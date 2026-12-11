import Link from "next/link";
import { site, services } from "@/lib/site";
import { Wordmark } from "@/components/brand/Logo";
import Copyright from "@/components/layout/Copyright";
import { Parallax } from "@/components/motion/ScrollFx";

const columns: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Navigation",
    links: [
      { label: "Home", href: "/#top" },
      { label: "Services", href: "/#services" },
      { label: "Work", href: "/#work" },
      { label: "About", href: "/#about" },
      { label: "Contact", href: "/#contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Websites", href: `/services/${services[0].slug}` },
      { label: "Web Applications", href: `/services/${services[1].slug}` },
      { label: "Mobile Apps", href: `/services/${services[2].slug}` },
      { label: "SaaS", href: `/services/${services[3].slug}` },
      { label: "AI Solutions", href: `/services/${services[3].slug}` },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/#about" },
      { label: "Careers", href: "/careers" },
      { label: "Insights", href: "/insights" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-accent/60 to-transparent"
      />
      <div className="container-x relative grid gap-14 py-20 md:grid-cols-12 md:py-24">
        <div className="md:col-span-4">
          <Wordmark />
          <p className="mt-6 font-display text-2xl tracking-tight text-fg">{site.tagline}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
            Digital engineering for websites, web applications, mobile apps, SaaS and AI.
          </p>
          <div className="mt-8 flex flex-col items-start gap-2 text-sm">
            <a href={`mailto:${site.email}`} className="footer-link text-fg hover:text-fg">
              {site.email}
            </a>
            <a href={site.url} className="footer-link text-muted hover:text-fg">
              tech.sylphcorps.com
            </a>
          </div>
        </div>

        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title} className="md:col-span-2 md:col-start-auto">
            <h2 className="eyebrow mb-5">{col.title}</h2>
            <ul className="space-y-3">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} aria-label={l.label} className="footer-link text-sm text-muted hover:text-fg">
                    <span className="roll">
                      <span data-text={l.label}>{l.label}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="md:col-span-2">
          <h2 className="eyebrow mb-5">Also from us</h2>
          <a
            href={site.sister.url}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link text-sm text-muted hover:text-fg"
          >
            <span className="roll">
              <span data-text={site.sister.name}>{site.sister.name}</span>
            </span>
          </a>
        </div>
      </div>

      <Parallax axis="x" speed={0.08} className="overflow-visible">
      <div
        aria-hidden
        className="container-x select-none overflow-hidden pb-2 font-display text-[18vw] font-semibold leading-[0.8] tracking-tighter text-fg/[0.05] md:text-[14vw]"
      >
        SYLPHCORPS
      </div>
      </Parallax>

      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-dim md:flex-row md:items-center md:justify-between">
          <Copyright />
          <p>{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
