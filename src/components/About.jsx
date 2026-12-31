import { useEffect, useRef } from 'react';
import { PROFILE } from '../data/portfolio';
import { gsap, prefersReducedMotion } from '../utils/gsapSetup';
import { ArrowUpRightIcon, SnowflakeIcon } from './Icons';
import ProfilePhoto from './ProfilePhoto';

export default function About() {
  const sectionRef = useRef(null);
  const portraitWrapRef = useRef(null);
  const headingRef = useRef(null);
  const paragraphsRef = useRef(null);
  const decoFlakeRef = useRef(null);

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
        portraitWrapRef.current,
        { opacity: 0, y: 34, scale: 0.94 },
        { opacity: 1, y: 0, scale: 1, duration: 0.95 }
      )
        .fromTo(
          headingRef.current,
          { clipPath: 'inset(0 100% 0 0)', opacity: 0.4 },
          { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 0.9, ease: 'power3.inOut' },
          '-=0.65'
        )
        .fromTo(
          paragraphsRef.current ? Array.from(paragraphsRef.current.children) : [],
          { opacity: 0, y: 18, rotateX: -20, transformPerspective: 800, transformOrigin: 'top center' },
          { opacity: 1, y: 0, rotateX: 0, duration: 0.75, stagger: 0.14, ease: 'power2.out' },
          '-=0.45'
        );

      gsap.to(portraitWrapRef.current, {
        y: -8,
        duration: 4.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to(decoFlakeRef.current, {
        rotation: 360,
        duration: 28,
        repeat: -1,
        ease: 'none',
        transformOrigin: '50% 50%',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/4 -translate-y-1/2 h-96 w-96 rounded-full bg-[#75BDE5]/10 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Circular portrait suspended from an icy crystal line */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="flex flex-col items-center">
              <div
                aria-hidden="true"
                className="h-14 w-px bg-gradient-to-b from-transparent via-[#A9D9F2]/75 to-[#DDF3FF]"
              />
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rotate-45 border border-[#DDF3FF] bg-[#75BDE5]/50 shadow-[0_0_12px_rgba(221,243,255,0.65)] mb-2"
              />
            </div>

            <div ref={portraitWrapRef} className="relative group will-change-transform">
              <div className="rounded-full p-2.5 ice-glass-strong breathing-ice-glow">
                <div className="overflow-hidden rounded-full border border-[#DDF3FF]/40 w-60 h-60 sm:w-72 sm:h-72 lg:w-80 lg:h-80 bg-[#0B1C30]">
                  <ProfilePhoto className="h-full w-full transition-transform duration-700 group-hover:scale-[1.04]" />
                </div>
              </div>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 right-8 h-3 w-3 rotate-45 border border-[#DDF3FF]/70 bg-[#0B1C30] shadow-[0_0_12px_rgba(169,217,242,0.5)]"
              />
            </div>
          </div>

          {/* Right: Light frosted-glass editorial bio */}
          <div className="lg:col-span-7">
            <div className="ice-glass rounded-3xl p-7 sm:p-10">
              <div className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.26em] text-[#A9D9F2]">
                <span>{PROFILE.aboutEyebrow}</span>
                <SnowflakeIcon className="w-3.5 h-3.5 text-[#DDF3FF]" />
              </div>

              <div className="mt-4 flex items-center gap-3.5">
                <h2
                  ref={headingRef}
                  className="font-display text-2xl sm:text-4xl font-semibold tracking-[0.06em] text-[#F8FCFF]"
                >
                  {PROFILE.aboutHeading}
                </h2>
                <div ref={decoFlakeRef} className="text-[#A9D9F2] shrink-0">
                  <SnowflakeIcon className="w-6 h-6 sm:w-7 sm:h-7" strokeWidth={1.25} />
                </div>
              </div>

              <div className="mt-4 frost-divider w-28" />

              <div
                ref={paragraphsRef}
                className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-[#DCE6EF]/92"
              >
                {PROFILE.aboutParagraphs.map((text, idx) => (
                  <p key={idx} className="will-change-transform">
                    {text}
                  </p>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-[#A9D9F2]/45 bg-[#173B5B]/45 px-6 py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#F8FCFF] backdrop-blur-md shadow-[0_8px_24px_rgba(4,12,24,0.32),inset_0_1px_0_rgba(248,252,255,0.22)] transition duration-300 hover:border-[#DDF3FF]/80 hover:bg-[#173B5B]/72 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(117,189,229,0.26)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A9D9F2]"
                >
                  <SnowflakeIcon className="w-3.5 h-3.5 text-[#A9D9F2] transition-transform duration-500 group-hover:rotate-90" />
                  <span>View Resume</span>
                  <ArrowUpRightIcon className="w-4 h-4 text-[#DDF3FF]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
