/** Formats a whole-Taka amount, e.g. 1250 -> "৳1,250". */
export function formatBDT(amount: number): string {
  return `৳${amount.toLocaleString("en-US")}`;
}
