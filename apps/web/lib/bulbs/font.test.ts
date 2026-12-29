import { expect, test } from "vitest";
import { GLYPH_HEIGHT, GLYPH_WIDTH, isLit } from "./font";

const draw = (character: string) =>
  Array.from({ length: GLYPH_HEIGHT }, (_, row) =>
    Array.from({ length: GLYPH_WIDTH }, (_, column) => (isLit(character, column, row) ? "#" : ".")).join(""),
  );

test("draws a T", () => {
  expect(draw("T")).toEqual(["#####", "#.#.#", "..#..", "..#..", "..#..", "..#..", "..#.."]);
});

test("small letters use the capitals", () => {
  expect(draw("m")).toEqual(draw("M"));
});

test("a character it does not know stays dark", () => {
  expect(draw("é").join("")).not.toContain("#");
});
