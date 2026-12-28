import type { ReactNode } from "react";

type ScoreboardFrameProps = {
  /** LineupItems. They sit left of the screen, or under it on a phone. */
  lineup: ReactNode;
  /** What goes on the screen, usually inside a ScreenBezel. */
  children: ReactNode;
};

/** The housing: cream border, lineup panel and room for the screen. */
export function ScoreboardFrame({ lineup, children }: ScoreboardFrameProps) {
  return (
    <section
      aria-label="Scoreboard"
      className="pixel-box grid gap-3 p-3.5 box-fill-royal-deep box-line-cream [--box-edge:3px] lg:grid-cols-[236px_minmax(0,1fr)]"
    >
      <div className="order-last lg:order-first">
        <h2 className="mx-1 mt-1.5 mb-2 font-display text-xl leading-none font-semibold text-orange-soft lg:mx-2.5">
          Today&rsquo;s lineup
        </h2>
        <ol className="grid grid-cols-2 lg:grid-cols-1">{lineup}</ol>
      </div>
      {children}
    </section>
  );
}

/** The dark screen with its unlit bulbs. Lights its edge when typed in. */
export function ScreenBezel({ children }: { children: ReactNode }) {
  return (
    <div className="bulb-grid min-w-0 p-[calc(var(--bulb)*4)] outline-offset-2 focus-within:outline-3 focus-within:outline-orange">
      {children}
    </div>
  );
}
