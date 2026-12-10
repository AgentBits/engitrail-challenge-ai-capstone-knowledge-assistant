// M3: each team has a monthly spend cap.
import type { Usage } from "./model-client.ts";

/** US dollars per million tokens. */
export interface Prices {
  inputPerMTok: number;
  outputPerMTok: number;
}

export const DEFAULT_PRICES: Prices = { inputPerMTok: 1, outputPerMTok: 5 };

/** What one call cost, in US dollars. */
export function costOf(usage: Usage, prices: Prices = DEFAULT_PRICES): number {
  void usage;
  void prices;
  throw new Error("costOf isn't built yet");
}

export interface SpendOptions {
  /** Each team's cap in US dollars per calendar month (UTC). A team that isn't listed has no budget. */
  budgets: Record<string, number>;
  clock?: () => number;
}

/** Tracks spend per team per calendar month (UTC), from the injected clock. */
export class SpendTracker {
  readonly options: SpendOptions;

  constructor(options: SpendOptions) {
    this.options = options;
  }

  /** True while the team has spent less than its cap this month. */
  canSpend(team: string): boolean {
    void team;
    throw new Error("SpendTracker.canSpend isn't built yet");
  }

  record(team: string, costUsd: number): void {
    void team;
    void costUsd;
    throw new Error("SpendTracker.record isn't built yet");
  }

  /** What the team has spent this month. */
  spent(team: string): number {
    void team;
    throw new Error("SpendTracker.spent isn't built yet");
  }
}
