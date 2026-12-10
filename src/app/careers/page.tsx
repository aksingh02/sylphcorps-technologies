import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers",
  description: "Build ambitious digital products with SYLPHCORPS TECHNOLOGIES.",
  alternates: { canonical: "/careers" },
};

const values = [
  { t: "Craft", d: "We care about the details people feel — in code, interfaces and communication." },
  { t: "Ownership", d: "We take responsibility for outcomes, not just tickets." },
  { t: "Curiosity", d: "We keep learning, and we share what we learn." },
];

export default function CareersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Careers"
        title="Build what comes next — with us."
        intro="We don't have open roles listed right now. If you're a designer or engineer who loves building exceptional digital products, we'd still like to hear from you."
      >
        <Reveal delay={0.25} className="mt-10">
          <ButtonLink href={`mailto:${site.email}?subject=Careers%20at%20SylphCorps`}>Introduce yourself</ButtonLink>
        </Reveal>
      </PageHeader>
      <section className="container-x pb-32">
        <ul className="grid gap-5 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal as="li" key={v.t} delay={i * 0.08} className="soft-card rounded-2xl bg-ink-2/60 p-7">
              <span className="font-mono text-xs text-dim">0{i + 1}</span>
              <h2 className="mt-6 font-display text-xl font-medium tracking-tight">{v.t}</h2>
              <p className="mt-3 text-muted">{v.d}</p>
            </Reveal>
          ))}
        </ul>
      </section>
    </>
  );
}
