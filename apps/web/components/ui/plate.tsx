import type { ReactNode } from "react";

type PlateProps = {
  children: ReactNode;
  /** Orange means it is part of the current job. */
  now?: boolean;
  /** Pass both of these to turn the plate into a toggle button. */
  selected?: boolean;
  onSelect?: () => void;
};

/** A slot-in name plate, like the ones hung on a manual scoreboard. */
export function Plate({ children, now = false, selected = false, onSelect }: PlateProps) {
  const look = `pixel-box inline-flex items-center px-3 font-display text-lg leading-none font-semibold text-night ${
    now ? "box-fill-orange" : "box-fill-chalk"
  }`;

  if (!onSelect) return <span className={`${look} min-h-9`}>{children}</span>;

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={`${look} min-h-11 cursor-pointer hover:box-fill-bulb active:translate-y-0.5 ${
        selected ? "outline-3 outline-offset-3 outline-cream" : ""
      }`}
    >
      {children}
    </button>
  );
}
