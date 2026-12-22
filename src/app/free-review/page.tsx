import { ReviewForm } from "@/components/forms/ReviewForm";
import { AuditPreview } from "@/components/sections/AuditPreview";
import { RescueSteps } from "@/components/sections/Rescue";
import { PageHero } from "@/components/ui/PageHero";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Free Website and App Review",
  description:
    "Send us your website or app. A developer records a short video showing three problems and how to fix them. Free, with no obligation.",
  path: "/free-review",
});

/** Landing page for the RESCUE campaign. Use /free-review as the link in social posts. */
export default function FreeReviewPage() {
  return (
    <>
      <PageHero
        title="Get your free app or website review"
        intro={
          <p>
            A developer spends about 30 minutes on your product, then records a short video covering three
            problems and how to fix them. No obligation to hire us.
          </p>
        }
        back={{ href: "/", label: "Home" }}
      />
      <section className="band">
        <div className="panel-page">
          <div>
            <h2 className="mb-4 text-[28px]">What to send us</h2>
            <p className="lead">
              A link to your website or app, and the problem that bothers you most. The clearer the problem,
              the more useful the review.
            </p>
            <p className="lead mt-4">
              You keep the video. Use it with any team you like, or ask us for a written quote.
            </p>
          </div>
          <div className="panel">
            <ReviewForm />
          </div>
        </div>
      </section>
      <section id="approach" className="band">
        <h2 className="mb-10">What a review covers</h2>
        <AuditPreview />
        <RescueSteps />
      </section>
    </>
  );
}
