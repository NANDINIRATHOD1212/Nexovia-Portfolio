import { industries } from "@/content/industries";

export function Industries() {
  return (
    <section id="industries" className="band">
      <div className="section-head">
        <h2>Solutions for your industry, built around how you work.</h2>
        <p className="lead max-w-[38ch]">
          Don’t see your industry?{" "}
          <a href="#contact" className="font-semibold text-brand">
            Tell us about it
          </a>
          . We can tell you whether we are a good fit.
        </p>
      </div>
      <div className="industry-grid">
        {industries.map(({ icon: Icon, name, description }) => (
          <article className="industry-card" key={name} data-reveal>
            <Icon className="icon" aria-hidden />
            <h3>{name}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
