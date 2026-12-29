import { Band } from "@/components/ui/band";
import { ButtonLink } from "@/components/ui/button-link";
import { projects } from "@/content/profile";
import type { Project } from "@/content/types";

function ProjectBody({ project }: { project: Project }) {
  return (
    <div className="max-w-[38em]">
      <p className="text-xl leading-normal text-pretty">{project.description}</p>
      <p className="mt-5 text-chalk/80">
        <span className="first-letter:uppercase inline-block">{project.status}</span>. Built with{" "}
        {project.stack.join(", ")}.
      </p>
      {project.link && (
        <p className="mt-8">
          <ButtonLink href={project.link}>See the code</ButtonLink>
        </p>
      )}
    </div>
  );
}

export function Projects() {
  return (
    <>
      <Band id="crawl" tone="crawl" from="royal">
        <div className="grid items-center gap-x-16 gap-y-6 lg:grid-cols-[5fr_7fr]">
          <h2 className="font-display text-8xl leading-[0.85] font-bold lg:text-[11rem]">
            {projects.crawl.title}
          </h2>
          <ProjectBody project={projects.crawl} />
        </div>
      </Band>
      <Band id="data-getta" tone="night" from="crawl">
        <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[5fr_7fr]">
          <h2 className="font-display text-5xl leading-none font-bold lg:text-7xl">
            {projects["data-getta"].title}
          </h2>
          <ProjectBody project={projects["data-getta"]} />
        </div>
      </Band>
    </>
  );
}
