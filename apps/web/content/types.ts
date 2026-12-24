export type Job = {
  title: string;
  company: string;
  dates: string;
  highlights: readonly string[];
};

export type Project = {
  title: string;
  link: string | null;
  stack: readonly string[];
  description: string;
  status: "beta" | "senior project" | "building next";
};

export type Skill = {
  skill: string;
  description: string;
  places: readonly {
    where: string;
    what: string;
  }[];
};
