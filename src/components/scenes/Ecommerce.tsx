import { ShoppingBag } from "lucide-react";
import { SceneRings } from "./SceneRings";

export function EcommerceScene() {
  return (
    <>
      <SceneRings />
      <g className="bob">
        <rect x="40" y="36" width="176" height="238" rx="18" fill="#fff" />
        <rect x="54" y="50" width="148" height="118" rx="11" fill="#E6EDFF" />
        <ShoppingBag x={98} y={76} size={62} color="#1F4FE0" />
        <rect x="54" y="182" width="100" height="11" rx="5" fill="#0B1B3F" />
        <rect x="54" y="202" width="64" height="11" rx="5" fill="#9DBBFF" />
        <rect x="54" y="228" width="148" height="32" rx="16" fill="#1F4FE0" />
        <text x="128" y="249" fill="#fff" fontSize="14" fontWeight="600" textAnchor="middle">
          Add to cart
        </text>
      </g>
      <path
        d="M222 150H256"
        fill="none"
        stroke="#9DBBFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="6 6"
        className="dash-flow"
      />
      <g className="bob bob-reverse">
        <rect x="260" y="66" width="186" height="182" rx="18" fill="#0B1B3F" />
        <text x="280" y="98" fill="#fff" fontSize="16" fontWeight="600">
          Checkout
        </text>
        <g className="pop" style={{ "--w": "0.3s" } as React.CSSProperties}>
          <circle cx="291" cy="128" r="11" fill="#1F4FE0" />
          <path
            d="M286 128l4 4 7-8"
            fill="none"
            stroke="#fff"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="314" y="133" fill="#9DBBFF" fontSize="15" fontWeight="600">
            Address
          </text>
        </g>
        <g className="pop" style={{ "--w": "0.7s" } as React.CSSProperties}>
          <circle cx="291" cy="166" r="11" fill="#1F4FE0" />
          <path
            d="M286 166l4 4 7-8"
            fill="none"
            stroke="#fff"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="314" y="171" fill="#9DBBFF" fontSize="15" fontWeight="600">
            Delivery
          </text>
        </g>
        <g className="pop" style={{ "--w": "1.1s" } as React.CSSProperties}>
          <circle cx="291" cy="204" r="11" fill="#fff" />
          <circle cx="291" cy="204" r="5" fill="#1F4FE0" />
          <text x="314" y="209" fill="#fff" fontSize="15" fontWeight="600">
            Payment
          </text>
        </g>
      </g>
    </>
  );
}
