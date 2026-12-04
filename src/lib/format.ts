const monthYear = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

export function formatMonth(date: Date): string {
  return monthYear.format(date);
}

/** "2026-06" -> "Jun 2026" (start months from info-doc canonical dates). */
export function formatStarted(started: string): string {
  return monthYear.format(new Date(`${started}-01T00:00:00Z`));
}
