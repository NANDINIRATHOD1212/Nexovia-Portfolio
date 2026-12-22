import { AgenticAiScene } from "./AgenticAi";

function FixOrRebuild() {
  return (
    <svg viewBox="0 0 640 400" aria-hidden="true">
      <g stroke="#C9D7FB">
        <path d="M0 0V400M0 0H640" />
        <path d="M48 0V400M0 48H640" />
        <path d="M96 0V400M0 96H640" />
        <path d="M144 0V400M0 144H640" />
        <path d="M192 0V400M0 192H640" />
        <path d="M240 0V400M0 240H640" />
        <path d="M288 0V400M0 288H640" />
        <path d="M336 0V400M0 336H640" />
        <path d="M384 0V400M0 384H640" />
        <path d="M432 0V400M0 432H640" />
        <path d="M480 0V400M0 480H640" />
        <path d="M528 0V400M0 528H640" />
        <path d="M576 0V400M0 576H640" />
        <path d="M624 0V400M0 624H640" />
      </g>
      <g className="bob">
        <rect x="236" y="44" width="168" height="320" rx="34" fill="#1F4FE0" />
        <rect x="248" y="56" width="144" height="296" rx="24" fill="#fff" />
        <rect x="290" y="66" width="60" height="9" rx="5" fill="#1F4FE0" />
        <rect x="266" y="98" width="108" height="66" rx="12" fill="#1F4FE0" />
        <rect x="266" y="180" width="108" height="18" rx="9" fill="#9DBBFF" />
        <rect x="266" y="210" width="66" height="18" rx="9" fill="#9DBBFF" />
        <rect x="266" y="246" width="108" height="18" rx="9" fill="#E6EDFF" />
      </g>
      <g className="bob bob-reverse">
        <circle cx="404" cy="300" r="58" fill="#fff" />
        <circle cx="404" cy="300" r="50" fill="#1F4FE0" />
        <path
          d="M384 290a22 22 0 1 1 0 22M382 274v17h17"
          fill="none"
          stroke="#fff"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
function NativeOrCross() {
  return (
    <svg viewBox="60 30 360 260" aria-hidden="true">
      <g transform="rotate(-8 180 160)">
        <rect x="112" y="48" width="124" height="224" rx="24" fill="#1F4FE0" />
        <rect x="120" y="56" width="108" height="208" rx="17" fill="#E6EDFF" />
        <rect x="134" y="82" width="80" height="40" rx="9" fill="#9DBBFF" />
        <rect x="134" y="134" width="80" height="13" rx="6" fill="#B9CBFA" />
      </g>
      <g transform="rotate(8 300 170)">
        <rect x="244" y="58" width="124" height="224" rx="24" fill="#1F4FE0" />
        <rect x="260" y="90" width="92" height="40" rx="9" fill="#9DBBFF" />
        <rect x="260" y="142" width="92" height="13" rx="6" fill="#7FA2F8" />
      </g>
      <circle cx="240" cy="174" r="34" fill="#fff" />
      <circle cx="240" cy="174" r="28" fill="#E6EDFF" />
      <text x="240" y="180" fill="#1F4FE0" fontSize="18" fontWeight="600" textAnchor="middle">
        VS
      </text>
    </svg>
  );
}
function AutomationOrAgent() {
  return (
    <svg viewBox="8 16 464 278" aria-hidden="true">
      <AgenticAiScene />
    </svg>
  );
}

const art: Record<string, () => React.JSX.Element> = {
  "fix-or-rebuild": FixOrRebuild,
  "native-or-cross-platform": NativeOrCross,
  "automation-or-agent": AutomationOrAgent,
};

export function InsightArt({ slug }: { slug: string }) {
  const Art = art[slug];
  return Art ? <Art /> : null;
}
