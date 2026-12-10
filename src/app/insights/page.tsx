import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Insights",
  description: "Notes on engineering, design and emerging technology from SYLPHCORPS TECHNOLOGIES.",
  alternates: { canonical: "/insights" },
};

const topics = [
  "Engineering high-performance websites",
  "Designing SaaS products people enjoy",
  "Choosing native vs cross-platform mobile",
  "Practical AI in everyday business tools",
];

export default function InsightsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Insights"
        title="Ideas on engineering, design and what's next."
        intro="Our first articles are in the works. Here's what we'll be writing about."
      />
      <section className="container-x pb-32">
        <ul className="divide-y divide-line border-y border-line">
          {topics.map((t, i) => (
            <Reveal as="li" key={t} delay={i * 0.06} className="flex items-center justify-between gap-6 py-7">
              <span className="font-display text-xl tracking-tight md:text-3xl">{t}</span>
              <span className="shrink-0 soft-chip rounded-full px-3 py-1 text-xs text-dim">Coming soon</span>
            </Reveal>
          ))}
        </ul>
        <Reveal className="mt-14 flex flex-wrap items-center gap-4">
          <ButtonLink href={`mailto:${site.email}?subject=Insights`} variant="ghost">
            Suggest a topic
          </ButtonLink>
          <a
            href={site.sister.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted underline-offset-4 hover:text-fg hover:underline"
          >
            Read {site.sister.name}
          </a>
        </Reveal>
      </section>
    </>
  );
}
