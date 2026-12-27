import type { ReactNode } from "react";
import Image from "next/image";
import {
  ChevronDown,
  Heart,
  Lock,
  Menu,
  RotateCcw,
  Search,
  ShieldCheck,
  ShoppingBag,
  Truck,
  UserRound,
} from "lucide-react";
import type { Finding, Spot } from "@/content/audit";

type Props = { findings: Finding[]; active: number | null; onActive: (index: number | null) => void };

/**
 * A product page from an invented furniture shop, marked up the way a reviewer would.
 * The page really contains the problems listed beside it, such as the missing price.
 * Photo: Unsplash, free for commercial use.
 */
export function SampleStore({ findings, active, onActive }: Props) {
  /** Outlines and numbers its content when one of the current findings points to it. */
  const mark = (spot: Spot, children: ReactNode) => {
    const index = findings.findIndex((finding) => finding.spot === spot);
    if (index < 0) return <div className={`spot spot-${spot}`}>{children}</div>;
    return (
      <div
        className={`spot spot-${spot} is-marked ${active === index ? "is-hot" : ""}`}
        onPointerEnter={() => onActive(index)}
        onPointerLeave={() => onActive(null)}
      >
        {children}
        <b className="spot-number">{index + 1}</b>
      </div>
    );
  };

  return (
    <div className="store" aria-hidden="true">
      <div className="store-browser">
        <i></i>
        <i></i>
        <i></i>
        {mark(
          "address",
          <span className="store-url">
            <Lock className="icon" />
            larchandlinen.example/dining/marlow-chair
          </span>,
        )}
      </div>
      {mark("promo", <p className="store-promo">Free delivery on orders over $150</p>)}
      <div className="store-header">
        <Menu className="icon store-burger" />
        <span className="store-logo">Larch &amp; Linen</span>
        <div className="store-nav">
          <span>Living</span>
          <span className="is-current">Dining</span>
          <span>Bedroom</span>
          <span>Lighting</span>
        </div>
        {mark(
          "menu",
          <span className="store-more">
            More <ChevronDown className="icon" />
          </span>,
        )}
        <div className="store-icons">
          <Search className="icon" />
          <UserRound className="icon" />
          <ShoppingBag className="icon" />
        </div>
      </div>
      <div className="store-product">
        <div className="store-gallery">
          {mark(
            "image",
            <Image
              src="/review/dining-chair.jpg"
              alt=""
              fill
              sizes="(max-width: 980px) 90vw, 420px"
              className="store-photo"
            />,
          )}
          <div className="store-thumbs">
            {["dining-chair", "dining-chair-back", "dining-chair-seat"].map((name, index) => (
              <span key={name} className={index === 0 ? "is-current" : ""}>
                <Image src={`/review/${name}.jpg`} alt="" fill sizes="64px" />
              </span>
            ))}
          </div>
        </div>
        <div className="store-details">
          <p className="store-crumbs">Home / Dining / Chairs</p>
          <p className="store-title">Marlow Dining Chair</p>
          {mark("price", <p className="store-price">Price shown at checkout</p>)}
          {mark(
            "description",
            <p className="store-description">
              A comfortable, high-backed chair for long dinners. Woven grey upholstery on a solid wood frame.
            </p>,
          )}
          <div className="store-colours">
            <p className="store-option">
              Colour: <span>Pebble grey</span>
            </p>
            <div className="store-swatches">
              <i className="is-current" style={{ background: "#9b9794" }}></i>
              <i style={{ background: "#d9cfbf" }}></i>
              <i style={{ background: "#4b5a4e" }}></i>
            </div>
          </div>
          <div className="store-actions">
            <span className="store-wishlist">
              <Heart className="icon" /> Add to wishlist
            </span>
            {mark("buy", <span className="store-buy">Buy now</span>)}
          </div>
          {mark(
            "account",
            <p className="store-account">
              <UserRound className="icon" />
              <span>
                You need an account to check out. <u>Register</u>
              </span>
            </p>,
          )}
          <div className="store-assurance">
            <span>
              <Truck className="icon" /> Delivered in 5–7 days
            </span>
            <span>
              <RotateCcw className="icon" /> 30-day returns
            </span>
            {mark(
              "payment",
              <span>
                <ShieldCheck className="icon" /> Secure card payment
              </span>,
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
