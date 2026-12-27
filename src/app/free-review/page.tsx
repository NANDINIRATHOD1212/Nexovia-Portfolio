import { ArrowRight } from "lucide-react";
import { ReviewForm } from "@/components/forms/ReviewForm";
import { AuditPreview } from "@/components/sections/AuditPreview";
import { RescueSteps } from "@/components/sections/Rescue";
import { PageHero } from "@/components/ui/PageHero";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Free Website and App Review",
  description:
    "Send us your website or app. A developer records a short video showing three problems that could be costing you customers, and how to fix them. Free, with no obligation.",
  path: "/free-review",
});

/** Landing page for the RESCUE campaign. Use /free-review as the link in social posts. */
export default function FreeReviewPage() {
  return (
    <>
      <PageHero
        label="FREE REVIEW"
        title="Find out what your website or app could do better"
        intro={
          <p>
            A developer spends about 30 minutes on your website or app, then records a short video covering
            three problems that could be costing you customers, and how to fix them. It is free, with no
            obligation to hire us.
          </p>
        }
        back={{ href: "/", label: "Home" }}
      />
      <section className="band">
        <div className="panel-page">
          <div className="panel-intro">
            <h2>What to send us</h2>
            <p className="lead">
              A link to your website or app, and the problem that bothers you most. For example: people visit
              but don’t enquire, or they leave before paying.
            </p>
            <p className="lead mt-4">
              You keep the video. Use it with any team you like, or ask us for a written quote.
            </p>
          </div>
          <div className="panel" id="request">
            <h2 className="panel-title">Request your review</h2>
            <ReviewForm />
          </div>
        </div>
      </section>
      <section id="review" className="band rescue">
        <div className="section-head">
          <p className="section-label">WHAT TO EXPECT</p>
          <h2>What a review covers</h2>
          <p className="lead">
            Four areas, explained in plain language. This example uses an invented shop to show what we look
            for.
          </p>
        </div>
        <AuditPreview />
        <RescueSteps />
        <div className="rescue-end">
          <p>The video is yours to keep. Use it with any team you like.</p>
          <a href="#request" className="btn btn-light">
            Request your free review <ArrowRight className="icon" aria-hidden />
          </a>
        </div>
      </section>
    </>
  );
}
