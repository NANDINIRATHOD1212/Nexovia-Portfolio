import type { ContentBlock } from "@/content/insights";

export function ContentBlocks({ blocks }: { blocks: ContentBlock[] }) {
  return blocks.map((block, index) => {
    if ("heading" in block) return <h2 key={index}>{block.heading}</h2>;
    if ("list" in block)
      return (
        <ul key={index}>
          {block.list.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    return <p key={index}>{block.text}</p>;
  });
}
