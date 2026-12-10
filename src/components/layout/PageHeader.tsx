import { Eyebrow, RevealText } from "@/components/motion/Reveal";

/** Shared header for inner pages. */
export default function PageHeader({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="noise relative overflow-hidden pb-16 pt-40 md:pb-24 md:pt-52">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_50%_0%,black,transparent_70%)]" />
        <div className="absolute -top-40 left-1/2 h-[36rem] w-[50rem] -translate-x-1/2 rounded-full bg-accent/15 blur-[140px]" />
      </div>
      <div className="container-x">
        <Eyebrow className="mb-6">{eyebrow}</Eyebrow>
        <RevealText
          as="h1"
          text={title}
          className="max-w-4xl font-display text-[clamp(2.6rem,6vw,5.4rem)] font-medium leading-[1] tracking-[-0.022em]"
        />
        {intro && (
          <RevealText as="p" mode="fade" delay={0.2} text={intro} className="mt-8 max-w-2xl text-lg leading-relaxed text-muted" />
        )}
        {children}
      </div>
    </header>
  );
}
