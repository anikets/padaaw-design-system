/**
 * Format a figure the Indian way: 1,23,456 rather than 123,456.
 * Strings pass through untouched (for values like "4 days" or "6:42").
 */
export function formatFigure(value: number | string, maximumFractionDigits = 1): string {
  if (typeof value === 'string') return value;
  return value.toLocaleString('en-IN', { maximumFractionDigits });
}
