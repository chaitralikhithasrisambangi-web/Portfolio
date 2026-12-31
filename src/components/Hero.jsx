import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolio';
import { gsap, prefersReducedMotion } from '../utils/gsapSetup';
import { ChevronDownIcon, DownloadIcon, IceCrystalIcon, SnowflakeIcon } from './Icons';
import ProfilePhoto from './ProfilePhoto';
import SnowAtmosphere from './SnowAtmosphere';

export default function Hero() {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const frameRef = useRef(null);
  const leftCrystalRef = useRef(null);
  const rightCrystalRef = useRef(null);
  const eyebrowRef = useRef(null);
  const nameRef = useRef(null);
  const titlesRef = useRef(null);
  const introRef = useRef(null);
  const ctaRef = useRef(null);
  const scrollIndicatorRef = useRef(null);
  const [resumeNotice, setResumeNotice] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        bgRef.current,
        { opacity: 0, scale: 1.06 },
        { opacity: 1, scale: 1, duration: 1.25, ease: 'power2.out' }
      )
        .fromTo(
          [leftCrystalRef.current, rightCrystalRef.current],
          { opacity: 0, x: (i) => (i === 0 ? -42 : 42) },
          { opacity: 0.55, x: 0, duration: 0.9, stagger: 0.08 },
          '-=0.8'
        )
        .fromTo(
          frameRef.current,
          { opacity: 0, scale: 0.9, y: 24 },
          { opacity: 1, scale: 1, y: 0, duration: 0.95, ease: 'power3.out' },
          '-=0.65'
        )
        .fromTo(
          eyebrowRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.6'
        )
        .fromTo(
          nameRef.current,
          { clipPath: 'inset(0 100% 0 0)', opacity: 0.4 },
          { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 1.0, ease: 'power3.inOut' },
          '-=0.45'
        )
        .fromTo(
          titlesRef.current ? Array.from(titlesRef.current.children) : [],
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.65, stagger: 0.1 },
          '-=0.55'
        )
        .fromTo(
          introRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.65 },
          '-=0.45'
        )
        .fromTo(
          ctaRef.current?.children ? Array.from(ctaRef.current.children) : [],
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.12 },
          '-=0.4'
        )
        .fromTo(
          scrollIndicatorRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.6 },
          '-=0.2'
        );

      gsap.to(frameRef.current, {
        y: -7,
        duration: 4.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.3,
      });

      gsap.to(scrollIndicatorRef.current, {
        y: 6,
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.5,
      });

      gsap.to(bgRef.current, {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.7,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleResumeClick = (e) => {
    if (!PROFILE.resumeUrl) {
      e.preventDefault();
      setResumeNotice(true);
      window.setTimeout(() => setResumeNotice(false), 4500);
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#0B1C30] pt-24 pb-16 md:pt-28 md:pb-20"
    >
      {/* Original Frozen cinematic winter landscape background */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat will-change-transform"
        style={{ backgroundImage: "url('/images/winter-hero.jpg')" }}
        aria-hidden="true"
      />

      {/* Original atmospheric winter-blue overlay fading smoothly into snowy white below */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B1C30]/72 via-[#0B1C30]/46 to-[#0B1C30]/82"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(169,217,242,0.18),transparent_58%)]"
      />

      {/* Gentle falling snow & rotating corner snowflakes */}
      <SnowAtmosphere intensity="hero" />

      {/* Subtle side crystal silhouettes */}
      <div
        ref={leftCrystalRef}
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute left-4 xl:left-10 top-1/2 -translate-y-1/2 text-[#A9D9F2]/40"
      >
        <IceCrystalIcon className="w-24 h-24 xl:w-32 xl:h-32" />
      </div>
      <div
        ref={rightCrystalRef}
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute right-4 xl:right-10 top-1/2 -translate-y-1/2 text-[#DDF3FF]/35"
      >
        <IceCrystalIcon className="w-20 h-20 xl:w-28 xl:h-28" />
      </div>

      {/* Main foreground content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Original uploaded profile photo in circular icy-blue frosted frame */}
          <div className="lg:col-span-5 flex justify-center">
            <div ref={frameRef} className="relative group will-change-transform">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-full border border-[#A9D9F2]/30 bg-gradient-to-br from-[#DDF3FF]/12 via-transparent to-[#75BDE5]/14 shadow-[0_0_40px_rgba(117,189,229,0.24)] breathing-ice-glow"
              />

              <div className="crystal-sheen relative rounded-full p-2.5 sm:p-3 border border-[#A9D9F2]/45 bg-[#173B5B]/45 backdrop-blur-xl shadow-[0_24px_64px_rgba(4,12,24,0.52)]">
                <div className="overflow-hidden rounded-full border-2 border-[#DDF3FF]/50 bg-[#0B1C30]/60 w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80">
                  <ProfilePhoto className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
              </div>

              <div
                aria-hidden="true"
                className="absolute bottom-2 left-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#DDF3FF]/50 bg-[#0B1C30]/80 text-[#A9D9F2] backdrop-blur-md shadow-[0_8px_24px_rgba(4,12,24,0.5)]"
              >
                <SnowflakeIcon className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Name, both titles, intro & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div
              ref={eyebrowRef}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#A9D9F2]/35 bg-[#173B5B]/45 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.26em] text-[#DDF3FF] backdrop-blur-md"
            >
              <SnowflakeIcon className="w-3.5 h-3.5 text-[#75BDE5]" />
              <span>{PROFILE.heroEyebrow}</span>
            </div>

            <h1
              ref={nameRef}
              className="mt-5 font-display text-3xl sm:text-4xl md:text-5xl xl:text-[3.4rem] font-semibold tracking-[0.06em] leading-[1.15] text-[#F8FCFF] drop-shadow-[0_4px_24px_rgba(4,12,24,0.65)]"
            >
              {PROFILE.fullName.toUpperCase()}
            </h1>

            <div
              ref={titlesRef}
              className="mt-4 flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-2.5"
            >
              {PROFILE.titles.map((title) => (
                <span
                  key={title}
                  className="inline-flex items-center gap-2 rounded-full border border-[#A9D9F2]/30 bg-[#173B5B]/42 px-4 py-1.5 text-sm sm:text-[15px] font-medium text-[#DDF3FF] backdrop-blur-sm"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#75BDE5]" />
                  <span>{title}</span>
                </span>
              ))}
            </div>

            <p
              ref={introRef}
              className="mt-4 mx-auto lg:mx-0 max-w-xl font-editorial italic text-xl sm:text-2xl text-[#DCE6EF]/92 leading-relaxed"
            >
              &ldquo;{PROFILE.heroIntro}&rdquo;
            </p>

            <div
              ref={ctaRef}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              <a
                href="#about"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#DDF3FF] px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#0B1C30] shadow-[0_12px_32px_rgba(117,189,229,0.32)] transition duration-300 hover:bg-[#F8FCFF] hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(221,243,255,0.38)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F8FCFF]"
              >
                <span>Explore My Portfolio</span>
                <ChevronDownIcon className="w-4 h-4" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                download="chaitra_resume.pdf"
                onClick={handleResumeClick}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-[#A9D9F2]/45 bg-[#173B5B]/45 px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#F8FCFF] backdrop-blur-md shadow-[0_8px_28px_rgba(4,12,24,0.35),inset_0_1px_0_rgba(248,252,255,0.22)] transition duration-300 hover:border-[#DDF3FF]/80 hover:bg-[#173B5B]/70 hover:-translate-y-0.5 hover:shadow-[0_12px_34px_rgba(117,189,229,0.26)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A9D9F2]"
              >
                <DownloadIcon className="w-4 h-4 text-[#A9D9F2]" />
                <span>Download Resume</span>
                <SnowflakeIcon className="w-3.5 h-3.5 text-[#DDF3FF]/80 transition-transform duration-500 group-hover:rotate-90" />
              </a>
            </div>

            {resumeNotice && (
              <p
                role="status"
                className="mt-4 inline-block rounded-xl border border-[#A9D9F2]/30 bg-[#0B1C30]/80 px-4 py-2 text-xs text-[#DDF3FF] backdrop-blur-md"
              >
                Resume PDF is not attached yet. Add <code className="text-[#F8FCFF]">public/resume.pdf</code> to enable instant download.
              </p>
            )}
          </div>
        </div>
      </div>

      <a
        ref={scrollIndicatorRef}
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 inline-flex flex-col items-center gap-1.5 text-[#DDF3FF]/78 hover:text-[#F8FCFF] transition-colors"
      >
        <span className="text-[10px] uppercase tracking-[0.28em]">Scroll</span>
        <ChevronDownIcon className="w-4 h-4" />
      </a>
    </section>
  );
}
