import { afterEach, beforeEach, expect, it } from "vitest";
import { createAssistant } from "../../../src/assistant";
import { SpendTracker } from "../../../src/budget";
import { AnswerCache } from "../../../src/cache";
import { chunkDocument, KnowledgeIndex } from "../../../src/ingest";
import { retrieve } from "../../../src/retrieve";
import type { SourceDocument, User } from "../../../src/types";
import {
  startFakeModelServer,
  type FakeModelServer,
} from "../../../test/support/fake-model-server";

const LEAVE: SourceDocument = {
  id: "leave",
  title: "Leave policy",
  groups: ["everyone"],
  body: "# Leave\n\n## Parental leave\n\nPrimary carers get 26 weeks of parental leave.\n",
};
const PAY: SourceDocument = {
  id: "pay",
  title: "Pay bands",
  groups: ["hr"],
  body: "# Pay bands\n\nBand E4 pays 63,000 to 78,000 pounds a year.\n",
};
const ana: User = { id: "u-ana", team: "support", groups: ["everyone", "support"] };

let server: FakeModelServer;
beforeEach(async () => {
  server = await startFakeModelServer();
});
afterEach(async () => {
  await server.close();
});

it("chunks a document by heading, with the heading path and line numbers", () => {
  const [chunk, ...rest] = chunkDocument(LEAVE);
  expect(rest).toEqual([]);
  expect(chunk).toMatchObject({
    id: "leave#1",
    docId: "leave",
    position: 1,
    headingPath: ["Leave", "Parental leave"],
    text: "## Parental leave\n\nPrimary carers get 26 weeks of parental leave.",
    startLine: 3,
    endLine: 5,
    groups: ["everyone"],
  });
});

it("never retrieves a chunk the user can't read", () => {
  const index = new KnowledgeIndex();
  index.upsert(LEAVE);
  index.upsert(PAY);
  expect(retrieve(index, ana, "What does band E4 pay?")).toEqual([]);
  const hr: User = { id: "u-hal", team: "people", groups: ["everyone", "hr"] };
  expect(retrieve(index, hr, "What does band E4 pay?").map((s) => s.chunk.id)).toEqual(["pay#1"]);
});

it("answers from the sources with citations", async () => {
  const index = new KnowledgeIndex();
  index.upsert(LEAVE);
  const assistant = createAssistant({
    index,
    model: { baseUrl: server.url, apiKey: server.apiKey },
    flag: () => ({ enabled: true }),
    spend: new SpendTracker({ budgets: { support: 5 } }),
    cache: new AnswerCache(),
  });
  server.replyAlways({ text: "Primary carers get 26 weeks [1]." });
  const result = await assistant.ask(
    ana,
    "How many weeks of parental leave do primary carers get?",
  );
  expect(result.status).toBe("answered");
  expect(result.answer).toBe("Primary carers get 26 weeks [1].");
  expect(result.citations.map((c) => c.chunkId)).toEqual(["leave#1"]);
  expect(server.requests).toHaveLength(1);
});
