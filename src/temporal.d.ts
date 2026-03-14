// Temporal API is available natively in modern browsers (Chrome 121+, Firefox 139+)
// TypeScript doesn't ship Temporal lib types yet — this minimal declaration unblocks type checking.
declare namespace Temporal {
  class PlainDate {
    static from(item: string | Record<string, unknown>): PlainDate
    readonly year: number
    readonly month: number
    readonly day: number
    toString(): string
  }
  class ZonedDateTime {
    static from(item: string | Record<string, unknown>): ZonedDateTime
    readonly year: number
    readonly month: number
    readonly day: number
    readonly hour: number
    readonly minute: number
    toString(): string
  }
  namespace Now {
    function plainDateISO(timezone?: string): PlainDate
  }
}
