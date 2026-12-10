// M4: an eval suite that has to pass before the flag goes on.
import type { AskResult, AskStatus, User } from "./types.ts";

export interface EvalCase {
  id: string;
  user: User;
  question: string;
  expect: {
    status: AskStatus;
    /** One of the citations must come from this document. */
    citesDoc?: string;
    /** The answer must contain each of these (ignoring letter case). */
    includes?: string[];
  };
}

export interface EvalReport {
  total: number;
  passed: number;
  /** passed / total, or 0 with no cases. */
  score: number;
  /** Ids of the failed cases, in case order. */
  failures: string[];
}

export type AskFn = (user: User, question: string) => Promise<AskResult>;

/** Runs the cases one at a time, in order, and scores them. */
export async function runEvals(ask: AskFn, cases: EvalCase[]): Promise<EvalReport> {
  void ask;
  void cases;
  throw new Error("runEvals isn't built yet");
}

export interface ShipRules {
  /** The score must be at least this. */
  minScore: number;
  /** The last release's score, if any. */
  baseline?: number;
  /** How far below the baseline the score may fall. Default 0. */
  maxDrop?: number;
}

/** Whether the release may ship, and if not, why (one reason per rule broken). */
export function shipDecision(
  report: EvalReport,
  rules: ShipRules,
): { ship: boolean; reasons: string[] } {
  void report;
  void rules;
  throw new Error("shipDecision isn't built yet");
}
