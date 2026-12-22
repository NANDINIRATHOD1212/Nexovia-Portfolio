import Link from "next/link";

/** Official Spark N badge. Geometry matches Logo Concept A in the brand kit. */
export function SparkN({ inverted = false }: { inverted?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden>
      <circle cx="50" cy="50" r="50" fill={inverted ? "#fff" : "#1F4FE0"} />
      <path
        d="M35 70V35L65 70V38.3"
        fill="none"
        stroke={inverted ? "#1F4FE0" : "#fff"}
        strokeWidth="9.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="65" cy="24.9" r="5.9" fill="#9DBBFF" />
    </svg>
  );
}

export function Logo({ inverted, onClick }: { inverted?: boolean; onClick?: () => void }) {
  return (
    <Link className="logo" href="/" onClick={onClick}>
      <SparkN inverted={inverted} />
      <span>
        <b>nexovia</b> <small>TECHNOLOGIES</small>
        <span className="visually-hidden">, home</span>
      </span>
    </Link>
  );
}
