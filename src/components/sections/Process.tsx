import { ArrowRight } from "lucide-react";
import { DialogButton } from "@/components/ui/DialogButton";
import { Tick } from "@/components/ui/Tick";
import { processStages } from "@/content/process";

/** How we work: four numbered stages, each ending with what the client receives. */
export function Process() {
  return (
    <section id="how-we-work" className="band tint">
      <div className="section-head">
        <p className="section-label">HOW WE WORK</p>
        <h2>From problem to working solution, one clear step at a time</h2>
        <p className="lead">
          You deal directly with the people doing the work, and nothing moves forward until you approve it.
        </p>
      </div>
      <ol className="stages" data-reveal>
        {processStages.map(({ title, description, output }, index) => (
          <li key={title}>
            <span className="stage-number" aria-hidden>
              {index + 1}
            </span>
            <div className="stage-text">
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
            <div className="stage-output">
              <p>You get</p>
              <p>
                <Tick />
                {output}
              </p>
            </div>
          </li>
        ))}
      </ol>
      <div className="process-end">
        <p>Not sure what you need yet? Talk it through with us first.</p>
        <DialogButton dialog="meet" className="btn btn-primary">
          Book a meeting <ArrowRight className="icon" aria-hidden />
        </DialogButton>
      </div>
    </section>
  );
}
