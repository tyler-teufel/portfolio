import { Band } from "@/components/ui/band";
import { links } from "@/content/profile";

const PROFILES = [
  { label: "GitHub", href: links.github },
  { label: "LinkedIn", href: links.linkedin },
] as const;

/** The last band, and the page's footer. An email link belongs here too. */
export function Contact() {
  return (
    <footer>
      <Band id="contact" tone="orange" from="royal">
        <h2 className="text-xl font-medium">Find me on</h2>
        <ul className="mt-3 flex flex-wrap gap-x-12 gap-y-4">
          {PROFILES.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className="font-display text-6xl leading-tight font-bold underline decoration-4 underline-offset-8 hover:decoration-8 lg:text-8xl"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </Band>
    </footer>
  );
}
