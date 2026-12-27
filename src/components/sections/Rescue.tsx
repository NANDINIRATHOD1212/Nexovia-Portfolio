import { ArrowRight } from "lucide-react";
import { AuditPreview } from "@/components/sections/AuditPreview";
import { DialogButton } from "@/components/ui/DialogButton";

type Step = { title: string; text: string };

/** The full five steps, shown on /free-review. */
const fullSteps: Step[] = [
  {
    title: "Share your website or app",
    text: "Send us the link and tell us the biggest problem you’re facing.",
  },
  {
    title: "We review it",
    text: "A developer spends about 30 minutes checking how fast, easy to use and reliable it is.",
  },
  {
    title: "You get a video",
    text: "A recording of about five minutes explains three important problems, why they matter and how to fix them.",
  },
  {
    title: "Talk it through",
    text: "Ask questions in a free 20-minute consultation, if you would like one.",
  },
  {
    title: "Decide what happens next",
    text: "Want our help? We send a written quote first. Paid work is always your choice.",
  },
];

/** The short version, shown on the homepage. */
const shortSteps: Step[] = [
  { title: "Send your link", text: "Share your website or app and the problem that bothers you most." },
  {
    title: "We review it",
    text: "A developer spends about 30 minutes checking speed, ease of use and reliability.",
  },
  {
    title: "Get your video",
    text: "Three problems and three fixes, explained in plain language. Hiring us is optional.",
  },
];

export function RescueSteps({ short = false }: { short?: boolean }) {
  const steps = short ? shortSteps : fullSteps;
  return (
    <ol className={`rescue-steps ${short ? "is-short" : ""}`} id="how">
      {steps.map(({ title, text }, index) => (
        <li key={title} data-reveal>
          <i aria-hidden>{index + 1}</i>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  );
}

export function Rescue() {
  return (
    <section id="review" className="band rescue">
      <div className="section-head">
        <p className="section-label">FREE REVIEW</p>
        <h2>Is your website or app costing you customers?</h2>
        <p className="lead">
          Find out with our free App &amp; Website Rescue review. A developer records a{" "}
          <span className="whitespace-nowrap">5-minute</span> video showing three problems that could be
          holding you back, and how to fix them.
        </p>
      </div>
      <AuditPreview compact />
      <RescueSteps short />
      <div className="rescue-end">
        <p>The video is yours to keep. Use it with any team you like.</p>
        <DialogButton dialog="review" className="btn btn-light">
          Get your free review <ArrowRight className="icon" aria-hidden />
        </DialogButton>
      </div>
    </section>
  );
}
