import assert from "node:assert/strict";
import { test } from "node:test";
import { legalDefaults, legalDetails } from "../src/content/legal/details.ts";
import { privacy } from "../src/content/legal/privacy.ts";
import { terms } from "../src/content/legal/terms.ts";

const documents = { terms, privacy };
const known = new Set([...Object.keys(legalDetails), ...Object.keys(legalDefaults)]);

test("the legal documents keep their agreed sections, with unique ids", () => {
  assert.equal(terms.sections.length, 31);
  assert.equal(privacy.sections.length, 26);
  for (const { sections } of Object.values(documents))
    assert.equal(new Set(sections.map(({ id }) => id)).size, sections.length);
});

test("every company detail and section link in the legal documents exists", () => {
  for (const [name, { sections }] of Object.entries(documents))
    for (const section of sections)
      for (const clause of section.clauses) {
        const text = JSON.stringify(clause);
        for (const [, detail] of text.matchAll(/\{\{(\w+)\}\}/g)) assert.ok(known.has(detail), detail);
        for (const [, link] of text.matchAll(/\[\[([\w:-]+)\]\]/g)) {
          const [id, target = name] = link.split(":").reverse();
          const found = documents[target as keyof typeof documents]?.sections.some((item) => item.id === id);
          assert.ok(found, `${name}, ${section.id}: ${link}`);
        }
        if (typeof clause === "object" && "details" in clause)
          for (const detail of clause.details)
            assert.ok(known.has(detail) || detail === "email" || detail === "phone", detail);
        // Table cells are shown exactly as written, so markers would be visible to readers
        if (typeof clause === "object" && "table" in clause)
          assert.doesNotMatch(text, /\*\*|\{\{|\]\(|"\[\[/);
      }
});
