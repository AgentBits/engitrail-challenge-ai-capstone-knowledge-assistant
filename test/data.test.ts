import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { estimateTokens, terms } from "../src/text";
import type { SourceDocument } from "../src/types";

const docs = JSON.parse(readFileSync("data/documents.json", "utf8")) as SourceDocument[];
const cases = JSON.parse(readFileSync("data/eval-cases.json", "utf8")) as Array<{ id: string }>;

it("every document has an id, a title, groups and a body", () => {
  expect(docs.length).toBeGreaterThan(0);
  for (const d of docs) {
    expect(d.id).toMatch(/^[a-z0-9-]+$/);
    expect(d.title).toBeTruthy();
    expect(d.groups.length).toBeGreaterThan(0);
    expect(d.body).toContain("# ");
  }
  expect(new Set(docs.map((d) => d.id)).size).toBe(docs.length);
  expect(new Set(cases.map((c) => c.id)).size).toBe(cases.length);
});

it("the text helpers count tokens and find search terms", () => {
  expect(estimateTokens("abcdefgh")).toBe(2);
  expect(estimateTokens("abcdefghi")).toBe(3);
  expect(terms("How do I book the Refunds, refunds and Leave?")).toEqual([
    "book",
    "refund",
    "leave",
  ]);
});
