import { SceneRings } from "./SceneRings";

export function GenerativeAiScene() {
  return (
    <>
      <SceneRings />
      <g className="bob">
        <rect x="34" y="40" width="128" height="168" rx="14" fill="#5B84F2" />
        <rect x="22" y="52" width="128" height="168" rx="14" fill="#E6EDFF" />
        <rect x="40" y="78" width="88" height="9" rx="4" fill="#B9CBFA" />
        <rect x="40" y="102" width="70" height="9" rx="4" fill="#B9CBFA" />
        <rect x="40" y="126" width="92" height="9" rx="4" fill="#1F4FE0" />
        <rect x="40" y="150" width="58" height="9" rx="4" fill="#B9CBFA" />
        <rect x="40" y="174" width="80" height="9" rx="4" fill="#B9CBFA" />
        <text x="40" y="206" fill="#0B1B3F" fontSize="14" fontWeight="600">
          Your docs
        </text>
      </g>
      <path
        d="M156 136C190 136 190 96 214 96"
        fill="none"
        stroke="#9DBBFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="6 6"
        className="dash-flow"
      />
      <g className="pop">
        <rect x="214" y="44" width="236" height="52" rx="16" fill="#0B1B3F" />
        <text x="234" y="76" fill="#fff" fontSize="14.5" fontWeight="600">
          What is our refund policy?
        </text>
      </g>
      <g className="pop" style={{ "--w": ".5s" } as React.CSSProperties}>
        <rect x="192" y="120" width="258" height="132" rx="18" fill="#fff" />
        <circle cx="220" cy="150" r="13" fill="#1F4FE0" />
        <path
          d="M215 156v-10l10 10v-9"
          fill="none"
          stroke="#fff"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="242" y="155" fill="#0B1B3F" fontSize="14.5" fontWeight="600">
          Refunds within 30 days,
        </text>
        <text x="242" y="177" fill="#0B1B3F" fontSize="14.5" fontWeight="600">
          with proof of purchase.
        </text>
        <rect x="242" y="200" width="84" height="28" rx="14" fill="#E6EDFF" />
        <text x="255" y="219" fill="#1F4FE0" fontSize="13" fontWeight="600">
          Policy p.4
        </text>
        <rect x="334" y="200" width="74" height="28" rx="14" fill="#E6EDFF" />
        <text x="348" y="219" fill="#1F4FE0" fontSize="13" fontWeight="600">
          FAQ 12
        </text>
      </g>
    </>
  );
}
