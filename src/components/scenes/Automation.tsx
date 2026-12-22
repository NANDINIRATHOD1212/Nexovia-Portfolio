import { Mail, FileText, ShoppingCart, Workflow } from "lucide-react";
import { SceneRings } from "./SceneRings";

export function AutomationScene() {
  return (
    <>
      <SceneRings />
      <path
        d="M98 62C150 62 150 155 196 155"
        fill="none"
        stroke="#9DBBFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="6 6"
        className="dash-flow"
      />
      <g className="pop" style={{ "--w": "0s" } as React.CSSProperties}>
        <circle cx="70" cy="62" r="30" fill="#fff" />
        <Mail x={57} y={49} size={26} color="#1F4FE0" />
      </g>
      <path
        d="M98 155C150 155 150 155 196 155"
        fill="none"
        stroke="#9DBBFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="6 6"
        className="dash-flow"
      />
      <g className="pop" style={{ "--w": "0.2s" } as React.CSSProperties}>
        <circle cx="70" cy="155" r="30" fill="#fff" />
        <FileText x={57} y={142} size={26} color="#1F4FE0" />
      </g>
      <path
        d="M98 248C150 248 150 155 196 155"
        fill="none"
        stroke="#9DBBFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="6 6"
        className="dash-flow"
      />
      <g className="pop" style={{ "--w": "0.4s" } as React.CSSProperties}>
        <circle cx="70" cy="248" r="30" fill="#fff" />
        <ShoppingCart x={57} y={235} size={26} color="#1F4FE0" />
      </g>
      <circle cx="240" cy="155" r="50" fill="#0B1B3F" />
      <Workflow x={216} y={131} size={48} color="#fff" />
      <path
        d="M290 155C310 155 306 84 326 84"
        fill="none"
        stroke="#9DBBFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="6 6"
        className="dash-flow"
      />
      <g className="pop" style={{ "--w": "0.9s" } as React.CSSProperties}>
        <rect x="326" y="63" width="138" height="42" rx="21" fill="#fff" />
        <text x="395" y="89" fill="#0B1B3F" fontSize="14" fontWeight="600" textAnchor="middle">
          CRM updated
        </text>
      </g>
      <path
        d="M290 155C310 155 306 155 326 155"
        fill="none"
        stroke="#9DBBFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="6 6"
        className="dash-flow"
      />
      <g className="pop" style={{ "--w": "1.15s" } as React.CSSProperties}>
        <rect x="326" y="134" width="138" height="42" rx="21" fill="#fff" />
        <text x="395" y="160" fill="#0B1B3F" fontSize="14" fontWeight="600" textAnchor="middle">
          Team notified
        </text>
      </g>
      <path
        d="M290 155C310 155 306 226 326 226"
        fill="none"
        stroke="#9DBBFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="6 6"
        className="dash-flow"
      />
      <g className="pop" style={{ "--w": "1.4s" } as React.CSSProperties}>
        <rect x="326" y="205" width="138" height="42" rx="21" fill="#fff" />
        <text x="395" y="231" fill="#0B1B3F" fontSize="14" fontWeight="600" textAnchor="middle">
          Invoice ready
        </text>
      </g>
    </>
  );
}
