import { labEntries, labFocusAreas } from '@/lib/data';

/**
 * Distinct Engineering Lab section. Shows verified entries when they exist;
 * otherwise shows the four focus areas as scope only — no invented work.
 */
export default function EngineeringLab() {
  return (
    <section id="lab" aria-label="Engineering Lab" className="scroll-mt-24 border-l-2 border-emerald pl-6">
      <h2 className="font-mono text-sm font-semibold uppercase tracking-wider text-emerald">
        02 — Engineering Lab
      </h2>
      <p className="mt-3 leading-relaxed text-g600">
        Ongoing technical experiments, kept separate from client and production work. Entries appear here only
        when they are verified and written up.
      </p>
      {labEntries.length > 0 ? (
        <ul className="mt-6 space-y-6">
          {labEntries.map((entry) => (
            <li key={entry.title} className="border-t border-g200 pt-4">
              <p className="font-mono text-xs uppercase tracking-wider text-g500">
                {entry.category} · {entry.date}
              </p>
              <h3 className="mt-1 text-lg font-medium text-ink">{entry.title}</h3>
              <p className="mt-1 leading-relaxed text-g600">{entry.summary}</p>
            </li>
          ))}
        </ul>
      ) : (
        <>
          <h3 className="mt-6 font-mono text-xs font-semibold uppercase tracking-wider text-g500">
            Focus areas
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2" aria-label="Engineering Lab focus areas">
            {labFocusAreas.map((area) => (
              <li key={area} className="rounded-full border border-g200 px-3 py-1 text-xs font-medium text-g600">
                {area}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm italic text-g500">First verified experiments coming soon.</p>
        </>
      )}
    </section>
  );
}
