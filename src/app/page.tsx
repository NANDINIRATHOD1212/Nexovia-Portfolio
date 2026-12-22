import { About } from "@/components/sections/About";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { Industries } from "@/components/sections/Industries";
import { Insights } from "@/components/sections/Insights";
import { Platforms } from "@/components/sections/Platforms";
import { Process } from "@/components/sections/Process";
import { Rescue } from "@/components/sections/Rescue";
import { Services } from "@/components/sections/Services";
import { Stack } from "@/components/sections/Stack";
import { Starter } from "@/components/sections/Starter";
import { Why } from "@/components/sections/Why";

/** The contact section follows on every page. It is rendered in layout.tsx. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Platforms />
      <Services />
      <Rescue />
      <Why />
      <Stack />
      <Industries />
      <Process />
      <About />
      <Insights />
      <Starter />
      <Faq />
      <FinalCta />
    </>
  );
}
