import Image from "next/image";
import { ArrowRight, ArrowUpRight, Globe } from "lucide-react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { DialogButton } from "@/components/ui/DialogButton";
import { Tick } from "@/components/ui/Tick";
import { demoProjects, team } from "@/content/team";

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .filter((_, index, all) => index === 0 || index === all.length - 1)
    .join("");

/** Commitments the team controls and can keep. Do not add results or client claims without evidence. */
const commitments = [
  "The simplest option that solves the problem, even if it is the smaller job",
  "Plain language, including the trade-offs",
  "Documentation and handover notes, so another team could take over",
  "An honest answer if we are not the right fit",
];

/** Who we are on the left; the founder and what clients can expect in one card on the right. */
export function About() {
  return (
    <section id="about" className="band">
      <div data-reveal>
        <p className="section-label">ABOUT US</p>
        <h2>We understand the business first. Then we build.</h2>
        <p className="lead">
          Nexovia Technologies is a software and technology partner based in India, open to clients worldwide.
          We build practical solutions and stay to support them.
        </p>
        <p className="lead">
          We are a new, founder-led company. Judge us on the work: ask for a free review, see how we think,
          then decide.
        </p>
        <DialogButton dialog="review" className="btn btn-primary">
          Get your free review <ArrowRight className="icon" aria-hidden />
        </DialogButton>
        {demoProjects.length > 0 && (
          <div className="demo-projects">
            <h3>Demo projects</h3>
            <ul>
              {demoProjects.map(({ title, href }) => (
                <li key={href}>
                  <a className="text-link" href={href} target="_blank" rel="noopener">
                    {title} <ArrowUpRight className="icon" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="about-card" data-reveal>
        <ul className="team-list">
          {team.map(({ name, role, bio, photo, linkedin }) => (
            <li key={name}>
              {photo ? (
                <Image src={photo} alt={name} width={104} height={104} />
              ) : (
                <span className="team-initials" aria-hidden>
                  {initials(name)}
                </span>
              )}
              <div>
                <h3>{name}</h3>
                <p>{role}, Nexovia Technologies</p>
                {bio && <p>{bio}</p>}
                {linkedin && (
                  <a className="text-link" href={linkedin} target="_blank" rel="noopener">
                    <BrandIcon name="linkedin" className="icon" />
                    Connect on LinkedIn<span className="visually-hidden">: {name}</span>
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
        <div className="about-promises">
          <h3>What you can expect from us</h3>
          <ul>
            {commitments.map((item) => (
              <li key={item}>
                <Tick />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <ul className="about-facts">
          <li>
            <Globe className="icon" aria-hidden />
            Working hours overlap the UAE, Europe, the UK and US mornings
          </li>
        </ul>
      </div>
    </section>
  );
}
