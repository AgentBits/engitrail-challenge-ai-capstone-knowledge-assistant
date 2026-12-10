// M2-M4: the assistant itself, wiring every part together.
import type { AnswerCache } from "./cache.ts";
import type { Prices, SpendTracker } from "./budget.ts";
import type { FlagConfig } from "./flags.ts";
import type { KnowledgeIndex } from "./ingest.ts";
import type { ModelOptions } from "./model-client.ts";
import type { AskResult, Trace, User } from "./types.ts";

export const REFUSAL_TEXT = "I couldn't find that in the documents you can see.";
export const DISABLED_TEXT = "The knowledge assistant isn't available for your team yet.";
export const OVER_BUDGET_TEXT = "Your team has reached this month's assistant budget.";
export const ERROR_TEXT = "Something went wrong. Please try again.";

export interface AssistantOptions {
  index: KnowledgeIndex;
  model: ModelOptions;
  /** Read on every request, so the flag can be switched off without a restart. */
  flag: () => FlagConfig;
  spend: SpendTracker;
  cache: AnswerCache;
  prices?: Prices;
  /** Retrieval settings; defaults from retrieve.ts. */
  k?: number;
  minScore?: number;
  /** Milliseconds since the epoch. Default Date.now. */
  clock?: () => number;
  /** Default crypto.randomUUID. */
  newId?: () => string;
  onTrace?: (trace: Trace) => void;
}

export interface Assistant {
  ask(user: User, question: string): Promise<AskResult>;
}

/**
 * See the README for the full rules. In short, for each question:
 * 1. Flag off for the user's team: "disabled".
 * 2. Retrieve; no sources: "refused" (no_sources), with no model call.
 * 3. A cached answer for the same question and sources is returned, at no cost.
 * 4. Team at its cap: "over_budget", with no model call.
 * 5. Ask the model. NO_ANSWER: "refused" (model_declined). No valid citation: "refused"
 *    (ungrounded). Otherwise "answered", and the answer is cached. A model error: "error".
 * Every ask emits exactly one trace.
 */
export function createAssistant(options: AssistantOptions): Assistant {
  void options;
  return {
    async ask() {
      throw new Error("ask isn't built yet");
    },
  };
}
