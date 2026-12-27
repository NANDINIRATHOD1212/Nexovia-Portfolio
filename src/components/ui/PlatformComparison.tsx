import Link from "next/link";
import { platformComparison } from "@/content/service-pages/automation";

/** n8n, Zapier and Make side by side. A table on wide screens, one block per platform on phones. */
export function PlatformComparison({ current }: { current: string }) {
  const { columns, rows } = platformComparison;
  return (
    <div className="platforms">
      {columns.map(({ name, slug }, column) => (
        <div className={slug === current ? "is-current" : ""} key={slug}>
          <h3>{slug === current ? name : <Link href={`/services/${slug}`}>{name}</Link>}</h3>
          <dl>
            {rows.map((row) => (
              <div key={row.name}>
                <dt>{row.name}</dt>
                <dd>{row.values[column]}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}
