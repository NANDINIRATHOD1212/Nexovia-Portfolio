import { ArrowRight } from "lucide-react";
import { AuditPreview } from "@/components/sections/AuditPreview";
import { DialogButton } from "@/components/ui/DialogButton";

const steps = [
  {
    title: "Share your website or app",
    text: "Send us the link and tell us the biggest problem you’re facing.",
  },
  {
    title: "We review it",
    text: "A developer spends about 30 minutes checking performance, usability and technical quality.",
  },
  {
    title: "You get a video",
    text: "A recording of about five minutes explains three important problems and how to fix them.",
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

export function RescueSteps() {
  return (
    <ol className="rescue-steps" id="how">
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
    <section id="approach" className="band">
      <div className="section-head">
        <h2>Is your website or app holding your business back?</h2>
        <p className="lead">
          Send us your website or mobile app. A developer reviews it and records a short video showing three
          technical, performance or usability problems, with practical ways to fix them. The review is free,
          and hiring us is optional.
        </p>
      </div>
      <AuditPreview />
      <RescueSteps />
      <div className="rescue-end">
        <p>
          See how we work before you commit. The video is yours to keep, and you can use it with any team you
          like.
        </p>
        <div className="button-row">
          <DialogButton dialog="review" className="btn btn-light">
            Get your free review <ArrowRight className="icon" aria-hidden />
          </DialogButton>
          <a className="btn btn-ghost" href="#how">
            See how it works
          </a>
        </div>
      </div>
    </section>
  );
}
