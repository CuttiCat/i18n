import { isPlainObject } from "@cutticat/objects"

/** What keeps a value from being a `MessageTree`. */
export type MessageTreeProblem = {
  /** What is wrong: `expected a string or an object, got null`. */
  message: string
  /** Keys leading to the wrong value; empty for the value itself. */
  path: string[]
}

/**
 * Finds what keeps a value from being a `MessageTree`: an object of strings and nested
 * objects of the same kind.
 *
 * @param value - Parsed content of a message file.
 * @returns Every wrong value; empty for a message tree.
 *
 * @example
 * ```typescript
 * findMessageTreeProblems({ title: "Hi", form: { max: 10 } })
 * // [{ message: "expected a string or an object, got number", path: ["form", "max"] }]
 * ```
 */
export function findMessageTreeProblems(value: unknown): MessageTreeProblem[] {
  return isPlainObject(value)
    ? visit(value, [])
    : [{ message: `expected an object, got ${getTypeName(value)}`, path: [] }]

  // Helpers

  function visit(tree: object, basePath: readonly string[]): MessageTreeProblem[] {
    return Object.entries(tree).flatMap(([key, child]: [string, unknown]) => {
      const path = [...basePath, key]

      if (typeof child === "string") return []
      if (isPlainObject(child)) return visit(child, path)

      return [{ message: `expected a string or an object, got ${getTypeName(child)}`, path }]
    })
  }
}

// Helpers

/** Names the type of a value: `null`, `array`, and the class of other objects, such as `Map`. */
function getTypeName(value: unknown): string {
  if (value === null) return "null"
  if (Array.isArray(value)) return "array"
  if (typeof value !== "object") return typeof value

  return value.constructor?.name ?? "object"
}
