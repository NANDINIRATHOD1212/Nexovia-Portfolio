import { Calendar } from "lucide-react";
import { DialogButton } from "@/components/ui/DialogButton";
import { OrbitCanvas } from "@/components/ui/OrbitCanvas";

export function FinalCta() {
  return (
    <section id="final" className="band">
      <OrbitCanvas variant="final" />
      <div>
        <h2>Have an idea? Let’s turn it into something real.</h2>
        <p>
          Tell us what you want to build, fix or automate. We will ask the right questions, explain your
          options honestly and suggest a sensible next step.
        </p>
        <div className="button-row">
          <DialogButton dialog="meet" className="btn btn-light">
            <Calendar className="icon" aria-hidden />
            Book a meeting
          </DialogButton>
          <a className="btn btn-ghost" href="#contact">
            Start your project
          </a>
        </div>
      </div>
    </section>
  );
}
