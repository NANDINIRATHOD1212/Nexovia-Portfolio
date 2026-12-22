import { BrandIcon } from "@/components/ui/BrandIcon";
import { stack } from "@/content/stack";

export function Stack() {
  return (
    <section id="stack" className="band navy">
      <div className="section-head">
        <h2>Technology chosen to fit your product.</h2>
        <p className="lead">
          We recommend a stack once we know what your product must do, who will maintain it and what it should
          cost to run.
        </p>
      </div>
      <div>
        {stack.map(({ group, tools }) => (
          <div className="stack-row" key={group} data-reveal>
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
    </section>
  );
}
