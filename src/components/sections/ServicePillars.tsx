import Link from "next/link";
import { ArrowRight, Check, Layers, UserRoundPlus, Workflow } from "lucide-react";
import { categoryIcons } from "@/components/ui/categoryIcons";
import { pillars } from "@/content/pillars";
import { serviceCategories } from "@/content/services";

/** One icon per goal, in the order of pillars.ts */
const icons = [UserRoundPlus, Workflow, Layers];

/** Homepage services: three goals, each pairing the problems clients have with what we put in place. */
export function ServicePillars() {
  return (
    <section id="services" className="band tint">
      <div className="section-head">
        <p className="section-label">HOW WE HELP</p>
        <h2>What needs to work better in your business?</h2>
        <p className="lead">Find the problem you recognise and see what we would put in place to fix it.</p>
      </div>
      <div className="solutions" data-reveal>
        <div className="solution-columns" aria-hidden>
          <span>Your goal</span>
          <div>
            <span>The problem</span>
            <span>What we put in place</span>
          </div>
        </div>
        {pillars.map(({ name, summary, items }, index) => {
          const Icon = icons[index];
          return (
            <article className="solution-group" key={name}>
              <div className="solution-goal">
                <Icon className="icon" aria-hidden />
                <h3>{name}</h3>
                <p>{summary}</p>
              </div>
              <ul>
                {items.map(({ slug, need, answer }) => (
                  <li key={slug}>
                    <h4>
                      <Link href={`/services/${slug}`}>{need}</Link>
                    </h4>
                    <p>
                      <Check className="icon" aria-hidden />
                      <span>
                        <span className="visually-hidden">What we put in place: </span>
                        {answer}
                      </span>
                    </p>
                    <ArrowRight className="icon solution-arrow" aria-hidden />
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
        <div className="solution-end">
          <p>
            <b>Is it something else, or more than one of these?</b> We can fix a single problem or handle the
            whole project, from first design to launch.
          </p>
          <div className="button-row">
            <a className="btn btn-primary" href="#contact">
              Discuss your needs <ArrowRight className="icon" aria-hidden />
            </a>
            <Link className="text-link" href="/services">
              See all services <ArrowRight className="icon" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
      <nav className="category-links" aria-labelledby="category-links-title">
        <h3 id="category-links-title">Or browse by type of service</h3>
        <ul>
          {serviceCategories.map(({ id, name, short }) => {
            const Icon = categoryIcons[id];
            return (
              <li key={id}>
                <Icon className="icon" aria-hidden />
                <h4>
                  <Link href={`/services#${id}`}>{name}</Link>
                </h4>
                <p>{short}</p>
              </li>
            );
          })}
        </ul>
      </nav>
    </section>
  );
}
