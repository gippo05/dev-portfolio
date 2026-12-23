import TopNav from '@/components/TopNav';
import Hero from '@/components/Hero';
import Projects from '@/components/sections/Projects';
import EngineeringLab from '@/components/sections/EngineeringLab';
import GithubActivity from '@/components/sections/GithubActivity';
import Experience from '@/components/sections/Experience';
import Writing from '@/components/sections/Writing';
import Certifications from '@/components/sections/Certifications';

/**
 * Personal engineering hub: compact horizontal navigation, prominent
 * introduction and portrait, projects and engineering work first,
 * employment last. Sections without verified content stay hidden.
 */
export default function Page() {

const getFullYear = new Date().getFullYear();

  return (
    <div id="top" className="relative">
      <TopNav />
      <main className="mx-auto max-w-4xl px-6 py-10 lg:px-10">
        <a
          href="#projects"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-emerald focus:px-4 focus:py-2 focus:font-semibold focus:text-bg"
        >
          Skip to Projects
        </a>
        <Hero />
        <div className="mt-14 space-y-20">
          <Projects />
          <EngineeringLab />
          <GithubActivity />
          <Experience />
          <Writing />
          <Certifications />
          <footer className="border-t border-g200 pt-6 text-sm leading-relaxed">
            <p>Built by Gian Sarinas. All rights reserved. {getFullYear}</p>
          </footer>
        </div>
      </main>
    </div>
  );
}
