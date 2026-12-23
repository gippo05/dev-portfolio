import { certifications } from '@/lib/data';

export default function Certifications() {
  return (
    <section id="certifications" aria-label="Certifications" className="scroll-mt-24">
      <h2 className="font-mono text-sm font-semibold uppercase tracking-wider text-emerald">
        05 — Certifications
      </h2>
      <ul className="mt-6 flex flex-wrap gap-2">
        {certifications.map((cert) => (
          <li key={cert} className="rounded-full border border-g200 px-3 py-1.5 text-sm font-medium text-g700">
            {cert}
          </li>
        ))}
      </ul>
    </section>
  );
}
