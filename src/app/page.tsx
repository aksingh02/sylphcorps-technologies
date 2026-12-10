import Hero from "@/components/sections/Hero";
import Statement from "@/components/sections/Statement";
import Marquee from "@/components/sections/Marquee";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import TechStack from "@/components/sections/TechStack";
import Work from "@/components/sections/Work";
import Why from "@/components/sections/Why";
import About from "@/components/sections/About";
import Cta from "@/components/sections/Cta";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <Marquee />
      <Services />
      <Process />
      <TechStack />
      <Work />
      <Why />
      <About />
      <Cta />
      <Contact />
    </>
  );
}
