/**
 * Checks if a value is in a set or array.
 *
 * @param value - Value to check.
 * @param set - Set or array to check.
 * @returns `true` if the value is in the set or array, `false` otherwise.
 */
export function isInSetOrArray<T>(value: T, set: ReadonlySet<T> | readonly T[]): boolean {
  return Array.isArray(set) ? set.includes(value) : (set as ReadonlySet<T>).has(value)
}

/**
 * Returns a new array with unique values.
 *
 * @param values - Values to unique.
 * @returns A new array with unique values.
 */
export function unique<T>(values: readonly T[]): T[] {
  const seen = new Set<T>()
  const result: T[] = []

  for (const value of values) {
    if (seen.has(value)) continue
    seen.add(value)
    result.push(value)
  }

  return result
}
