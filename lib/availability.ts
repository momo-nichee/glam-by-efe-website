// Sample data only. Replace these dates with the studio's current availability.
export const unavailableDates = [
  '2026-12-12',
  '2026-12-19',
  '2027-01-09',
  '2027-01-23',
  '2027-02-13',
  '2027-02-27',
] as const

export const unavailableDateMessage =
  'This date is not available. Efe may still be able to help. Tell her what you need and we will treat it urgently.'

export function isUnavailableDate(date: string): boolean {
  return (unavailableDates as readonly string[]).includes(date)
}
