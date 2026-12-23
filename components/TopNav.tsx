import { navSections, profile } from '@/lib/data';

/** Single compact horizontal navigation bar for all viewports. */
export default function TopNav() {
  return (
    <header className="sticky top-0 z-20 border-b border-g200 bg-bg/95">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-6 py-3 lg:px-10">
        <a href="#top" className="shrink-0 text-base font-semibold tracking-tight text-ink">
          {profile.name}
        </a>
        <nav aria-label="Primary" className="min-w-0 flex-1">
          <ul className="flex items-center gap-1 overflow-x-auto whitespace-nowrap">
            {navSections.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="block rounded-md px-2.5 py-1.5 text-sm font-medium text-g600 transition hover:bg-g100 hover:text-ink"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={`mailto:${profile.email}`}
          className="hidden shrink-0 text-sm font-semibold text-emerald hover:underline sm:block"
        >
          Email
        </a>
      </div>
    </header>
  );
}
