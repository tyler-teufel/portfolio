import { GLYPH_HEIGHT, GLYPH_WIDTH, isLit } from "@/lib/bulbs/font";

const CELL = GLYPH_WIDTH + 1;

const TONES = {
  bulb: "fill-bulb",
  orange: "fill-orange",
} as const;

type BulbTextProps = {
  children: string;
  /** Bulbs per dot of the letter. 3 is the size of the name on the board. */
  scale?: 1 | 2 | 3;
  tone?: keyof typeof TONES;
};

/** One circle per lit bulb, joined into a single path. */
function bulbs(word: string, scale: number): string {
  let path = "";
  [...word].forEach((character, index) => {
    for (let y = 0; y < GLYPH_HEIGHT * scale; y++) {
      for (let x = 0; x < GLYPH_WIDTH * scale; x++) {
        if (!isLit(character, Math.floor(x / scale), Math.floor(y / scale))) continue;
        const left = index * CELL * scale + x + 0.07;
        path += `M${left.toFixed(2)} ${y + 0.5}a.43.43 0 1 0 .86 0a.43.43 0 1 0-.86 0`;
      }
    }
  });
  return path;
}

/**
 * Words written in scoreboard bulbs, drawn on the server with no JavaScript.
 * Words wrap like text, and screen readers get the real string.
 */
export function BulbText({ children, scale = 1, tone = "bulb" }: BulbTextProps) {
  return (
    <span className="block">
      <span className="sr-only">{children}</span>
      <span
        aria-hidden="true"
        className="flex flex-wrap"
        style={{ gap: `calc(var(--bulb) * 3) calc(var(--bulb) * ${(CELL + 1) * scale})` }}
      >
        {children.split(" ").map((word, index) => {
          const width = (word.length * CELL - 1) * scale;
          const height = GLYPH_HEIGHT * scale;
          return (
            <svg
              key={index}
              viewBox={`0 0 ${width} ${height}`}
              className={`h-auto max-w-full ${TONES[tone]}`}
              style={{ width: `calc(var(--bulb) * ${width})` }}
            >
              <path d={bulbs(word, scale)} />
            </svg>
          );
        })}
      </span>
    </span>
  );
}
