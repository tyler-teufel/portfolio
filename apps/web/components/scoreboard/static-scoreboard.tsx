import { BulbText } from "@/components/ui/bulb-text";
import { LineupItem } from "./lineup-item";
import { ScoreboardFrame, ScreenBezel } from "./scoreboard-frame";

const LINEUP = [
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Crawl", href: "#crawl" },
  { label: "Data Getta", href: "#data-getta" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
] as const;

/**
 * Holds the scoreboard's place until the terminal exists. The lineup links to
 * the sections below, so nothing on the page is a dead button. The interactive
 * version can reuse the same frame, bezel and lineup rows.
 */
export function StaticScoreboard() {
  return (
    <ScoreboardFrame
      lineup={LINEUP.map((item, index) => (
        <LineupItem key={item.href} number={index + 1} {...item} />
      ))}
    >
      <ScreenBezel>
        <div className="grid min-h-[calc(var(--bulb)*84)] content-center gap-[calc(var(--bulb)*6)]">
          <h1>
            <BulbText scale={3}>Tyler Teufel</BulbText>
          </h1>
          <div className="grid gap-[calc(var(--bulb)*3)]">
            <BulbText>Software engineer, data and DevOps</BulbText>
            <BulbText>Charlotte, NC</BulbText>
          </div>
        </div>
      </ScreenBezel>
    </ScoreboardFrame>
  );
}
