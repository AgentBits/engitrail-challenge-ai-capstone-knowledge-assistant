// M2: build the grounded prompt and read the citations in the reply.
import type { ModelRequest } from "./model-client.ts";
import type { Chunk, Citation } from "./types.ts";

/** The model replies with exactly this when the sources don't answer the question. */
export const NO_ANSWER = "NO_ANSWER";

export const SYSTEM_PROMPT =
  "You answer questions from staff using only the numbered sources you are given. " +
  "Cite the source of every statement with its number in square brackets, like [1]. " +
  `If the sources don't answer the question, reply with exactly ${NO_ANSWER}.`;

/**
 * The request for one question. `system` is SYSTEM_PROMPT. There is one user message:
 *
 *   <sources>
 *   [1] Title > Heading > Subheading
 *   chunk text
 *   [2] ...
 *   </sources>
 *   <question>
 *   the question, with every < and > escaped as &lt; and &gt;
 *   </question>
 *
 * Sources are numbered from 1 in the order given.
 */
export function buildPrompt(question: string, sources: Chunk[]): ModelRequest {
  void question;
  void sources;
  throw new Error("buildPrompt isn't built yet");
}

/**
 * The sources a reply cites: each `[n]` that names one of the given sources, once each, in the
 * order they first appear. Numbers that don't match a source are ignored.
 */
export function parseCitations(text: string, sources: Chunk[]): Citation[] {
  void text;
  void sources;
  throw new Error("parseCitations isn't built yet");
}
