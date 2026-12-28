const LINKS = [
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#crawl" },
  { label: "Contact", href: "#contact" },
] as const;

/** The nav, on a night sky that dithers down to the blue behind the skyline. */
export function SiteHeader() {
  return (
    <header>
      <a
        href="#main"
        className="sr-only z-10 bg-chalk px-4 py-3 font-semibold text-night focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:px-4 focus:py-3"
      >
        Skip to content
      </a>
      <div className="bg-night">
        <div className="page-width flex flex-wrap items-center justify-between gap-x-8 pt-3 pb-4">
          <p className="py-2.5 text-lg font-medium">Tyler Teufel</p>
          <nav aria-label="Sections" className="-mx-2.5">
            <ul className="flex flex-wrap">
              {LINKS.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="inline-block px-2.5 py-2.5 font-medium sm:text-lg decoration-2 underline-offset-6 hover:underline"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
      <div aria-hidden="true">
        <div className="bg-royal-deep">
          <div className="dither-night" />
          <div className="h-4" />
        </div>
        <div className="dither-royal-deep" />
      </div>
    </header>
  );
}
