import Image from "next/image";
import { ArrowRight, Check, CircleCheck, Search, ShoppingBag, UserRound } from "lucide-react";
import { DialogButton } from "@/components/ui/DialogButton";

const assurances = [
  "A written quote before any paid work",
  "Direct contact with the people doing it",
  "Support after launch",
];

export function Hero() {
  return (
    <section id="home" className="band">
      <div>
        <p className="section-label">SOLUTIONS FOR GROWING BUSINESSES</p>
        <h1>
          <span>We fix what</span> <span>slows your</span> <span className="text-brand">business down.</span>
        </h1>
        <p className="lead">
          Too few enquiries, too much manual work, tools that don’t talk to each other. We find the cause,
          then build the website, app or automated process that solves it.
        </p>
        <div className="button-row">
          <DialogButton dialog="review" className="btn btn-primary">
            Get your free review <ArrowRight className="icon" aria-hidden />
          </DialogButton>
          <a className="btn btn-secondary" href="#contact">
            Discuss your needs
          </a>
        </div>
        <p className="hero-microcopy">A free 5-minute video on what to fix in your website or app.</p>
        <ul className="hero-assurances" aria-label="What you can count on">
          {assurances.map((item) => (
            <li key={item}>
              <Check className="icon" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </div>
      <HeroExample />
    </section>
  );
}

const orderSteps = ["Payment confirmed", "Stock updated", "Delivery booked", "Customer emailed"];

/**
 * An invented shop as it should work: clear price, clear button, and an order that handles itself.
 * It is the same shop the review section picks apart (see SampleStore). Decorative only.
 * Photo: Unsplash, free for commercial use.
 */
function HeroExample() {
  return (
    <div className="hero-example">
      <div className="hero-scene" aria-hidden="true">
        <div className="hero-shop">
          <div className="hero-shop-bar">
            <b>Larch &amp; Linen</b>
            <span>Living</span>
            <span>Dining</span>
            <span>Bedroom</span>
            <Search className="icon" />
            <UserRound className="icon" />
            <ShoppingBag className="icon" />
          </div>
          <div className="hero-shop-photo">
            <Image
              src="/hero/lounge-chair.jpg"
              alt=""
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 660px) 90vw, 600px"
            />
          </div>
          <div className="hero-shop-product">
            <div>
              <b>Ellis Lounge Chair</b>
              <span>$420, delivery included</span>
            </div>
            <em>Buy now</em>
          </div>
        </div>
        <div className="hero-order">
          <p>New order</p>
          <b>Handled automatically</b>
          <ul>
            {orderSteps.map((step) => (
              <li key={step}>
                <CircleCheck className="icon" />
                {step}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="note">Illustrative example, not a client project</p>
    </div>
  );
}
