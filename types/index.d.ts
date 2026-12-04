/** Percentages are 0 to 100; absent means Claude Code has no reading yet. */
export type Bar = {
  context?: number
  fiveHour?: number
  sevenDay?: number
  /** When the prompt cache goes cold, in `$.clock.now()`'s milliseconds. */
  cacheExpiresAt?: number
  /** The clock at the last reading or tick. */
  now: number
}

declare module 'claude-code' {
  interface PluginState {
    'prompt-bar': { bar: Bar; isRewriting: boolean; undo: string | null }
  }
}
