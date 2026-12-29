export type ParsedInput = { name: string; args: readonly string[] };

export function parse(input: string): ParsedInput {
  const [name = "", ...args] = input.trim().split(/\s+/);

  return { name: name.toLowerCase(), args };
}
