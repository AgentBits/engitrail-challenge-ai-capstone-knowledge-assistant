// M1: turn documents into chunks and keep them in an index.
import type { Chunk, SourceDocument } from "./types.ts";

export const DEFAULT_MAX_CHUNK_TOKENS = 200;

export interface ChunkOptions {
  /** A chunk's text stays within this many tokens (estimateTokens), unless it's one code block. */
  maxTokens?: number;
}

/**
 * Splits a markdown document into chunks.
 * - A heading line (`#` to `######`, then a space) starts a new section, except inside a fenced
 *   code block (``` or ~~~). The heading line belongs to its section; text before the first
 *   heading is a section with an empty heading path.
 * - A section with nothing but its heading makes no chunk.
 * - A section over the budget is split between lines, packing as many whole lines as fit. A fenced
 *   code block is never split, even when it alone is over the budget.
 * - Blank lines at the start or end of a chunk are dropped.
 */
export function chunkDocument(doc: SourceDocument, options: ChunkOptions = {}): Chunk[] {
  void doc;
  void options;
  throw new Error("chunkDocument isn't built yet");
}

/** Every document's chunks, kept current as documents change. */
export class KnowledgeIndex {
  readonly options: ChunkOptions;

  constructor(options: ChunkOptions = {}) {
    this.options = options;
  }

  /** Adds a document, or replaces every chunk of an earlier version of it. Returns its chunk count. */
  upsert(doc: SourceDocument): number {
    void doc;
    throw new Error("KnowledgeIndex.upsert isn't built yet");
  }

  /** Removes a document and all its chunks. Returns false if it wasn't there. */
  remove(docId: string): boolean {
    void docId;
    throw new Error("KnowledgeIndex.remove isn't built yet");
  }

  /** All chunks, ordered by document id and then position. */
  chunks(): Chunk[] {
    throw new Error("KnowledgeIndex.chunks isn't built yet");
  }
}
