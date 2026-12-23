import Image from 'next/image';
import { profile } from '@/lib/data';

export default function Hero() {
  return (
    <header className="pb-4">
      <div className="flex flex-col gap-8 sm:flex-row sm:items-start">
        <div className="min-w-0 flex-1">
          <h1 className="text-4xl font-bold tracking-tight text-ink sm:text-5xl">{profile.name}</h1>
          <p className="mt-2 text-lg font-medium">
            <span className="text-emerald">{profile.headline}</span>
            <span aria-hidden="true" className="text-g500"> · </span>
            <span className="text-g600">{profile.location}</span>
          </p>
          <p className="mt-4 max-w-xl leading-relaxed text-g600">{profile.intro}</p>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer" className="text-ink hover:text-emerald">
                GitHub ↗
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-ink hover:text-emerald">
                LinkedIn ↗
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`} className="text-ink hover:text-emerald">
                Email
              </a>
            </li>
          </ul>
        </div>
        <Image
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          width={1254}
          height={1254}
          quality={90}
          priority
          className="h-auto w-36 shrink-0 self-center rounded-2xl border border-g200 object-cover sm:w-44 sm:self-start"
          sizes="(max-width: 640px) 144px, 176px"
        />
      </div>
    </header>
  );
}
