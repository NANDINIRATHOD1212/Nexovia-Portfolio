import Image from "next/image";
import { WorkingHours } from "@/components/sections/WorkingHours";
import { DialogButton } from "@/components/ui/DialogButton";
import { team } from "@/content/team";

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .filter((_, index, all) => index === 0 || index === all.length - 1)
    .join("");

export function About() {
  return (
    <section id="about" className="band">
      <div data-reveal>
        <h2>We’re a startup, so we show our work first.</h2>
        <p className="lead">
          Nexovia Technologies is a remote-first software development company. We build AI solutions, web
          platforms and mobile apps for founders and growing businesses in India and abroad.
        </p>
        <p className="lead">
          We would rather earn your trust than ask for it. Request a free review, see how we approach your
          product, and then decide. For us, engineering without borders means you work directly with the
          people building your product, wherever you are.
        </p>
        <ul className="team-list">
          {team.map(({ name, role, bio, photo, linkedin }) => (
            <li key={name}>
              {photo ? (
                <Image src={photo} alt="" width={60} height={60} />
              ) : (
                <span className="team-initials" aria-hidden>
                  {initials(name)}
                </span>
              )}
              <div>
                <h3>{name}</h3>
                <p>{role}</p>
                {bio && <p>{bio}</p>}
                {linkedin && (
                  <a className="text-link" href={linkedin} target="_blank" rel="noopener">
                    LinkedIn<span className="visually-hidden">: {name}</span>
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
        <DialogButton dialog="meet" className="btn btn-secondary">
          Meet us on a call
        </DialogButton>
      </div>
      <WorkingHours />
    </section>
  );
}
