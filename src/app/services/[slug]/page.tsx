import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services, site } from "@/lib/site";
import PageHeader from "@/components/layout/PageHeader";
import { Reveal, RevealText } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { ServiceVisualFor } from "@/components/visuals/ServiceVisuals";
import TiltCard from "@/components/ui/TiltCard";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  return {
    title: s.seoTitle,
    description: s.seoDescription,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: `${s.title} · ${site.name}`, description: s.seoDescription, url: `/services/${s.slug}` },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const others = services.filter((x) => x.slug !== s.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: s.seoDescription,
    url: `${site.url}/services/${s.slug}/`,
    provider: { "@type": "Organization", name: site.name, url: site.url },
    serviceType: s.title,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${s.title} capabilities`,
      itemListElement: s.capabilities.map((c) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: c } })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <PageHeader eyebrow={`Service ${s.index} · ${s.short}`} title={s.title} intro={s.intro}>
        <Reveal delay={0.25} className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/#contact">Start a Project</ButtonLink>
          <ButtonLink href="/#services" variant="ghost">
            All services
          </ButtonLink>
        </Reveal>
      </PageHeader>

      <section className="container-x grid gap-10 pb-24 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-7">
          <TiltCard className="border-glow rounded-[1.75rem]" max={4}>
            <div className="relative z-[1] h-80 overflow-hidden rounded-[1.75rem] bg-ink-2 [perspective:900px] md:h-[28rem]">
              <div className="grid-bg absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
              <div aria-hidden className="absolute inset-0">
                <ServiceVisualFor kind={s.visual} />
              </div>
            </div>
          </TiltCard>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-5">
          <h2 className="eyebrow mb-6">Capabilities</h2>
          <ul className="divide-y divide-line border-y border-line">
            {s.capabilities.map((c, i) => (
              <li key={c} className="flex items-center justify-between py-4">
                <span className="text-lg text-fg">{c}</span>
                <span className="font-mono text-xs text-dim">0{i + 1}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 leading-relaxed text-muted">{s.description}</p>
        </Reveal>
      </section>

      <section aria-labelledby="approach" className="border-t border-line py-24">
        <div className="container-x">
          <RevealText
            as="h2"
            id="approach"
            text="How we approach it"
            className="mb-12 font-display text-3xl font-medium tracking-tight md:text-5xl"
          />
          <ul className="grid gap-5 md:grid-cols-3">
            {s.approach.map((a, i) => (
              <Reveal as="li" key={a.title} delay={i * 0.08} className="soft-card rounded-2xl bg-ink-2/60 p-7">
                <span className="font-mono text-xs text-dim">0{i + 1}</span>
                <h3 className="mt-6 font-display text-xl font-medium tracking-tight">{a.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{a.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="more" className="border-t border-line py-24">
        <div className="container-x">
          <div className="mb-10 flex items-center justify-between">
            <h2 id="more" className="eyebrow">
              Explore other services
            </h2>
            <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg">
              Back to home
            </Link>
          </div>
          <ul className="grid gap-4 md:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/services/${o.slug}`}
                  className="group flex h-full flex-col justify-between soft-card rounded-2xl bg-ink-2/60 p-6"
                >
                  <span className="font-mono text-xs text-dim">{o.index}</span>
                  <span className="mt-10 flex items-end justify-between gap-4">
                    <span className="font-display text-xl font-medium tracking-tight">{o.title}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
