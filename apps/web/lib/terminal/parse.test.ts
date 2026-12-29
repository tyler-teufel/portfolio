import { describe, expect, test } from "vitest";
import { parse } from "@/lib/terminal/parse";

describe("parse", () => {
  test("splits a command from its arguments", () => {
    expect(parse("cat experience/devops")).toEqual({
      name: "cat",
      args: ["experience/devops"],
    });
  });

  test("ignores extra spaces", () => {
    expect(parse("  skills   python ")).toEqual({
      name: "skills",
      args: ["python"],
    });
  });

  test("lowercases the command, not the arguments", () => {
    expect(parse("ECHO Hello")).toEqual({ name: "echo", args: ["Hello"] });
  });

  test("returns an empty name for an empty line", () => {
    expect(parse("   ")).toEqual({ name: "", args: [] });
  });
});
