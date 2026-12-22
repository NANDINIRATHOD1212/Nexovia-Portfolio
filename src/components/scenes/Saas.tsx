import { SceneRings } from "./SceneRings";

export function SaasScene() {
  return (
    <>
      <SceneRings />
      <g className="pop" style={{ "--w": "0s" } as React.CSSProperties}>
        <path d="M178 138L318 196L178 254L38 196Z" fill="#0B1B3F" />
        <path d="M38 196v14L178 268V254ZM318 196v14L178 268V254Z" fill="#071230" />
      </g>
      <path
        d="M318 200H346"
        fill="none"
        stroke="#9DBBFF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g className="pop" style={{ "--w": "0.3s" } as React.CSSProperties}>
        <path d="M178 80L318 138L178 196L38 138Z" fill="#5B84F2" />
        <path d="M38 138v14L178 210V196ZM318 138v14L178 210V196Z" fill="#3E66D9" />
      </g>
      <path
        d="M318 142H346"
        fill="none"
        stroke="#9DBBFF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g className="pop" style={{ "--w": "0.6s" } as React.CSSProperties}>
        <path d="M178 22L318 80L178 138L38 80Z" fill="#fff" />
        <path d="M38 80v14L178 152V138ZM318 80v14L178 152V138Z" fill="#C9D7FB" />
      </g>
      <path
        d="M318 84H346"
        fill="none"
        stroke="#9DBBFF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text x="354" y="89" fill="#fff" fontSize="16" fontWeight="600">
        Tenants
      </text>
      <text x="354" y="147" fill="#fff" fontSize="16" fontWeight="600">
        Billing
      </text>
      <text x="354" y="205" fill="#fff" fontSize="16" fontWeight="600">
        Core
      </text>
      <circle cx="134" cy="80" r="9" fill="#1F4FE0" />
      <circle cx="178" cy="62" r="9" fill="#1F4FE0" />
      <circle cx="222" cy="80" r="9" fill="#1F4FE0" />
      <circle cx="178" cy="98" r="9" fill="#1F4FE0" />
    </>
  );
}
