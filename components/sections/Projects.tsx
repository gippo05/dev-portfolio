import Image from 'next/image';
import { projects, type Project } from '@/lib/data';

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group grid gap-5 border-t border-g200 py-8 sm:grid-cols-2">
      <div className="min-w-0">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald">{project.subtitle}</p>
        <h3 className="mt-2 text-xl font-semibold tracking-tight text-ink">
          <a href={project.live ?? project.code} target="_blank" rel="noreferrer" className="hover:underline">
            {project.title}
          </a>
        </h3>
        <p className="mt-3 leading-relaxed text-g600">{project.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${project.title} stack`}>
          {project.stack.map((item) => (
            <li key={item} className="rounded-full border border-g200 px-3 py-1 text-xs font-medium text-g600">
              {item}
            </li>
          ))}
        </ul>
        {(project.live || project.code) && (
          <p className="mt-4 flex flex-wrap gap-4 text-sm font-semibold">
            {project.live && (
              <a href={project.live} target="_blank" rel="noreferrer" className="text-ink hover:underline">
                Live demo ↗
              </a>
            )}
            {project.code && (
              <a href={project.code} target="_blank" rel="noreferrer" className="text-ink hover:underline">
                View code ↗
              </a>
            )}
          </p>
        )}
      </div>
      <div className="space-y-4">
        {project.images.map((image) => (
          <div key={image.src} className="overflow-hidden rounded-xl border border-g200 bg-g50">
            <Image
              src={image.src}
              alt={image.alt}
              width={1100}
              height={720}
              quality={90}
              className="h-auto w-full object-cover transition duration-300 group-hover:scale-[1.01]"
              sizes="(max-width: 640px) 100vw, 45vw"
            />
          </div>
        ))}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" aria-label="Projects" className="scroll-mt-24">
      <h2 className="font-mono text-sm font-semibold uppercase tracking-wider text-emerald">
        01 — Projects
      </h2>
      <div className="mt-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
