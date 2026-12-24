import { describe, expect, test } from "vitest";
import { complete, execute } from "./commands";
import type { Context, Result } from "./types";

const home: Context = { cwd: "", history: [] };

const words = (result: Result) =>
  result.lines.map((line) => ("text" in line ? line.text : line.kind)).join("\n");

describe("execute", () => {
  test("prints nothing for an empty line", () => {
    expect(execute("  ", home)).toEqual({ lines: [] });
  });

  test("explains an unknown command", () => {
    expect(words(execute("mookie", home))).toBe("mookie: command not found. try help");
  });

  test("does not treat built-in object names as commands", () => {
    expect(words(execute("constructor", home))).toContain("command not found");
  });

  test("lists commands in help, except the secret one", () => {
    const help = words(execute("help", home));
    expect(help).toContain("skills");
    expect(help).not.toContain("lgm");
  });

  test("cd moves into a folder that exists", () => {
    expect(execute("cd experience", home).cwd).toBe("experience");
    expect(execute("cd bullpen", home).cwd).toBeUndefined();
  });

  test("cat reads relative to the current folder", () => {
    expect(words(execute("cat devops", { ...home, cwd: "experience" }))).toContain("DevOps engineer");
    expect(words(execute("cat experience", home))).toContain("is a directory");
    expect(words(execute("cat nope", home))).toContain("no such file");
  });

  test("certs works from any folder", () => {
    expect(words(execute("certs", { ...home, cwd: "projects" }))).toContain("Snowflake");
  });

  test("open asks the page to open a link", () => {
    expect(execute("open github", home).effect).toEqual({
      type: "open",
      href: "https://github.com/tyler-teufel",
    });
    expect(execute("open sesame", home).effect).toBeUndefined();
  });

  test("lgm raises the apple", () => {
    expect(execute("lgm", home).lines[0]).toEqual({ kind: "apple" });
  });
});

describe("complete", () => {
  test.each([
    ["who", "whoami"],
    ["cat ab", "cat about.txt"],
    ["cat experience/d", "cat experience/data-team"],
    ["lg", "lg"],
    ["", ""],
  ])("%j becomes %j", (input, expected) => {
    expect(complete(input, home)).toBe(expected);
  });
});
