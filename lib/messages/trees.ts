import { formatPropertyPath, getPropertyEntries } from "@cutticat/properties"
import { capitalize } from "@cutticat/text"
import type { DeepReadonly } from "@cutticat/types"
import { findMessageTreeProblems } from "./tree-problems.ts"

/** Messages nested in groups: `{ form: { submit: "Send" } }`. */
export type MessageTree = {
  [key: string]: string | MessageTree
}

/**
 * Tells whether a value is a {@link MessageTree}: an object of strings and nested objects of the
 * same kind.
 *
 * @param value - Parsed content of a message file.
 * @returns `true` for a message tree.
 *
 * @example
 * ```typescript
 * isMessageTree({ form: { submit: "Send" } }) // true
 * isMessageTree({ form: { max: 10 } }) // false
 * ```
 */
export function isMessageTree(value: unknown): value is MessageTree {
  return findMessageTreeProblems(value).length === 0
}

/**
 * Asserts that a value is a {@link MessageTree}: an object of strings and nested objects of the
 * same kind.
 *
 * @param value - Parsed content of a message file.
 * @throws {TypeError} When the value is not a message tree; lists every wrong value, one per line:
 *   `form.max: expected a string or an object, got number`.
 *
 * @example
 * ```typescript
 * assertMessageTree(JSON.parse(text))
 * // TypeError: form.max: expected a string or an object, got number
 * ```
 */
export function assertMessageTree(value: unknown): asserts value is MessageTree {
  const problems = findMessageTreeProblems(value)
  if (problems.length === 0) return

  const lines = problems.map(({ message, path }) =>
    path.length > 0 ? `${formatPropertyPath(path)}: ${message}` : capitalize(message)
  )
  throw new TypeError(lines.join("\n"))
}

/**
 * Lists every message of a tree with its path.
 *
 * @param tree - Messages to list.
 * @returns Pairs of the keys leading to a message and the message, in the order of the tree.
 *
 * @example
 * ```typescript
 * flattenMessageTree({ title: "Hi", form: { submit: "Send" } })
 * // [[["title"], "Hi"], [["form", "submit"], "Send"]]
 * ```
 */
export function flattenMessageTree(
  tree: DeepReadonly<MessageTree>
): [path: string[], message: string][] {
  return getPropertyEntries(tree) as [string[], string][]
}
