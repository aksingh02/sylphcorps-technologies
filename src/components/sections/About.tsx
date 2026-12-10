import { Eyebrow, RevealText } from "@/components/motion/Reveal";
import { StaggerIn } from "@/components/motion/ScrollFx";
import BackgroundVideo from "@/components/visuals/BackgroundVideo";
import VideoReveal from "@/components/visuals/VideoReveal";

const principles = ["Build with purpose", "Engineer with precision", "Innovate continuously"];

/**
 * About the company — full-bleed background video with light copy in two
 * columns on top (the copy always uses the dark-theme tokens, so it reads over the
 * footage in both themes). No cards.
 */
export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative isolate overflow-hidden">
      {/* Video backdrop: shown clear, edge to edge from the section's top */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <VideoReveal className="absolute inset-0">
          <BackgroundVideo src="/video/about.mp4" poster="/video/about-poster.jpg" />
          {/* Neutral shade (no colour wash) so light text reads over the footage */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/35 to-black/55" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_45%_50%_at_28%_50%,rgb(0_0_0/0.28),transparent_75%),radial-gradient(ellipse_40%_45%_at_76%_50%,rgb(0_0_0/0.32),transparent_75%)]" />
        </VideoReveal>
        {/* Soft blend into the page colour above and below */}
        <div className="absolute inset-x-0 top-0 h-12 bg-[linear-gradient(to_bottom,var(--bg),transparent)] md:h-16" />
        <div className="absolute inset-x-0 bottom-0 h-12 bg-[linear-gradient(to_top,var(--bg),transparent)] md:h-16" />
      </div>

      <div className="dark container-x grid min-h-[90svh] content-center gap-10 py-36 md:py-44 lg:grid-cols-12 lg:items-center lg:gap-16">
        {/* Left: label, heading, principles */}
        <div className="lg:col-span-7">
          <Eyebrow className="mb-6 !text-fg/85">About the company</Eyebrow>
          <RevealText
            as="h2"
            id="about-title"
            text="Ambitious Ideas Deserve Exceptional Engineering."
            highlight={["Exceptional"]}
            className="max-w-2xl font-display text-[clamp(2.3rem,4.6vw,4.4rem)] font-medium leading-[1.02] tracking-[-0.02em] text-fg"
          />
          <StaggerIn className="mt-10">
            <ul className="flex flex-wrap gap-2">
              {principles.map((p) => (
                <li key={p} data-stagger className="glass-pill rounded-full px-4 py-2 text-sm text-fg">
                  {p}
                </li>
              ))}
            </ul>
          </StaggerIn>
        </div>

        {/* Right: the story */}
        <div className="space-y-5 text-lg leading-relaxed text-muted [text-shadow:0_1px_12px_rgb(0_0_0/0.35)] lg:col-span-5">
          <RevealText
            as="p"
            mode="fade"
            text="SYLPHCORPS TECHNOLOGIES exists to turn ambitious ideas into meaningful digital products."
            strong={["SYLPHCORPS", "TECHNOLOGIES"]}
          />
          <RevealText
            as="p"
            mode="fade"
            delay={0.15}
            text="We bring together design thinking, software engineering, and modern technology to help businesses build better digital experiences."
          />
          <RevealText
            as="p"
            mode="fade"
            delay={0.3}
            text="Our focus is simple: build with purpose, engineer with precision, and innovate continuously."
            strong={["purpose", "precision", "continuously"]}
          />
        </div>
      </div>
    </section>
  );
}
