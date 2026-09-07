/** Parse a positive int query param; fall back (and clamp) on garbage. */
export function qnum(value: unknown, fallback: number, max = 100): number {
  const n = Number(value);
  if (!Number.isInteger(n) || n < 1) return fallback;
  return Math.min(n, max);
}

/** Express 5 params can arrive as string | string[]; after validate() they are a single string. */
export function pid(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] ?? "") : value ?? "";
}