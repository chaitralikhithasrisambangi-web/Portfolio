import { useEffect, useRef } from 'react';
import { CERTIFICATES } from '../data/portfolio';
import { gsap, prefersReducedMotion } from '../utils/gsapSetup';
import { ArrowUpRightIcon, AwardIcon, SnowflakeIcon } from './Icons';

export default function Certificates() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
          once: true,
        },
        defaults: { ease: 'power3.out' },
      });

      tl.fromTo(
        headingRef.current,
        { clipPath: 'inset(0 100% 0 0)', opacity: 0.4 },
        { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 0.88, ease: 'power3.inOut' }
      ).fromTo(
        gridRef.current ? Array.from(gridRef.current.children) : [],
        { opacity: 0, y: 24, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.68, stagger: 0.1 },
        '-=0.45'
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="certificates"
      ref={sectionRef}
      className="relative py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.26em] text-[#A9D9F2]">
            <SnowflakeIcon className="w-3.5 h-3.5" />
            <span>Credentials</span>
            <SnowflakeIcon className="w-3.5 h-3.5" />
          </div>
          <h2
            ref={headingRef}
            className="mt-3 font-display text-2xl sm:text-4xl font-semibold tracking-[0.08em] text-[#F8FCFF]"
          >
            MY CERTIFICATIONS
          </h2>
          <div className="mx-auto mt-4 frost-divider w-36" />
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {CERTIFICATES.map((cert) => (
            <article
              key={`${cert.issuer}-${cert.title}`}
              className="group ice-glass rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[#DDF3FF]/50 hover:shadow-[0_20px_50px_rgba(117,189,229,0.16)]"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#A9D9F2]/35 bg-[#173B5B]/45 text-[#A9D9F2] transition-colors duration-300 group-hover:text-[#F8FCFF] group-hover:border-[#DDF3FF]/60">
                    <AwardIcon className="w-5 h-5" />
                  </div>
                  <span className="rounded-full border border-[#A9D9F2]/25 bg-[#0B1C30]/55 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#DDF3FF]">
                    {cert.category}
                  </span>
                </div>

                <h3 className="font-display text-base sm:text-lg font-medium tracking-[0.03em] leading-snug text-[#F8FCFF]">
                  {cert.title}
                </h3>
                <p className="mt-2 text-sm text-[#A9D9F2]/90">{cert.issuer}</p>
              </div>

              {cert.fileUrl && (
                <div className="mt-6">
                  <a
                    href={cert.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#DDF3FF] hover:text-[#F8FCFF] transition-colors"
                  >
                    <span>View Certificate</span>
                    <ArrowUpRightIcon className="w-4 h-4" />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
