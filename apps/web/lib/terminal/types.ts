export type Tone = "bulb" | "orange" | "dim";

export type Line =
  | { kind: "text"; text: string; tone: Tone }
  | { kind: "big"; text: string; tone: Tone; scale: 2 | 3 }
  | { kind: "apple" };

export type Effect = { type: "clear" } | { type: "open"; href: string };

export type Result = {
  lines: readonly Line[];
  cwd?: string;
  effect?: Effect;
};

export type Context = { cwd: string; history: readonly string[] };
