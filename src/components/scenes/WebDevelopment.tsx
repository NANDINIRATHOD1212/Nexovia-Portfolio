import { SceneRings } from "./SceneRings";

export function WebDevelopmentScene() {
  return (
    <>
      <SceneRings />
      <g className="bob">
        <rect x="34" y="42" width="352" height="222" rx="16" fill="#fff" />
        <circle cx="54" cy="60" r="4.5" fill="#9DBBFF" />
        <circle cx="69" cy="60" r="4.5" fill="#9DBBFF" />
        <circle cx="84" cy="60" r="4.5" fill="#9DBBFF" />
        <path
          d="M34 78H386"
          fill="none"
          stroke="#E6EDFF"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="48" y="92" width="62" height="158" rx="9" fill="#E6EDFF" />
        <rect x="58" y="106" width="42" height="9" rx="4" fill="#1F4FE0" />
        <rect x="58" y="130" width="42" height="9" rx="4" fill="#B9CBFA" />
        <rect x="58" y="154" width="42" height="9" rx="4" fill="#B9CBFA" />
        <rect x="58" y="178" width="42" height="9" rx="4" fill="#B9CBFA" />
        <rect x="124" y="92" width="74" height="48" rx="9" fill="#1F4FE0" />
        <rect x="134" y="104" width="30" height="7" rx="3" fill="#9DBBFF" />
        <rect x="134" y="118" width="48" height="10" rx="4" fill="#fff" />
        <rect x="208" y="92" width="74" height="48" rx="9" fill="#E6EDFF" />
        <rect x="218" y="104" width="30" height="7" rx="3" fill="#B9CBFA" />
        <rect x="218" y="118" width="48" height="10" rx="4" fill="#1F4FE0" />
        <rect x="292" y="92" width="74" height="48" rx="9" fill="#E6EDFF" />
        <rect x="302" y="104" width="30" height="7" rx="3" fill="#B9CBFA" />
        <rect x="302" y="118" width="48" height="10" rx="4" fill="#1F4FE0" />
        <rect x="124" y="152" width="242" height="98" rx="9" fill="#E6EDFF" />
        <path
          d="M138 232L178 204L214 214L256 178L300 190L350 164"
          fill="none"
          stroke="#1F4FE0"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g className="bob bob-reverse">
        <rect x="312" y="206" width="146" height="62" rx="10" fill="#0B1B3F" />
        <circle cx="336" cy="237" r="12" fill="#1F4FE0" />
        <path
          d="M330.5 237l4 4 7-8"
          fill="none"
          stroke="#fff"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="356" y="234" fill="#fff" fontSize="13" fontWeight="600">
          New enquiry
        </text>
        <rect x="356" y="243" width="66" height="7" rx="3.5" fill="#4C65A6" />
      </g>
    </>
  );
}
