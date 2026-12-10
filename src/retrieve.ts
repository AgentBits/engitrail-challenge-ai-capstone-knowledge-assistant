// M1: find the chunks that answer a question, among the ones this user may read.
import type { KnowledgeIndex } from "./ingest.ts";
import type { Chunk, User } from "./types.ts";

export const DEFAULT_K = 3;
export const DEFAULT_MIN_SCORE = 0.5;

export interface RetrieveOptions {
  /** At most this many results. */
  k?: number;
  /** Results score at least this. */
  minScore?: number;
}

export interface ScoredChunk {
  chunk: Chunk;
  score: number;
}

/** Whether the user may read the chunk: it's in EVERYONE, or they share a group with it. */
export function canRead(user: User, chunk: Chunk): boolean {
  void user;
  void chunk;
  throw new Error("canRead isn't built yet");
}

/**
 * The best chunks for a question.
 * Score = the share of the question's terms (see terms() in text.ts) found among the terms of the
 * chunk's title, heading path and text: 3 of 4 terms found scores 0.75. A question with no terms
 * finds nothing. Highest score first; ties go to the lower document id, then the lower position.
 * Chunks the user can't read are left out before ranking, so they never take a place in the top k.
 */
export function retrieve(
  index: KnowledgeIndex,
  user: User,
  question: string,
  options: RetrieveOptions = {},
): ScoredChunk[] {
  void index;
  void user;
  void question;
  void options;
  throw new Error("retrieve isn't built yet");
}
