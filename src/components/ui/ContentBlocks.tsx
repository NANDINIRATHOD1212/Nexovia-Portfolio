import { Fragment } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ContentBlock } from "@/content/insights";
import { site } from "@/content/site";

/** Turns a heading into an id. The prefix keeps it apart from page sections such as #contact. */
export const headingId = (heading: string) =>
  `text-${heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}`;

/** Shows our email address as a link wherever it appears in the text. */
function TextWithEmail({ text }: { text: string }) {
  const [before, ...rest] = text.split(site.email);
  if (!rest.length) return text;
  return (
    <>
      {before}
      <a href={`mailto:${site.email}`}>{site.email}</a>
      {rest.join(site.email)}
    </>
  );
}

/** Turns **bold** and [links](/page) into elements. */
function RichText({ text }: { text: string }) {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((part, index) => {
    if (part.startsWith("**")) return <b key={index}>{part.slice(2, -2)}</b>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link)
      return (
        <Link key={index} href={link[2]}>
          {link[1]}
        </Link>
      );
    return (
      <Fragment key={index}>
        <TextWithEmail text={part} />
      </Fragment>
    );
  });
}

export function ContentBlocks({ blocks }: { blocks: ContentBlock[] }) {
  return blocks.map((block, index) => {
    if ("heading" in block)
      return (
        <h2 key={index} id={headingId(block.heading)}>
          {block.heading}
        </h2>
      );
    if ("subheading" in block) return <h3 key={index}>{block.subheading}</h3>;
    if ("steps" in block)
      return (
        <ol key={index}>
          {block.steps.map((item) => (
            <li key={item}>
              <RichText text={item} />
            </li>
          ))}
        </ol>
      );
    if ("table" in block) {
      const { caption, columns, rows } = block.table;
      // Roles are repeated because phones show the table as blocks, which hides its meaning from screen readers
      return (
        <table key={index} role="table">
          <caption>{caption}</caption>
          <thead role="rowgroup">
            <tr role="row">
              {columns.map((column) => (
                <th key={column} scope="col" role="columnheader">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup">
            {rows.map(([name, ...cells]) => (
              <tr key={name} role="row">
                <th scope="row" role="rowheader">
                  {name}
                </th>
                {cells.map((cell, column) => (
                  <td key={columns[column + 1]} role="cell" data-label={columns[column + 1]}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );
    }
    if ("cta" in block)
      return (
        <div className="article-cta" key={index}>
          <p>{block.cta.text}</p>
          <Link className="text-link" href={block.cta.href}>
            {block.cta.label} <ArrowRight className="icon" aria-hidden />
          </Link>
        </div>
      );
    if ("sources" in block)
      return (
        <Fragment key={index}>
          <h2 id={headingId("Sources")}>Sources</h2>
          <ul className="article-sources">
            {block.sources.map(({ title, publisher, url }) => (
              <li key={url}>
                <a href={url} target="_blank" rel="noopener">
                  {title}
                </a>
                , {publisher}
              </li>
            ))}
          </ul>
        </Fragment>
      );
    if ("list" in block)
      return (
        <ul key={index}>
          {block.list.map((item) => (
            <li key={item}>
              <RichText text={item} />
            </li>
          ))}
        </ul>
      );
    return (
      <p key={index}>
        <RichText text={block.text} />
      </p>
    );
  });
}
