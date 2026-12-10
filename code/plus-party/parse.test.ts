import assert from "node:assert/strict";
import test from "node:test";
import p from "./parse.ts";

test("parseNumbers", () => {
  assert.deepEqual(p(""), [], "empty string");
  assert.deepEqual(p("1 2 3 4"), [1, 2, 3, 4], "Basic integers");
  assert.deepEqual(p("-7 -3"), [-7, -3], "negative integers");
  assert.deepEqual(p("no numbers in here"), [], "no numbers");
  assert.deepEqual(p(","), [], "no commas");
  assert.deepEqual(p("words, and, commas, don't, count,"), [], "disregard commas");
  assert.deepEqual(p("word 42, hey $14.42 on 02/14/2019"), [42, 14.42], "base");
  assert.deepEqual(p("1/1/2020"), [], "ignore date m/d/yyyy");
  assert.deepEqual(p("2020-01-01"), [], "ignore date yyyy-mm-dd");
  assert.deepEqual(p("Party 10/31/1984"), [], "ignore date mm/dd/yyyy");
  assert.deepEqual(p("Party 1/2"), [], "ignore date m/d");
  assert.deepEqual(p("Party 11/22"), [], "ignore date mm/dd");
  assert.deepEqual(p("anything with slashes 7/2/1234/555/999999"), [], "ignore any numbers with slashes");
  assert.deepEqual(p("Party 10/31/1984\nword 1/1/1234 disco"), [], "ignore dates");
  assert.deepEqual(p("1.2.3"), [], "only one decimal point per number");
  assert.deepEqual(p("1 - 2"), [1, 2], "What do you think this is? A subtraction party?");
  assert.deepEqual(p("Big numbers 4,321,000.42"), [4321000.42], "formatted with commas");
  assert.deepEqual(p("Small numbers -4,321,000.42"), [-4321000.42], "negative with commas");
});
