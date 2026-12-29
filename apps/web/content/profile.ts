import type { Job, Project, Skill } from "./types";

export const skills: readonly Skill[] = [
  {
    skill: "Data pipelines",
    description: "",
    places: [
      {
        where: "LPL Data Distribution & Data Sharing team",
        what: "I work on Airflow pipelines every day, on AWS's managed service.",
      },
      {
        where: "Crawl",
        what: "A GitHub Action syncs the venue list from Google Places, city by city.",
      },
      {
        where: "Data Getta",
        what: "Loads Auburn Baseball's TrackMan pitch files into a database the web app reads.",
      },
      {
        where: "LPL internship",
        what: "Built one ingestion API that streams application and audit logs into Kafka.",
      },
    ],
  },
  {
    skill: "SQL",
    description: "",
    places: [
      {
        where: "LPL Data Distribution & Data Sharing team",
        what: "Snowflake and Postgres daily. Moved our Snowflake access from passwords to key pairs.",
      },
      {
        where: "Crawl",
        what: "PostGIS finds nearby bars, and the voting rules are enforced inside Postgres.",
      },
      {
        where: "Data Getta",
        what: "Keeps its pitch data in PostgreSQL, read through Prisma.",
      },
      { where: "Saberin", what: "Built .NET services on Entity Framework." },
    ],
  },
  {
    skill: "AWS",
    description: "",
    places: [
      {
        where: "LPL Data Distribution & Data Sharing team",
        what: "Glue, Lambda and Athena are part of my daily work.",
      },
      {
        where: "LPL DevOps",
        what: "Built production Blue/Green deployments on EKS.",
      },
      {
        where: "LPL internship",
        what: "Standardized how Lambda functions and API Gateway endpoints deploy.",
      },
    ],
  },
  {
    skill: "Deployment Pipelines",
    description: "",
    places: [
      {
        where: "LPL data team",
        what: "Helped pilot a faster release path for Snowflake changes with Liquibase.",
      },
      {
        where: "Crawl",
        what: "Ships through GitHub Actions. I push a tag and the pipeline takes over.",
      },
      {
        where: "LPL DevOps",
        what: "Blue/Green releases, so a bad one is a single traffic switch from being undone.",
      },
      {
        where: "LPL internship",
        what: "Wrote the Lambda and API Gateway deployment standard in Terraform.",
      },
    ],
  },
  {
    skill: "Feature flags",
    description: "",
    places: [
      {
        where: "LPL DevOps",
        what: "LaunchDarkly subject-matter expert. Helped automate the rules 10+ teams release flags through.",
      },
    ],
  },
  {
    skill: "Python",
    description: "",
    places: [
      {
        where: "LPL data team",
        what: "The Airflow pipelines I work on are written in Python.",
      },
      {
        where: "Data Getta",
        what: "The pitch file parser is written in Python.",
      },
      {
        where: "LPL internship",
        what: "Used it with Terraform to standardize deployments.",
      },
    ],
  },
  {
    skill: "TypeScript",
    description: "",
    places: [
      {
        where: "LPL data team",
        what: "Moved our web app from Angular 15 to 22.",
      },
      {
        where: "Crawl",
        what: "An Expo and React Native app, in TypeScript throughout.",
      },
      {
        where: "Data Getta",
        what: "The Next.js web app, with player and team pages.",
      },
    ],
  },
  {
    skill: "C# and .NET",
    description: "",
    places: [
      {
        where: "LPL Data Distribution & Data Sharing team",
        what: ".NET APIs are part of my daily work.",
      },
      {
        where: "Saberin",
        what: "Built a .NET API that syncs Toggl time entries with Jira.",
      },
    ],
  },
];
export const projects = {
  crawl: {
    title: "Crawl",
    status: "beta",
    link: "https://github.com/tyler-teufel/crawl",
    stack: ["TypeScript", "Expo", "React Native", "Supabase", "PostGIS"],
    description:
      "A mobile app where people vote on tonight's best bars. Everyone gets three votes a day, and a map shows what's nearby. It starts with Charlotte and two towns on Long Island.",
  },
  "data-getta": {
    title: "Data Getta",
    status: "senior project",
    link: null,
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Python"],
    description:
      "Pitch-tracking analytics for Auburn Baseball, built with a senior design team. It loads TrackMan files into a database and turns them into player and team pages.",
  },
} as const satisfies Record<string, Project>;

export const jobs = {
  data_engineer: {
    title: "Data Engineer",
    company: "LPL Financial",
    dates: "June 2026 to Februrary 2027",
    highlights: [
      "Converted all 4 projects with Snowflake connections from password to RSA key-pair authentication.",
      "Migrated our UI Application from Angular v15 to v22, and migrated all components off LPL Extreme.",
      "Remediated 200+ Arnica security vulnerabilities across 6+ different projects.",
    ],
  },
  devops: {
    title: "DevOps Engineer",
    company: "LPL Financial",
    dates: "July 2025 to June 2026",
    highlights: [
      "Built production Blue/Green deployment pattern on EKS.",
      "Helped build all internal automation for dev teams to utilize LaunchDarkly as a platform.",
      "Built PyDarkly, an internal Python CLI tool used for automating and interacting with our governed LaunchDarkly flag configurations.",
    ],
  },
  saberin: {
    title: "Full-Stack Developer",
    company: "Saberin Software",
    dates: "2023 to 2024",
    highlights: [
      "Built a .NET API from scratch that syncs Toggl time entries with Jira work items.",
      "Helped to rewrite logic behind a full stack .NET appliation used as a request for proposal system for a major hedgefund.",
      "Worked on Gulp.js website updates and new features.",
    ],
  },
} as const satisfies Record<string, Job>;

export const intro =
  "I'm a software engineer in Charlotte. I build data pipelines at LPL Financial, and before that I built the release tooling other teams ship with.";

export const certs = [
  "Snowflake SnowPro Core, Dec 2026",
  "GitHub Actions, Apr 2026",
  "LaunchDarkly Platinum Developer, Sept 2025",
  "AWS Certified Cloud Practitioner, July 2024",
] as const;

export const links = {
  github: "https://github.com/tyler-teufel",
  linkedin: "https://linkedin.com/in/tyler-teufel",
} as const;
