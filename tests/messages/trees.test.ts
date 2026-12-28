import assert from "node:assert/strict"
import { test } from "node:test"
import { assertMessageTree, flattenMessageTree, isMessageTree } from "#/messages/index.ts"

test("isMessageTree tells message trees from other values", () => {
  assert.strictEqual(isMessageTree({ title: "Hi", form: { submit: "Send" } }), true)
  assert.strictEqual(isMessageTree({ title: "Hi", count: 1 }), false)
  assert.strictEqual(isMessageTree("Hi"), false)
})

test("assertMessageTree lists every wrong value, one per line", () => {
  assert.doesNotThrow(() => assertMessageTree({ title: "Hi" }))
  assert.throws(() => assertMessageTree({ title: null, form: { "max-length": 10 } }), {
    name: "TypeError",
    message: [
      "title: expected a string or an object, got null",
      'form["max-length"]: expected a string or an object, got number',
    ].join("\n"),
  })
  assert.throws(() => assertMessageTree([]), {
    name: "TypeError",
    message: "Expected an object, got array",
  })
})

test("flattenMessageTree lists messages with their paths in the order of the tree", () => {
  const tree = {
    title: "Hi",
    form: { submit: "Send", errors: { empty: "Empty" }, hints: {} },
    "a.b": "Dot",
  }

  assert.deepStrictEqual(flattenMessageTree(tree), [
    [["title"], "Hi"],
    [["form", "submit"], "Send"],
    [["form", "errors", "empty"], "Empty"],
    [["a.b"], "Dot"],
  ])
})
