import { useEffect, useRef } from 'react';
import { EDUCATION } from '../data/portfolio';
import { gsap, prefersReducedMotion } from '../utils/gsapSetup';
import { IceCrystalIcon, SnowflakeIcon } from './Icons';

export default function Education() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const lineRef = useRef(null);
  const listRef = useRef(null);
  const markersRef = useRef([]);
  const decoFlakesRef = useRef([]);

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
      )
        .fromTo(
          lineRef.current,
          { scaleY: 0, transformOrigin: 'top center' },
          { scaleY: 1, duration: 0.9, ease: 'power2.out' },
          '-=0.45'
        )
        .fromTo(
          markersRef.current.filter(Boolean),
          { y: -85, opacity: 0, rotation: -35, scale: 0.72 },
          {
            y: 0,
            opacity: 1,
            rotation: 0,
            scale: 1,
            duration: 0.95,
            stagger: 0.16,
            ease: 'elastic.out(1, 0.72)',
          },
          '-=0.7'
        )
        .fromTo(
          decoFlakesRef.current.filter(Boolean),
          { y: -65, opacity: 0, rotation: -25 },
          {
            y: 0,
            opacity: 0.48,
            rotation: 0,
            duration: 1.0,
            stagger: 0.12,
            ease: 'power2.out',
          },
          '-=0.85'
        )
        .fromTo(
          listRef.current ? Array.from(listRef.current.children) : [],
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 0.72, stagger: 0.16 },
          '-=0.75'
        );

      decoFlakesRef.current.filter(Boolean).forEach((flake, i) => {
        gsap.to(flake, {
          rotation: i % 2 === 0 ? 360 : -360,
          duration: 28 + i * 6,
          repeat: -1,
          ease: 'none',
          delay: 1.2,
          transformOrigin: '50% 50%',
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative py-24 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div
        ref={(el) => (decoFlakesRef.current[0] = el)}
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute top-24 left-8 lg:left-16 text-[#A9D9F2]/35"
      >
        <SnowflakeIcon className="w-12 h-12" strokeWidth={1.15} />
      </div>
      <div
        ref={(el) => (decoFlakesRef.current[1] = el)}
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute top-44 right-10 lg:right-20 text-[#DDF3FF]/30"
      >
        <IceCrystalIcon className="w-11 h-11" />
      </div>
      <div
        ref={(el) => (decoFlakesRef.current[2] = el)}
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute bottom-28 left-12 lg:left-24 text-[#DDF3FF]/25"
      >
        <IceCrystalIcon className="w-10 h-10" />
      </div>
      <div
        ref={(el) => (decoFlakesRef.current[3] = el)}
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute bottom-20 right-12 lg:right-24 text-[#A9D9F2]/30"
      >
        <SnowflakeIcon className="w-10 h-10" strokeWidth={1.15} />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.26em] text-[#A9D9F2]">
            <SnowflakeIcon className="w-3.5 h-3.5" />
            <span>Academic Path</span>
            <SnowflakeIcon className="w-3.5 h-3.5" />
          </div>
          <h2
            ref={headingRef}
            className="mt-3 font-display text-2xl sm:text-4xl font-semibold tracking-[0.08em] text-[#F8FCFF]"
          >
            MY ACADEMIC JOURNEY
          </h2>
          <div className="mx-auto mt-4 frost-divider w-36" />
        </div>

        <div className="relative">
          <div
            ref={lineRef}
            aria-hidden="true"
            className="ice-timeline-line absolute top-2 bottom-2 left-5 md:left-1/2 md:-translate-x-1/2 w-[2px] rounded-full"
          />

          <div ref={listRef} className="space-y-10 md:space-y-12">
            {EDUCATION.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={item.degree}
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div
                    ref={(el) => (markersRef.current[idx] = el)}
                    aria-hidden="true"
                    className="absolute left-5 md:left-1/2 -translate-x-1/2 top-7 md:top-1/2 md:-translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#DDF3FF]/75 bg-[#0B1C30] text-[#A9D9F2] shadow-[0_0_22px_rgba(117,189,229,0.45)]"
                  >
                    {idx % 2 === 0 ? (
                      <SnowflakeIcon className="w-4 h-4" />
                    ) : (
                      <IceCrystalIcon className="w-4 h-4" />
                    )}
                  </div>

                  <div
                    className={`w-full md:w-[calc(50%-2.75rem)] pl-14 md:pl-0 ${
                      isLeft ? 'md:pr-2' : 'md:pl-2'
                    }`}
                  >
                    <article className="ice-glass rounded-2xl p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#DDF3FF]/45 hover:shadow-[0_24px_56px_rgba(117,189,229,0.16)]">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center rounded-full border border-[#A9D9F2]/30 bg-[#173B5B]/45 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[#DDF3FF]">
                          {item.tag}
                        </span>
                        <span className="text-xs font-semibold tracking-[0.14em] text-[#75BDE5]">
                          {item.period}
                        </span>
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-medium tracking-[0.03em] text-[#F8FCFF]">
                        {item.degree}
                      </h3>
                      <p className="mt-2 text-sm text-[#DCE6EF]/88 leading-relaxed">
                        {item.institution}
                      </p>
                    </article>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
