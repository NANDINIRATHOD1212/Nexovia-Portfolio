import { ServiceExplorer } from "@/components/sections/ServiceExplorer";

export function Services({ headingLevel: Heading = "h2" }: { headingLevel?: "h1" | "h2" }) {
  return (
    <section id="services" className="band tint">
      <ServiceExplorer>
        <p className="section-label">WHAT WE BUILD</p>
        <Heading className="section-title">Software that solves real business problems.</Heading>
        <p className="lead">
          One team can design, build and support your whole product. Choose a service to see the problem it
          solves and what you receive.
        </p>
      </ServiceExplorer>
    </section>
  );
}
