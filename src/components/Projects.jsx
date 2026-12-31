import { useEffect, useRef } from 'react';
import { PROJECTS } from '../data/portfolio';
import { gsap, prefersReducedMotion } from '../utils/gsapSetup';
import { ArrowUpRightIcon, GitHubIcon, SnowflakeIcon } from './Icons';

export default function Projects() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const cardsRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 76%',
          once: true,
        },
        defaults: { ease: 'power3.out' },
      });

      tl.fromTo(
        headingRef.current,
        { clipPath: 'inset(0 100% 0 0)', opacity: 0.4 },
        { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 0.9, ease: 'power3.inOut' }
      ).fromTo(
        cardsRef.current ? Array.from(cardsRef.current.children) : [],
        { opacity: 0, y: 32, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.85, stagger: 0.2 },
        '-=0.45'
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.26em] text-[#A9D9F2]">
            <SnowflakeIcon className="w-3.5 h-3.5" />
            <span>Selected Work</span>
            <SnowflakeIcon className="w-3.5 h-3.5" />
          </div>
          <h2
            ref={headingRef}
            className="mt-3 font-display text-2xl sm:text-4xl font-semibold tracking-[0.08em] text-[#F8FCFF]"
          >
            PROJECTS I&apos;VE WORKED ON
          </h2>
          <div className="mx-auto mt-4 frost-divider w-36" />
        </div>

        <div ref={cardsRef} className="space-y-10">
          {PROJECTS.map((project, idx) => (
            <article
              key={project.title}
              className="group ice-glass-strong rounded-3xl overflow-hidden transition-all duration-500 hover:border-[#DDF3FF]/50 hover:shadow-[0_28px_72px_rgba(117,189,229,0.18)]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Preview image */}
                <div
                  className={`lg:col-span-6 relative overflow-hidden bg-[#0B1C30] min-h-[260px] sm:min-h-[340px] ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-t ${
                      idx % 2 === 1 ? 'lg:bg-gradient-to-l' : 'lg:bg-gradient-to-r'
                    } from-[#0B1C30]/55 via-transparent to-transparent`}
                  />
                </div>

                {/* Details */}
                <div
                  className={`lg:col-span-6 p-7 sm:p-9 lg:p-10 flex flex-col justify-between ${
                    idx % 2 === 1 ? 'lg:order-1' : ''
                  }`}
                >
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#A9D9F2]/30 bg-[#173B5B]/45 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-[#DDF3FF] mb-4">
                      <SnowflakeIcon className="w-3 h-3 text-[#75BDE5]" />
                      <span>{project.badge}</span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-[0.04em] leading-snug text-[#F8FCFF]">
                      {project.title}
                    </h3>

                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#DCE6EF]/90">
                      {project.description}
                    </p>

                    <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm text-[#DDF3FF]/90">
                      {project.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 rotate-45 bg-[#75BDE5] shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    {project.note && (
                      <p className="mt-5 rounded-xl border border-[#A9D9F2]/20 bg-[#0B1C30]/55 px-4 py-2.5 text-xs text-[#A9D9F2]/95">
                        {project.note}
                      </p>
                    )}

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#A9D9F2]/28 bg-[#DDF3FF]/10 px-3 py-1 text-[11px] font-medium text-[#DDF3FF]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {(project.liveUrl || project.githubUrl) && (
                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#DDF3FF] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1C30] shadow-[0_10px_28px_rgba(117,189,229,0.28)] transition duration-300 hover:bg-[#F8FCFF] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F8FCFF]"
                        >
                          <span>View Live Project</span>
                          <ArrowUpRightIcon className="w-4 h-4" />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-[#A9D9F2]/45 bg-[#173B5B]/55 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8FCFF] transition duration-300 hover:border-[#DDF3FF]/80 hover:bg-[#173B5B]/80 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A9D9F2]"
                        >
                          <GitHubIcon className="w-4 h-4" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
