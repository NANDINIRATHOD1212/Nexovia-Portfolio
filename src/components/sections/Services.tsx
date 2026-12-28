import { ServiceExplorer } from "@/components/sections/ServiceExplorer";
import { DialogButton } from "@/components/ui/DialogButton";
import { PageHero } from "@/components/ui/PageHero";

/** Full service directory on /services. The homepage uses ServicePillars. */
export function Services() {
  return (
    <>
      <PageHero
        label="Our services"
        title="Business problems, solved with the right technology"
        back={{ href: "/", label: "Home" }}
        intro={
          <p>
            Come to us for one service or a whole project. We start with the problem and suggest the simplest
            option that solves it.
          </p>
        }
      >
        <div className="button-row">
          <a className="btn btn-light" href="#contact">
            Discuss your project
          </a>
          <DialogButton dialog="meet" className="btn btn-ghost">
            Book a meeting
          </DialogButton>
        </div>
      </PageHero>
      <ServiceExplorer />
    </>
  );
}
