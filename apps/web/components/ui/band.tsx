import type { ReactNode } from "react";

const TONES = {
  royal: "bg-royal",
  night: "bg-night",
  crawl: "bg-crawl",
  orange: "bg-orange text-night [--focus:var(--color-night)]",
} as const;

const EDGES = {
  royal: "dither-royal",
  night: "dither-night",
  crawl: "dither-crawl",
} as const;

type BandProps = {
  id?: string;
  tone: keyof typeof TONES;
  /** The color of the band above, which dithers into this one. */
  from?: keyof typeof EDGES;
  children: ReactNode;
};

/** A full-width strip of color that holds one section of the page. */
export function Band({ id, tone, from, children }: BandProps) {
  return (
    <section id={id} className={TONES[tone]}>
      {from && <div aria-hidden="true" className={EDGES[from]} />}
      <div className="page-width py-16 lg:py-24">{children}</div>
    </section>
  );
}
