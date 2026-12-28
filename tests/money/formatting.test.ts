import assert from "node:assert/strict"
import { test } from "node:test"
import { formatMoney } from "#/money/index.ts"

test("formatMoney formats an amount in the currency style", () => {
  assert.strictEqual(formatMoney(1234.5, "USD"), "$1,234.50")
  assert.strictEqual(formatMoney(1234.5, "RUB", { locale: "ru" }), "1\u00a0234,50\u00a0₽")
  assert.strictEqual(
    formatMoney(1234.5, "RUB", { locale: new Intl.Locale("ru") }),
    "1\u00a0234,50\u00a0₽"
  )
  assert.strictEqual(formatMoney(10n, "JPY"), "¥10")
})

test("formatMoney shows the currency as asked", () => {
  assert.strictEqual(formatMoney(5, "USD", { display: "code" }), "USD\u00a05.00")
  assert.strictEqual(formatMoney(1, "USD", { display: "name" }), "1.00 US dollars")
  assert.strictEqual(formatMoney(5, "CAD"), "CA$5.00")
  assert.strictEqual(formatMoney(5, "CAD", { display: "narrowSymbol" }), "$5.00")
  assert.strictEqual(
    formatMoney(2, "RUB", { locale: "ru", display: "name", maximumFractionDigits: 0 }),
    "2 российских рубля"
  )
})

test("formatMoney passes the other Intl.NumberFormat options through", () => {
  assert.strictEqual(
    formatMoney(15000, "AMD", { locale: "hy", trailingZeroDisplay: "stripIfInteger" }),
    "15\u00a0000\u00a0֏"
  )
  assert.strictEqual(formatMoney(-5, "USD", { currencySign: "accounting" }), "($5.00)")
  assert.strictEqual(formatMoney(1250000, "USD", { notation: "compact" }), "$1.3M")
})

test("formatMoney keeps every digit of a string amount", () => {
  assert.strictEqual(formatMoney("12345678901234567.89", "USD"), "$12,345,678,901,234,567.89")
  assert.strictEqual(formatMoney("12.995", "USD"), "$13.00")
})

test("formatMoney takes a bigint beyond the range of a number", () => {
  assert.ok(formatMoney(10n ** 400n, "JPY")?.startsWith("¥10,000,"))
})

test("formatMoney returns undefined for an amount that is not a finite number", () => {
  assert.strictEqual(formatMoney(Number.NaN, "USD"), undefined)
  assert.strictEqual(formatMoney(Number.POSITIVE_INFINITY, "USD"), undefined)
  assert.strictEqual(formatMoney("abc", "USD"), undefined)
})

test("formatMoney reads a string amount as Number does, but a blank one is not zero", () => {
  for (const amount of ["", "   ", "1_000", "1,5", "5$"]) {
    assert.strictEqual(formatMoney(amount, "USD"), undefined, amount)
  }
  assert.strictEqual(formatMoney("1e3", "USD"), "$1,000.00")
  assert.strictEqual(formatMoney(" 5 ", "USD"), "$5.00")
  assert.strictEqual(formatMoney("-.5", "USD"), "-$0.50")
  assert.strictEqual(formatMoney("1e400", "USD"), undefined)
})

test("formatMoney returns undefined for a malformed code or locale", () => {
  assert.strictEqual(formatMoney(5, "US"), undefined)
  assert.strictEqual(formatMoney(5, "US1"), undefined)
  assert.strictEqual(formatMoney(5, "USD", { locale: "   " }), undefined)
})

test("formatMoney throws for options Intl.NumberFormat rejects", () => {
  assert.throws(
    () => formatMoney(5, "USD", { minimumFractionDigits: 3, maximumFractionDigits: 1 }),
    RangeError
  )
})

test("formatMoney takes a code in any case and with spaces around", () => {
  assert.strictEqual(formatMoney(5, " usd "), "$5.00")
})

test("formatMoney shows a well-formed unknown code as it is", () => {
  assert.strictEqual(formatMoney(5, "ZZZ"), "ZZZ\u00a05.00")
})

test("formatMoney keeps the currency style whatever the options", () => {
  // @ts-expect-error The style is fixed to currency.
  assert.strictEqual(formatMoney(1, "USD", { style: "percent" }), "$1.00")
})

test("formatMoney shows no minus for an amount that rounds to zero", () => {
  assert.strictEqual(formatMoney(-0, "USD"), "$0.00")
  assert.strictEqual(formatMoney("-0.001", "USD"), "$0.00")
  assert.strictEqual(formatMoney(-5, "USD"), "-$5.00")
  assert.strictEqual(formatMoney(-5, "USD", { currencySign: "accounting" }), "($5.00)")
  assert.strictEqual(formatMoney(5, "USD", { signDisplay: "always" }), "+$5.00")
})
