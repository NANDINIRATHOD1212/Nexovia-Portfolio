import { SceneRings } from "./SceneRings";

export function MobileAppsScene() {
  return (
    <>
      <SceneRings />
      <g className="bob">
        <g transform="rotate(-9 170 160)">
          <rect x="104" y="40" width="132" height="252" rx="24" fill="#fff" />
          <rect x="114" y="50" width="112" height="232" rx="16" fill="#E6EDFF" />
          <rect x="124" y="64" width="92" height="70" rx="10" fill="#1F4FE0" />
          <rect x="124" y="146" width="92" height="12" rx="6" fill="#9DBBFF" />
          <rect x="124" y="166" width="60" height="12" rx="6" fill="#9DBBFF" />
          <rect x="124" y="190" width="42" height="42" rx="10" fill="#fff" />
          <rect x="174" y="190" width="42" height="42" rx="10" fill="#fff" />
          <rect x="124" y="246" width="92" height="24" rx="12" fill="#0B1B3F" />
        </g>
      </g>
      <g className="bob bob-reverse">
        <g transform="rotate(8 312 170)">
          <rect x="246" y="46" width="132" height="252" rx="24" fill="#0B1B3F" />
          <rect x="256" y="56" width="112" height="232" rx="16" fill="#16295A" />
          <circle cx="312" cy="122" r="38" fill="#1F4FE0" />
          <path
            d="M296 123l11 11 21-22"
            fill="none"
            stroke="#fff"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="272" y="176" width="80" height="12" rx="6" fill="#9DBBFF" />
          <rect x="284" y="196" width="56" height="10" rx="5" fill="#4C65A6" />
          <rect x="266" y="232" width="92" height="34" rx="17" fill="#fff" />
          <text x="312" y="254" fill="#1F4FE0" fontSize="14" fontWeight="600" textAnchor="middle">
            Done
          </text>
        </g>
      </g>
    </>
  );
}
