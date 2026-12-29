type LineupItemProps = {
  number: number;
  label: string;
  /** Fills the row in, for the one on the board right now. */
  lit?: boolean;
} & (
  | { href: string; onPick?: never }
  | { onPick: () => void; href?: never }
);

/** One row of the lineup. Give it a link or a handler, never both. */
export function LineupItem({ number, label, lit = false, href, onPick }: LineupItemProps) {
  const look = `pixel-box flex size-full min-h-11 cursor-pointer items-center gap-2 px-2.5 text-left font-semibold active:translate-y-0.5 lg:gap-3 lg:px-3.5 lg:text-lg ${
    lit ? "box-fill-chalk text-night" : "box-fill-royal-deep box-line-chalk hover:box-fill-royal"
  }`;

  const row = (
    <>
      <span className={`tabular-nums ${lit ? "" : "text-mist"}`}>{number}</span>
      {label}
    </>
  );

  return (
    <li>
      {href === undefined ? (
        <button type="button" aria-pressed={lit} onClick={onPick} className={look}>
          {row}
        </button>
      ) : (
        <a href={href} className={look}>
          {row}
        </a>
      )}
    </li>
  );
}
