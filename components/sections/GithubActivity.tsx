import { profile } from '@/lib/data';

type GithubEvent = {
  id: number;
  type: string;
  created_at: string;
  repo?: { name?: string };
  payload?: { action?: string };
};

const labels: Record<string, string> = {
  PushEvent: 'Pushed to',
  CreateEvent: 'Created',
  WatchEvent: 'Starred',
  ForkEvent: 'Forked',
  IssuesEvent: 'Updated issues in',
  PullRequestEvent: 'Updated a pull request in',
  ReleaseEvent: 'Released',
  PublicEvent: 'Made public',
};

async function getRecentEvents(): Promise<GithubEvent[] | null> {
  try {
    const response = await fetch('https://api.github.com/users/gippo05/events/public?per_page=10', {
      headers: { Accept: 'application/vnd.github+json' },
      next: { revalidate: 3600 },
    });
    if (!response.ok) return null;
    const events = (await response.json()) as GithubEvent[];
    return events.filter((event) => event.repo?.name && labels[event.type]).slice(0, 5);
  } catch {
    return null;
  }
}

/** Hidden entirely when the API is unavailable or returns too few items. */
export default async function GithubActivity() {
  const events = await getRecentEvents();
  if (!events || events.length < 3) return null;

  return (
    <section id="github" aria-label="GitHub activity" className="scroll-mt-24">
      <h2 className="font-mono text-sm font-semibold uppercase tracking-wider text-emerald">
        03 — GitHub Activity
      </h2>
      <ul className="mt-6 space-y-3">
        {events.map((event) => (
          <li key={event.id} className="flex flex-wrap items-baseline gap-x-3 leading-relaxed">
            <span className="font-mono text-xs text-g500">
              {new Intl.DateTimeFormat('en-PH', { month: 'short', day: 'numeric', year: 'numeric' }).format(
                new Date(event.created_at),
              )}
            </span>
            <span className="text-g600">
              {labels[event.type]}{' '}
              <a
                href={`${profile.github}/${event.repo!.name!.split('/')[1]}`}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-ink hover:underline"
              >
                {event.repo!.name}
              </a>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm">
        <a href={profile.github} target="_blank" rel="noreferrer" className="font-semibold text-ink hover:underline">
          View all on GitHub ↗
        </a>
      </p>
    </section>
  );
}
