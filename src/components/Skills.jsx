import { useEffect, useRef } from 'react';
import { SKILL_GROUPS } from '../data/portfolio';
import { gsap, isCompactViewport, prefersReducedMotion } from '../utils/gsapSetup';
import { SkillIcon, SnowflakeIcon } from './Icons';

export default function Skills() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const groupsRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const compact = isCompactViewport();
    const ctx = gsap.context(() => {
      const pills = groupsRef.current
        ? Array.from(groupsRef.current.querySelectorAll('.skill-pill'))
        : [];
      const groupLabels = groupsRef.current
        ? Array.from(groupsRef.current.querySelectorAll('.skill-group-label'))
        : [];

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
          once: true,
        },
      });

      tl.fromTo(
        headingRef.current,
        { clipPath: 'inset(0 100% 0 0)', opacity: 0.4 },
        { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 0.85, ease: 'power3.inOut' }
      )
        .fromTo(
          groupLabels,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.09, ease: 'power2.out' },
          '-=0.45'
        )
        .fromTo(
          pills,
          { scale: 0.5, opacity: 0, y: 20 },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.055,
            ease: 'back.out(1.5)',
            onComplete: () => {
              if (compact) return;
              pills.forEach((pill, i) => {
                gsap.to(pill, {
                  y: i % 2 === 0 ? -3.5 : 3.5,
                  duration: 2.9 + (i % 4) * 0.45,
                  repeat: -1,
                  yoyo: true,
                  ease: 'sine.inOut',
                  delay: (i % 5) * 0.12,
                });
              });
            },
          },
          '-=0.35'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-24 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-1/4 -translate-y-1/2 h-80 w-80 rounded-full bg-[#A9D9F2]/10 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.26em] text-[#A9D9F2]">
            <SnowflakeIcon className="w-3.5 h-3.5" />
            <span>Capabilities</span>
            <SnowflakeIcon className="w-3.5 h-3.5" />
          </div>
          <h2
            ref={headingRef}
            className="mt-3 font-display text-2xl sm:text-4xl font-semibold tracking-[0.08em] text-[#F8FCFF]"
          >
            MY TECHNICAL TOOLKIT
          </h2>
          <div className="mx-auto mt-4 frost-divider w-36" />
        </div>

        <div ref={groupsRef} className="space-y-9">
          {SKILL_GROUPS.map((group) => (
            <div key={group.title} className="text-center">
              <h3 className="skill-group-label text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A9D9F2]/90 mb-4">
                {group.title}
              </h3>
              <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
                {group.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="skill-pill ice-pill group inline-flex items-center gap-2.5 rounded-full px-5 py-3 text-sm font-medium text-[#F8FCFF] cursor-default hover:scale-[1.06] will-change-transform"
                  >
                    <span className="text-[#A9D9F2] transition-colors duration-300 group-hover:text-[#F8FCFF]">
                      <SkillIcon name={skill.icon} className="w-4 h-4" />
                    </span>
                    <span className="tracking-[0.02em]">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
