// M3: don't pay twice for the same answer.
import type { AskResult, Chunk } from "./types.ts";

export const DEFAULT_CACHE_TTL_MS = 10 * 60_000;

export interface CacheOptions {
  ttlMs?: number;
  /** Milliseconds since the epoch. Default Date.now. */
  clock?: () => number;
}

/**
 * Answers keyed by the question and the exact sources it was answered from, so a change to a
 * document, or a reader who can see different documents, never gets a stale or someone else's
 * answer. An entry expires ttlMs after it was stored.
 */
export class AnswerCache {
  readonly options: CacheOptions;

  constructor(options: CacheOptions = {}) {
    this.options = options;
  }

  /**
   * The key for a question and its sources. Questions that differ only in letter case, spacing or
   * trailing ?, ! and . share a key. Sources count by chunk id and hash, in order.
   */
  key(question: string, sources: Chunk[]): string {
    void question;
    void sources;
    throw new Error("AnswerCache.key isn't built yet");
  }

  get(key: string): AskResult | undefined {
    void key;
    throw new Error("AnswerCache.get isn't built yet");
  }

  set(key: string, value: AskResult): void {
    void key;
    void value;
    throw new Error("AnswerCache.set isn't built yet");
  }
}
