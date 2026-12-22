/** Third-party and social logos, stored once in /public/brand-icons.svg. */
export function BrandIcon({ name, className = "" }: { name: string; className?: string }) {
  return (
    <svg className={`brand-icon ${className}`} aria-hidden>
      <use href={`/brand-icons.svg#${name}`} />
    </svg>
  );
}
