import { SceneRings } from "./SceneRings";

export function CustomSoftwareScene() {
  return (
    <>
      <SceneRings />
      <g className="pop" style={{ "--w": "0s" } as React.CSSProperties}>
        <rect x="90" y="42" width="94" height="70" rx="14" fill="#fff" />
        <rect x="104" y="60" width="40" height="9" rx="4" fill="#1F4FE0" />
        <rect x="104" y="78" width="62" height="9" rx="4" fill="#B9CBFA" />
      </g>
      <g className="pop" style={{ "--w": "0.14s" } as React.CSSProperties}>
        <rect x="196" y="42" width="94" height="70" rx="14" fill="#5B84F2" />
        <rect x="210" y="60" width="40" height="9" rx="4" fill="#9DBBFF" />
        <rect x="210" y="78" width="62" height="9" rx="4" fill="#ffffff55" />
      </g>
      <g className="pop" style={{ "--w": "0.28s" } as React.CSSProperties}>
        <rect x="302" y="42" width="94" height="70" rx="14" fill="#0B1B3F" />
        <rect x="316" y="60" width="40" height="9" rx="4" fill="#9DBBFF" />
        <rect x="316" y="78" width="62" height="9" rx="4" fill="#ffffff55" />
      </g>
      <g className="pop" style={{ "--w": "0.42000000000000004s" } as React.CSSProperties}>
        <rect x="90" y="124" width="94" height="70" rx="14" fill="#0B1B3F" />
        <rect x="104" y="142" width="40" height="9" rx="4" fill="#9DBBFF" />
        <rect x="104" y="160" width="62" height="9" rx="4" fill="#ffffff55" />
      </g>
      <g className="pop" style={{ "--w": "0.56s" } as React.CSSProperties}>
        <rect x="302" y="124" width="94" height="70" rx="14" fill="#fff" />
        <rect x="316" y="142" width="40" height="9" rx="4" fill="#1F4FE0" />
        <rect x="316" y="160" width="62" height="9" rx="4" fill="#B9CBFA" />
      </g>
      <g className="pop" style={{ "--w": "0.7000000000000001s" } as React.CSSProperties}>
        <rect x="90" y="206" width="94" height="70" rx="14" fill="#5B84F2" />
        <rect x="104" y="224" width="40" height="9" rx="4" fill="#9DBBFF" />
        <rect x="104" y="242" width="62" height="9" rx="4" fill="#ffffff55" />
      </g>
      <g className="pop" style={{ "--w": "0.8400000000000001s" } as React.CSSProperties}>
        <rect x="196" y="206" width="94" height="70" rx="14" fill="#fff" />
        <rect x="210" y="224" width="40" height="9" rx="4" fill="#1F4FE0" />
        <rect x="210" y="242" width="62" height="9" rx="4" fill="#B9CBFA" />
      </g>
      <g className="pop" style={{ "--w": "0.9800000000000001s" } as React.CSSProperties}>
        <rect x="302" y="206" width="94" height="70" rx="14" fill="#5B84F2" />
        <rect x="316" y="224" width="40" height="9" rx="4" fill="#9DBBFF" />
        <rect x="316" y="242" width="62" height="9" rx="4" fill="#ffffff55" />
      </g>
      <rect x="196" y="124" width="94" height="70" rx="14" fill="#9DBBFF" />
      <text x="243" y="156" fill="#0B1B3F" fontSize="15" fontWeight="600" textAnchor="middle">
        Your
      </text>
      <text x="243" y="175" fill="#0B1B3F" fontSize="15" fontWeight="600" textAnchor="middle">
        workflow
      </text>
    </>
  );
}
