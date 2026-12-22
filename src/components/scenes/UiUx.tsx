import { SceneRings } from "./SceneRings";

export function UiUxScene() {
  return (
    <>
      <SceneRings />
      <g>
        <rect
          x="34"
          y="50"
          width="190"
          height="212"
          rx="16"
          fill="none"
          stroke="#9DBBFF"
          strokeWidth="2.5"
          strokeDasharray="7 6"
        />
        <rect x="52" y="68" width="154" height="72" rx="8" fill="none" stroke="#9DBBFF" strokeWidth="2" />
        <path
          d="M52 68L206 140M206 68L52 140"
          fill="none"
          stroke="#9DBBFF"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M52 166h150"
          fill="none"
          stroke="#9DBBFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M52 186h90"
          fill="none"
          stroke="#9DBBFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="52" y="214" width="84" height="30" rx="15" fill="none" stroke="#9DBBFF" strokeWidth="2" />
      </g>
      <path
        d="M236 156h22m-8-8l8 8-8 8"
        fill="none"
        stroke="#fff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g className="bob">
        <rect x="270" y="38" width="178" height="226" rx="18" fill="#fff" />
        <rect x="284" y="52" width="150" height="84" rx="11" fill="#1F4FE0" />
        <circle cx="330" cy="110" r="30" fill="#5B84F2" />
        <circle cx="380" cy="112" r="44" fill="#9DBBFF" />
        <rect x="284" y="152" width="140" height="12" rx="6" fill="#0B1B3F" />
        <rect x="284" y="174" width="92" height="10" rx="5" fill="#B9CBFA" />
        <rect x="284" y="206" width="96" height="36" rx="18" fill="#1F4FE0" />
        <text x="332" y="229" fill="#fff" fontSize="14" fontWeight="600" textAnchor="middle">
          Continue
        </text>
      </g>
      <path
        d="M372 222l34 13-14 7-6 15z"
        fill="#0B1B3F"
        stroke="#fff"
        strokeWidth="2.5"
        strokeLinejoin="round"
        className="bob bob-reverse"
      />
    </>
  );
}
