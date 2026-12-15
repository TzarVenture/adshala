// Christmas decor is shown only inside this window. After the end date
// the decor switches itself off (checked every minute while a page is open).
// To turn it off early, set CHRISTMAS_END to a date in the past.
export const CHRISTMAS_START = "2026-12-15T00:00:00+05:30";
export const CHRISTMAS_END = "2027-01-03T00:00:00+05:30";

export function isChristmasSeason(now: Date = new Date()): boolean {
   return now >= new Date(CHRISTMAS_START) && now < new Date(CHRISTMAS_END);
}
