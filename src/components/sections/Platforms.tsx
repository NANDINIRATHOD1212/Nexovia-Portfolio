import { BrandIcon } from "@/components/ui/BrandIcon";
import { platforms } from "@/content/stack";

const Logos = ({ hidden = false }: { hidden?: boolean }) => (
  <ul aria-hidden={hidden || undefined}>
    {platforms.map(({ icon, name }) => (
      <li key={icon}>
        <BrandIcon name={icon} />
        {name}
      </li>
    ))}
  </ul>
);

/** Technology strip. The list is repeated once, hidden from screen readers, for a seamless loop. */
export function Platforms() {
  return (
    <section id="tech" className="band">
      <div className="section-head">
        <h2>Built with platforms you already know.</h2>
        <p className="lead">
          We use established cloud services, AI models and development tools, and choose each one to suit your
          project.
        </p>
      </div>
      <div className="marquee" tabIndex={0} role="region" aria-label="Platforms we work with">
        <div>
          <Logos />
          <Logos hidden />
        </div>
      </div>
      <p className="note">
        Platforms we work with. Logos belong to their respective owners and do not imply partnership,
        certification or endorsement.
      </p>
    </section>
  );
}
