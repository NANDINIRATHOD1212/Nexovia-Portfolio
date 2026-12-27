import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categoryIcons } from "@/components/ui/categoryIcons";
import { commonNeeds, getService, serviceCategories } from "@/content/services";

/** Directory of every service: jump links, one block per category, then a guide for unsure visitors. */
export function ServiceExplorer() {
  return (
    <>
      <nav className="category-nav band" aria-label="Service categories">
        <ul>
          {serviceCategories.map(({ id, name, services }) => {
            const Icon = categoryIcons[id];
            return (
              <li key={id}>
                <a href={`#${id}`}>
                  <Icon className="icon" aria-hidden />
                  <span>{name}</span>
                  <small>
                    {services.length}
                    <span className="visually-hidden"> services</span>
                  </small>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
      {serviceCategories.map(({ id, name, headline, description, services }, index) => (
        <section className={`band service-category ${index % 2 ? "" : "tint"}`} id={id} key={id}>
          <div className="category-head">
            <div>
              <p className="section-label">{name.toUpperCase()}</p>
              <h2>{headline}</h2>
            </div>
            <p className="lead">{description}</p>
          </div>
          <ul className="service-cards">
            {services.map(({ slug, title, summary, rightIf }) => (
              <li key={slug}>
                <h3>
                  <Link href={`/services/${slug}`} prefetch={false}>
                    {/* A word joiner stops names such as Low-Code splitting at the hyphen */}
                    {title.replace(/-/g, "-\u2060")}
                    <ArrowRight className="icon" aria-hidden />
                  </Link>
                </h3>
                <p>{summary}</p>
                <p className="right-if">
                  <b>Right for you if</b> {rightIf}.
                </p>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section className="band tint" id="find-a-service">
        <div className="section-head">
          <p className="section-label">NOT SURE WHERE TO START?</p>
          <h2>Start with what you need</h2>
          <p className="lead">
            You don’t need to know the name of the service. Find the closest match below, or{" "}
            <a className="inline-link" href="#contact">
              describe the problem
            </a>{" "}
            and we’ll suggest a first step.
          </p>
        </div>
        <ul className="need-list">
          {commonNeeds.map(({ need, slugs }) => (
            <li key={need}>
              <h3>{need}</h3>
              <ul>
                {slugs.map((slug) => (
                  <li key={slug}>
                    <Link href={`/services/${slug}`} prefetch={false}>
                      {getService(slug)?.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
