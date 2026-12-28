import { Band } from "@/components/ui/band";
import { jobs } from "@/content/profile";
import type { Job } from "@/content/types";

function Highlights({ items }: { items: Job["highlights"] }) {
  return (
    <ul className="grid gap-4">
      {items.map((item) => (
        <li key={item} className="text-pretty">
          {item}
        </li>
      ))}
    </ul>
  );
}

/** The newest job gets the room. Earlier ones share the row below it. */
export function Experience() {
  const [current, ...earlier]: Job[] = Object.values(jobs);

  return (
    <Band id="experience" tone="royal" from="night">
      <h2 className="sr-only">Experience</h2>
      {current && (
        <article className="grid gap-x-16 gap-y-8 lg:grid-cols-[5fr_7fr]">
          <header>
            <p className="text-lg text-orange-soft">{current.dates}</p>
            <h3 className="mt-3 font-display text-5xl leading-none font-bold text-balance lg:text-7xl">
              {current.title}
            </h3>
            <p className="mt-3 text-xl text-mist">{current.company}</p>
          </header>
          <div className="text-xl leading-normal lg:pt-10">
            <Highlights items={current.highlights} />
          </div>
        </article>
      )}
      <div className="mt-16 grid gap-x-16 gap-y-12 lg:mt-20 lg:grid-cols-2">
        {earlier.map((job) => (
          <article key={`${job.company} ${job.dates}`}>
            <h3 className="font-display text-3xl leading-none font-semibold">{job.title}</h3>
            <p className="mt-2 mb-5 text-mist">
              {job.company}, {job.dates}
            </p>
            <div className="text-lg leading-normal">
              <Highlights items={job.highlights} />
            </div>
          </article>
        ))}
      </div>
    </Band>
  );
}
