import { describe, expect, test } from "vitest";
import { list, resolvePath } from "@/lib/terminal/files";

describe("resolvePath", () => {
  test.each([
    ["", "experience", "experience"],
    ["experience", "devops", "experience/devops"],
    ["experience", "..", ""],
    ["experience", "../projects/crawl", "projects/crawl"],
    ["projects", "~/experience", "experience"],
    ["projects", "/home/tyler", ""],
    ["", "../../..", ""],
    ["", "./projects/", "projects"],
  ])("from %j, %j is %j", (cwd, input, expected) => {
    expect(resolvePath(cwd, input)).toBe(expected);
  });
});

describe("list", () => {
  test("shows files and folders at home", () => {
    expect(list("")).toEqual([
      "about.txt",
      "certs.txt",
      "experience/",
      "projects/",
    ]);
  });

  test("shows what is inside a folder", () => {
    expect(list("projects")).toEqual(["crawl", "data-getta"]);
  });

  test("returns null for a folder that does not exist", () => {
    expect(list("bullpen")).toBeNull();
  });
});
