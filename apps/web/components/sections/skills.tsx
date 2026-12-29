import { Band } from "@/components/ui/band";
import { Plate } from "@/components/ui/plate";
import { skills } from "@/content/profile";

/** The place that gets orange plates. Has to match a `where` in the content. */
const CURRENT_PLACE = "LPL data team";

/**
 * Every skill and the places it was used. For now the plates are labels. Give
 * each one `selected` and `onSelect` from a client component to show its `what`.
 */
export function Skills() {
  return (
    <Band id="skills" tone="night" from="royal">
      <h2 className="font-display text-5xl leading-none font-bold text-balance lg:text-7xl">
        What I&rsquo;ve used, and where
      </h2>
      <p className="mt-4 text-lg text-mist">Orange is my current team.</p>
      <dl className="mt-10 lg:mt-14">
        {skills.map(({ skill, places }) => (
          <div
            key={skill}
            className="grid gap-x-8 gap-y-3 border-t-2 border-royal py-4 sm:grid-cols-[14rem_minmax(0,1fr)] sm:items-center"
          >
            <dt className="font-display text-2xl leading-none font-semibold">{skill}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {places.map(({ where }) => (
                  <li key={where}>
                    <Plate now={where === CURRENT_PLACE}>{where}</Plate>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Band>
  );
}
