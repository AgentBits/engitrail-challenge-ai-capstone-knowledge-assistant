// Shared types for the knowledge assistant. Keep these names and shapes: the tests use them.

/** The group every member of staff belongs to. A document in it is readable by everyone. */
export const EVERYONE = "everyone";

/** A document from one of the company's sources (handbook, wiki, policies). */
export interface SourceDocument {
  id: string;
  title: string;
  /** Who may read it: a reader needs at least one of these groups, or the list has EVERYONE. */
  groups: string[];
  /** Markdown. */
  body: string;
}

/** A piece of a document, small enough to put in a prompt. */
export interface Chunk {
  /** `${docId}#${position}`, for example "leave-policy#2". */
  id: string;
  docId: string;
  /** 1 for the document's first chunk, then 2, 3 ... in document order. */
  position: number;
  title: string;
  /** The headings above this chunk, outermost first, for example ["Leave", "Parental leave"]. */
  headingPath: string[];
  text: string;
  /** 1-based line numbers in the document body of the chunk's first and last line. */
  startLine: number;
  endLine: number;
  /** Copied from the document. */
  groups: string[];
  /** sha256 hex of `text`. */
  hash: string;
}

/** The person asking. */
export interface User {
  id: string;
  team: string;
  groups: string[];
}

/** One source the answer cites. `n` is its number in the prompt. */
export interface Citation {
  n: number;
  chunkId: string;
  docId: string;
  title: string;
  startLine: number;
  endLine: number;
}

export type AskStatus = "answered" | "refused" | "disabled" | "over_budget" | "error";

export type RefusalReason = "no_sources" | "model_declined" | "ungrounded";

export interface AskResult {
  status: AskStatus;
  /** Only for status "refused". */
  reason?: RefusalReason;
  /** The model's answer, or a fixed message for every other status. */
  answer: string;
  citations: Citation[];
  /** True when the answer came from the cache instead of a model call. */
  cached: boolean;
  traceId: string;
}

/** One record per ask(), for the operations dashboard. Never holds the question or the answer. */
export interface Trace {
  traceId: string;
  /** ISO time from the injected clock when the request started. */
  at: string;
  userId: string;
  team: string;
  status: AskStatus;
  reason?: RefusalReason;
  cached: boolean;
  retrievedChunkIds: string[];
  citedChunkIds: string[];
  inputTokens: number;
  outputTokens: number;
  costUsd: number;
  latencyMs: number;
}
