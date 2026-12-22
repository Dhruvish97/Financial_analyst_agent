/** Multiple of the live price needed to reach a target (e.g. 3.8 = "3.8x"), or null if unknown. */
export function targetMultiple(price: number | null | undefined, target: number): number | null {
  if (price == null || price <= 0) return null;
  return target / price;
}

export function formatMultiple(multiple: number | null): string {
  return multiple === null ? "—" : `${multiple.toFixed(1)}x`;
}

export function formatTargetPrice(target: number): string {
  return `$${target.toLocaleString("en-US")}`;
}

/**
 * Allocation-weighted multiple if every holding reached its target.
 * Null until every holding has a price, so a missing quote can't skew the figure.
 */
export function portfolioMultiple(
  holdings: { allocation: number; price: number | null | undefined; target: number }[]
): number | null {
  let total = 0;
  let weight = 0;
  for (const h of holdings) {
    const multiple = targetMultiple(h.price, h.target);
    if (multiple === null) return null;
    total += h.allocation * multiple;
    weight += h.allocation;
  }
  return weight > 0 ? total / weight : null;
}
