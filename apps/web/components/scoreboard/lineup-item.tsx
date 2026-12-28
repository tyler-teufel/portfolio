type LineupItemProps = {
  number: number;
  label: string;
  /** Lights the lamp. Only rows with a handler have one. */
  lit?: boolean;
} & (
  | { href: string; onPick?: never }
  | { onPick: () => void; href?: never }
);

/** One row of the lineup. Give it a link or a handler, never both. */
export function LineupItem({ number, label, lit = false, href, onPick }: LineupItemProps) {
  const look =
    "flex min-h-11 w-full cursor-pointer items-center gap-1.5 px-1 text-left font-display text-[21px] leading-none font-semibold hover:bg-royal lg:gap-2.5 lg:px-2.5 lg:text-[25px]";

  const row = (
    <>
      <span className="w-4 text-mist">{number}</span>
      <span className="flex-1">{label}</span>
      {onPick && (
        <span
          aria-hidden="true"
          className={`size-3 shrink-0 ${lit ? "bg-orange" : "bg-bulb-off"}`}
        />
      )}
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
