// Run with `npm test` (Node's built-in runner; Node strips the TypeScript types).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { num } from "../lib/num.ts";

const load = (locale: string) => JSON.parse(readFileSync(new URL(`../messages/${locale}.json`, import.meta.url), "utf8"));
const keys = (o: unknown, path = ""): string[] =>
  o && typeof o === "object" && !Array.isArray(o)
    ? Object.entries(o).flatMap(([k, v]) => [path + k, ...keys(v, `${path}${k}.`)])
    : [];

test("Arabic has exactly the English message keys", () => {
  assert.deepEqual(keys(load("ar")).sort(), keys(load("en")).sort());
});

test("numbers use Arabic-Indic digits in Arabic only", () => {
  assert.equal(num("en", 2480), "2,480");
  assert.equal(num("ar", 2480), "٢٬٤٨٠");
  assert.match(num("ar", 40, { style: "currency", currency: "EUR", maximumFractionDigits: 0 }), /٤٠/);
});
