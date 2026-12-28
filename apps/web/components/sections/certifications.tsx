import { Band } from "@/components/ui/band";
import { certs } from "@/content/profile";

export function Certifications() {
  return (
    <Band id="certifications" tone="royal" from="night">
      <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[5fr_7fr]">
        <h2 className="font-display text-5xl leading-none font-bold lg:text-7xl">Certified</h2>
        <ul className="text-xl leading-snug">
          {certs.map((cert) => (
            <li key={cert} className="border-t-2 border-royal-deep py-4">
              {cert}
            </li>
          ))}
        </ul>
      </div>
    </Band>
  );
}
