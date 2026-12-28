import assert from "node:assert/strict"
import { test } from "node:test"
import { findMessageTreeProblems } from "#/messages/index.ts"

test("findMessageTreeProblems reports every wrong value with its path", () => {
  const value = { title: null, form: { "max-length": 10, hints: ["a"], submit: "Send" } }

  assert.deepStrictEqual(findMessageTreeProblems(value), [
    { message: "expected a string or an object, got null", path: ["title"] },
    { message: "expected a string or an object, got number", path: ["form", "max-length"] },
    { message: "expected a string or an object, got array", path: ["form", "hints"] },
  ])
})

test("findMessageTreeProblems wants a plain object at the top", () => {
  for (const [value, type] of [
    [null, "null"],
    [["Hello"], "array"],
    ["Hello", "string"],
    [new Map(), "Map"],
    [new Date(0), "Date"],
  ] as const) {
    assert.deepStrictEqual(findMessageTreeProblems(value), [
      { message: `expected an object, got ${type}`, path: [] },
    ])
  }
})

test("findMessageTreeProblems accepts empty groups and objects without a prototype", () => {
  assert.deepStrictEqual(findMessageTreeProblems({}), [])
  assert.deepStrictEqual(findMessageTreeProblems({ form: {} }), [])
  assert.deepStrictEqual(
    findMessageTreeProblems(Object.assign(Object.create(null), { a: "A" })),
    []
  )
})
