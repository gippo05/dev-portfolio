import { experience, selectedWork, stack } from '@/lib/data';

export default function Experience() {
  return (
    <section id="experience" aria-label="Experience" className="scroll-mt-24">
      <h2 className="font-mono text-sm font-semibold uppercase tracking-wider text-emerald">
        04 — Experience
      </h2>
      <ul className="mt-6 space-y-6">
        {experience.map((entry) => (
          <li key={`${entry.company}-${entry.role}`} className="grid gap-2 sm:grid-cols-[10rem_1fr]">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-g500">{entry.range}</p>
            <div>
              <h3 className="text-lg font-medium text-ink">
                {entry.role} <span aria-hidden="true" className="text-g400">·</span> {entry.company}
              </h3>
              <p className="mt-1 leading-relaxed text-g600">{entry.summary}</p>
              {entry.confidentialityNote && (
                <p className="mt-1 text-sm italic text-g500">{entry.confidentialityNote}</p>
              )}
            </div>
          </li>
        ))}
      </ul>

      <h3 className="mt-12 font-mono text-xs font-semibold uppercase tracking-wider text-g500">Selected work</h3>
      <ul className="mt-4 space-y-4">
        {selectedWork.map((item) => (
          <li key={item.title} className="border-t border-g200 pt-4">
            <h4 className="font-medium text-ink">{item.title}</h4>
            <p className="mt-1 leading-relaxed text-g600">{item.summary}</p>
          </li>
        ))}
      </ul>

      <h3 className="mt-12 font-mono text-xs font-semibold uppercase tracking-wider text-g500">Stack</h3>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Stack">
        {stack.map((item) => (
          <li key={item} className="rounded-full border border-g200 px-3 py-1 text-xs font-medium text-g600">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
