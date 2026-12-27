"use client";
import { useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { industries } from "@/content/industries";

/** Keeps words such as E-commerce on one line. */
const unbroken = (name: string) => name.replaceAll("-", "\u2011");

/**
 * Industry tabs. Every panel stays in the page, so search engines can read them all. From tablets up
 * they are stacked in one grid cell, which keeps the card the same height when the visitor switches.
 */
export function Industries() {
  const [active, setActive] = useState(0);

  const onKeyDown = (event: KeyboardEvent) => {
    const last = industries.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    document.getElementById(`industry-tab-${industries[next].id}`)?.focus();
  };

  return (
    <section id="industries" className="band">
      <div className="section-head">
        <p className="section-label">INDUSTRIES</p>
        <h2>Every industry has its own bottlenecks. We start with yours.</h2>
        <p className="lead">
          What slows down a clinic is not what slows down a warehouse. Choose your industry to see where we
          can help.
        </p>
      </div>
      <div role="tablist" aria-label="Industries" className="industry-tabs" onKeyDown={onKeyDown}>
        {industries.map(({ id, icon: Icon, name }, index) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={`industry-tab-${id}`}
            aria-selected={index === active}
            aria-controls={`industry-${id}`}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
          >
            <Icon className="icon" aria-hidden />
            {unbroken(name)}
          </button>
        ))}
      </div>
      <div className="industry-panels">
        {industries.map(({ id, name, audience, description, areas, gains, service, image }, index) => (
          <article
            key={id}
            role="tabpanel"
            id={`industry-${id}`}
            aria-labelledby={`industry-tab-${id}`}
            className={`industry-panel ${index === active ? "is-active" : ""}`}
          >
            <div className="industry-text">
              <p className="industry-audience">{audience}</p>
              <h3>{unbroken(name)}</h3>
              <p className="industry-description">{description}</p>
              <h4>Where we can help</h4>
              <ul className="industry-areas">
                {areas.map(({ title, text }) => (
                  <li key={title}>
                    <b>{title}</b>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
              <h4>What you could gain</h4>
              <ul className="industry-gains">
                {gains.map((gain) => (
                  <li key={gain}>
                    <Check className="icon" aria-hidden />
                    {gain}
                  </li>
                ))}
              </ul>
              <div className="industry-actions">
                <a className="btn btn-primary" href="#contact">
                  Discuss your needs <ArrowRight className="icon" aria-hidden />
                </a>
                <Link className="btn btn-secondary" href={`/services/${service.slug}`} prefetch={false}>
                  {service.label}
                </Link>
              </div>
            </div>
            <div className="industry-photo">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 1100px) 92vw, 960px"
                style={{ objectPosition: image.focus }}
              />
            </div>
          </article>
        ))}
      </div>
      <p className="industry-other">
        In education or another field? <a href="#contact">Tell us what you need</a>. We’ll say honestly
        whether we’re a good fit.
      </p>
    </section>
  );
}
