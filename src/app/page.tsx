import { About } from "@/components/sections/About";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Industries } from "@/components/sections/Industries";
import { Process } from "@/components/sections/Process";
import { Rescue } from "@/components/sections/Rescue";
import { ServicePillars } from "@/components/sections/ServicePillars";
import { Stack } from "@/components/sections/Stack";

/** The contact section follows on every page. It is rendered in layout.tsx. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Rescue />
      <ServicePillars />
      <Industries />
      <Process />
      <About />
      <Stack />
      <Faq />
    </>
  );
}
