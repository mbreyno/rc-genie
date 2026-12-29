const PRIOR_YEARS = 5
const OCTOBER = 9 // Date months are zero-based

// Newest first. The upcoming year is offered during the last three months of the year.
export function getReportYearOptions(today = new Date()) {
  const current = today.getFullYear()
  const newest = today.getMonth() >= OCTOBER ? current + 1 : current
  return Array.from({ length: newest - current + PRIOR_YEARS + 1 }, (_, i) => newest - i)
}
