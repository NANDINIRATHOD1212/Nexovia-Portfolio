import { Bot } from "lucide-react";
import { SceneRings } from "./SceneRings";

export function AgenticAiScene() {
  return (
    <>
      <SceneRings />
      <ellipse
        cx="240"
        cy="155"
        rx="158"
        ry="92"
        fill="none"
        stroke="#9DBBFF"
        strokeWidth="2.5"
        strokeDasharray="6 6"
        className="dash-flow"
      />
      <g className="orbit-x">
        <g className="orbit-y">
          <circle cx="240" cy="155" r="8" fill="#fff" />
        </g>
      </g>
      <circle cx="240" cy="155" r="44" fill="#fff" />
      <Bot x={215} y={130} size={50} color="#1F4FE0" />
      <g className="pop" style={{ "--w": "0s" } as React.CSSProperties}>
        <rect x="203" y="42" width="74" height="42" rx="21" fill="#fff" />
        <text x="240" y="68" fill="#1F4FE0" fontSize="15" fontWeight="600" textAnchor="middle">
          Plan
        </text>
      </g>
      <g className="pop" style={{ "--w": "0.35s" } as React.CSSProperties}>
        <rect x="344" y="134" width="108" height="42" rx="21" fill="#0B1B3F" />
        <text x="398" y="160" fill="#fff" fontSize="15" fontWeight="600" textAnchor="middle">
          Use tools
        </text>
      </g>
      <g className="pop" style={{ "--w": "0.7s" } as React.CSSProperties}>
        <rect x="198" y="226" width="84" height="42" rx="21" fill="#fff" />
        <text x="240" y="252" fill="#1F4FE0" fontSize="15" fontWeight="600" textAnchor="middle">
          Check
        </text>
      </g>
      <g className="pop" style={{ "--w": "1.0499999999999998s" } as React.CSSProperties}>
        <rect x="44" y="134" width="76" height="42" rx="21" fill="#0B1B3F" />
        <text x="82" y="160" fill="#fff" fontSize="15" fontWeight="600" textAnchor="middle">
          Goal
        </text>
      </g>
    </>
  );
}
