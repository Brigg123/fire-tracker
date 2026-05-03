/**
 * Monthly return rate from annual rate.
 */
function monthlyRate(annualReturn: number): number {
  return annualReturn / 12;
}

/**
 * Future value: PV*(1+r)^n + PMT*((1+r)^n - 1)/r
 */
export function futureValue(
  pv: number,
  monthlyContribution: number,
  annualReturn: number,
  months: number
): number {
  const r = monthlyRate(annualReturn);
  if (r === 0) return pv + monthlyContribution * months;
  const growth = Math.pow(1 + r, months);
  return pv * growth + monthlyContribution * ((growth - 1) / r);
}

/**
 * Returns number of months until balance reaches fireNumber.
 * Returns Infinity if unreachable (no contributions and balance already at max).
 */
export function monthsToFire(
  currentBalance: number,
  fireNumber: number,
  monthlyContribution: number,
  annualReturn: number
): number {
  if (currentBalance >= fireNumber) return 0;
  if (monthlyContribution <= 0 && annualReturn <= 0) return Infinity;

  // Binary search for n
  let lo = 0;
  let hi = 12 * 200; // 200 year cap
  for (let i = 0; i < 100; i++) {
    const mid = Math.floor((lo + hi) / 2);
    const fv = futureValue(currentBalance, monthlyContribution, annualReturn, mid);
    if (fv >= fireNumber) {
      hi = mid;
    } else {
      lo = mid + 1;
    }
    if (hi - lo <= 1) break;
  }
  const fv = futureValue(currentBalance, monthlyContribution, annualReturn, lo);
  if (fv < fireNumber) return Infinity;
  return lo;
}

export interface ProjectionPoint {
  month: number;
  balance: number;
}

/**
 * Builds monthly projection data points from month 0 to `months`.
 * Caps at 600 months (50 years) to limit chart data size.
 */
export function projectionData(
  currentBalance: number,
  monthlyContribution: number,
  annualReturn: number,
  months: number
): ProjectionPoint[] {
  const capped = Math.min(months, 600);
  const step = capped <= 120 ? 1 : Math.ceil(capped / 120);
  const points: ProjectionPoint[] = [];
  for (let m = 0; m <= capped; m += step) {
    points.push({ month: m, balance: futureValue(currentBalance, monthlyContribution, annualReturn, m) });
  }
  return points;
}

export function formatCurrency(value: number): string {
  if (value >= 1_000_000) {
    return `$${(value / 1_000_000).toFixed(2)}M`;
  }
  if (value >= 1_000) {
    return `$${(value / 1_000).toFixed(1)}K`;
  }
  return `$${value.toFixed(0)}`;
}

export function formatMonths(months: number): string {
  if (!isFinite(months)) return 'N/A';
  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;
  if (years === 0) return `${remainingMonths}mo`;
  if (remainingMonths === 0) return `${years}yr`;
  return `${years}yr ${remainingMonths}mo`;
}
