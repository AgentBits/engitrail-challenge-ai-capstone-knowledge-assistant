// M4: the assistant ships dark, behind a flag that can be rolled out team by team.

export interface FlagConfig {
  enabled: boolean;
  /** When set, only these teams get the feature. */
  teams?: string[];
}

export function isEnabled(flag: FlagConfig, team: string): boolean {
  void flag;
  void team;
  throw new Error("isEnabled isn't built yet");
}
