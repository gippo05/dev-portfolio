import { writing } from '@/lib/data';

/** Hidden until a real article exists. */
export default function Writing() {
  if (writing.length === 0) return null;
  return (
    <section id="writing" aria-label="Writing" className="scroll-mt-24">
      <h2 className="font-mono text-sm font-semibold uppercase tracking-wider text-g500">06 — Writing</h2>
      <ul className="mt-6 space-y-6">
        {writing.map((post) => (
          <li key={post.href} className="border-t border-g200 pt-4">
            <p className="font-mono text-xs text-g500">{post.date}</p>
            <h3 className="mt-1 text-lg font-medium text-ink">
              <a href={post.href} target="_blank" rel="noreferrer" className="hover:underline">
                {post.title}
              </a>
            </h3>
            <p className="mt-1 leading-relaxed text-g600">{post.excerpt}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
