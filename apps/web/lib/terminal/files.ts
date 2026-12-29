import { certs, intro, jobs, projects } from "@/content/profile";
import type { Job, Project } from "@/content/types";
import type { Line, Tone } from "./types";

// 1. Makes one text line
export function text(value: string, tone: Tone = "bulb"): Line {
  return { kind: "text", text: value, tone };
}

// 2. Turn one job or project into the lines its file prints
function jobFile(job: Job): Line[] {
  return [];
}

function projectFile(project: Project): Line[] {
  return [];
}

// 3. The files: path -> Lines
export const files = new Map<string, readonly Line[]>([
  ["abouts.txt", [text(intro)]],
  ["certs.txt", certs.map((cert) => text(cert))],
]);

//4. "devops" typed in "experience" -> "experience/devops"
export function resolvePath(cwd: string, input: string): string {
  return "";
}

export function list(folder: string): string[] | null {
  return null;
}
