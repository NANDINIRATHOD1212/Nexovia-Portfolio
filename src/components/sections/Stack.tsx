import { BrandIcon } from "@/components/ui/BrandIcon";
import { stack } from "@/content/stack";

/** The tools we use, grouped by what they are for. Supporting detail, so it stays quiet and compact. */
export function Stack() {
  return (
    <section id="stack" className="band navy">
      <div className="section-head">
        <p className="section-label">TECHNOLOGY</p>
        <h2>Dependable tools, chosen to suit you</h2>
        <p className="lead">
          You don’t need to know these names to work with us. We choose what fits your budget, your team and
          the systems you already have. They are widely used, so another team could take over if you ever
          needed one.
        </p>
      </div>
      <div className="stack-list" data-reveal>
        {stack.map(({ group, tools }) => (
          <div className="stack-row" key={group}>
            <h3>{group}</h3>
            <ul>
              {tools.map(({ icon, name }) => (
                <li key={name}>
                  <BrandIcon name={icon} />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="note">Logos belong to their owners and do not imply partnership or endorsement.</p>
    </section>
  );
}
