import { Skyline } from "@/components/scoreboard/skyline";
import { StaticScoreboard } from "@/components/scoreboard/static-scoreboard";
import { Certifications } from "@/components/sections/certifications";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { SiteHeader } from "@/components/site/site-header";
import { ButtonLink } from "@/components/ui/button-link";
import { intro, links } from "@/content/profile";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="page-width pt-2 pb-14">
          <Skyline />
          <StaticScoreboard />
          <div className="mt-7 flex flex-wrap items-center justify-between gap-x-14 gap-y-5">
            <p className="max-w-[34em] flex-[1_1_420px] text-xl leading-normal text-pretty">{intro}</p>
            <div className="flex gap-2.5">
              <ButtonLink href={links.github}>GitHub</ButtonLink>
              <ButtonLink href={links.linkedin} variant="outline">
                LinkedIn
              </ButtonLink>
            </div>
          </div>
        </div>
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
      </main>
      <Contact />
    </>
  );
}
