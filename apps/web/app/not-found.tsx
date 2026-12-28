import type { Metadata } from "next";
import { ScreenBezel } from "@/components/scoreboard/scoreboard-frame";
import { BulbText } from "@/components/ui/bulb-text";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="page-width grid min-h-dvh content-center justify-items-start gap-8 py-16">
      <h1 className="pixel-box w-full p-3.5 box-fill-royal-deep box-line-cream [--box-edge:3px]">
        <ScreenBezel>
          <span className="grid gap-[calc(var(--bulb)*6)] py-[calc(var(--bulb)*12)]">
            <BulbText scale={3} tone="orange">
              404
            </BulbText>
            <BulbText>Page not found</BulbText>
          </span>
        </ScreenBezel>
      </h1>
      <ButtonLink href="/">Back to the home page</ButtonLink>
    </main>
  );
}
