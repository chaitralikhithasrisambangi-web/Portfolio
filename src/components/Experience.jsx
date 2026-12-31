import { useEffect, useRef } from 'react';
import { EXPERIENCES } from '../data/portfolio';
import { gsap, prefersReducedMotion } from '../utils/gsapSetup';
import { BriefcaseIcon, IceCrystalIcon, SnowflakeIcon } from './Icons';

export default function Experience() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const lineRef = useRef(null);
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
        { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 0.88, ease: 'power3.inOut' }
      )
        .fromTo(
          lineRef.current,
          { scaleY: 0, transformOrigin: 'top center' },
          { scaleY: 1, duration: 0.85, ease: 'power2.out' },
          '-=0.45'
        )
        .fromTo(
          cardsRef.current ? Array.from(cardsRef.current.children) : [],
          { opacity: 0, x: -20, y: 16 },
          { opacity: 1, x: 0, y: 0, duration: 0.72, stagger: 0.16 },
          '-=0.6'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.26em] text-[#A9D9F2]">
            <SnowflakeIcon className="w-3.5 h-3.5" />
            <span>Internships</span>
            <SnowflakeIcon className="w-3.5 h-3.5" />
          </div>
          <h2
            ref={headingRef}
            className="mt-3 font-display text-2xl sm:text-4xl font-semibold tracking-[0.08em] text-[#F8FCFF]"
          >
            MY PROFESSIONAL EXPERIENCE
          </h2>
          <div className="mx-auto mt-4 frost-divider w-36" />
        </div>

        <div className="relative pl-12 sm:pl-14">
          <div
            ref={lineRef}
            aria-hidden="true"
            className="ice-timeline-line absolute left-4 sm:left-5 top-2 bottom-2 w-[2px] rounded-full"
          />

          <div ref={cardsRef} className="space-y-8">
            {EXPERIENCES.map((exp) => (
              <article
                key={`${exp.role}-${exp.organization}`}
                className="relative ice-glass rounded-2xl p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#DDF3FF]/45 hover:shadow-[0_24px_56px_rgba(117,189,229,0.16)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[2.65rem] sm:-left-[2.9rem] top-7 flex h-8 w-8 items-center justify-center rounded-full border border-[#DDF3FF]/80 bg-[#0B1C30] text-[#A9D9F2] shadow-[0_0_18px_rgba(117,189,229,0.5)]"
                >
                  <IceCrystalIcon className="w-4 h-4" />
                </span>

                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A9D9F2]/30 bg-[#173B5B]/45 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[#DDF3FF]">
                    <BriefcaseIcon className="w-3.5 h-3.5 text-[#75BDE5]" />
                    <span>{exp.mode}</span>
                  </span>
                  <span className="text-xs font-semibold tracking-[0.08em] text-[#75BDE5]">
                    {exp.duration}
                  </span>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-medium tracking-[0.03em] text-[#F8FCFF]">
                  {exp.role}
                </h3>
                <p className="mt-1.5 text-sm text-[#DDF3FF]/92">
                  {exp.organizationLabel ? `${exp.organizationLabel}: ` : ''}
                  <span className="font-medium text-[#F8FCFF]">{exp.organization}</span>
                </p>
                {exp.collaboration && (
                  <p className="mt-1 text-xs sm:text-sm text-[#DCE6EF]/78 leading-relaxed">
                    {exp.collaboration}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
