import { automationOrAgent } from "./articles/automation-or-agent";
import { fixOrRebuild } from "./articles/fix-or-rebuild";
import { nativeOrCrossPlatform } from "./articles/native-or-cross-platform";
import type { ContentBlock, Insight } from "./articles/types";

export type { ContentBlock, Insight };

/** Guides in the order they appear on /insights. The text of each is in the articles folder. */
export const insights: Insight[] = [fixOrRebuild, nativeOrCrossPlatform, automationOrAgent];

export const getInsight = (slug: string) => insights.find((insight) => insight.slug === slug);

/** Reading time at about 200 words a minute, counted from the text itself. Sources are left out. */
export function readingMinutes({ body }: Insight) {
  const text = body
    .filter((block) => !("sources" in block))
    .flatMap((block) => Object.values(block))
    .flatMap((value) => (typeof value === "string" ? value : Object.values(value).flat(2)))
    .join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
}
