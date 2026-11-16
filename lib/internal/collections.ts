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
