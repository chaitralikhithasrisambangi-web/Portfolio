import { useEffect, useMemo, useRef } from 'react';
import { gsap, isCompactViewport, prefersReducedMotion } from '../utils/gsapSetup';
import { SnowflakeIcon } from './Icons';

function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export default function SnowAtmosphere({ intensity = 'hero', className = '' }) {
  const containerRef = useRef(null);

  const particles = useMemo(() => {
    const rand = seededRandom(intensity === 'hero' ? 42 : 109);
    const baseCount = intensity === 'hero' ? 28 : 16;
    return Array.from({ length: baseCount }, (_, idx) => ({
      id: idx,
      left: `${(rand() * 100).toFixed(2)}%`,
      size: +(3 + rand() * 4.2).toFixed(1),
      opacity: +(0.45 + rand() * 0.45).toFixed(2),
      delay: +(rand() * 5).toFixed(2),
      duration: +(7.5 + rand() * 8.5).toFixed(2),
      drift: Math.round((rand() - 0.5) * 44),
      mobileVisible: idx < Math.ceil(baseCount * 0.45),
    }));
  }, [intensity]);

  const cornerFlakes = useMemo(
    () =>
      intensity === 'hero'
        ? [
            { id: 'tl', className: 'top-24 left-4 md:left-10 w-10 h-10 md:w-14 md:h-14 opacity-45', dur: 22 },
            { id: 'tr', className: 'top-28 right-6 md:right-14 w-12 h-12 md:w-16 md:h-16 opacity-38', dur: 26 },
            { id: 'bl', className: 'bottom-20 left-8 md:left-16 w-8 h-8 md:w-12 md:h-12 opacity-40 hidden sm:block', dur: 24 },
            { id: 'br', className: 'bottom-24 right-8 md:right-16 w-9 h-9 md:w-11 md:h-11 opacity-38 hidden sm:block', dur: 20 },
          ]
        : [
            { id: 'ct', className: 'top-12 right-8 w-10 h-10 opacity-38 hidden sm:block', dur: 24 },
            { id: 'cb', className: 'bottom-16 left-8 w-12 h-12 opacity-35 hidden sm:block', dur: 28 },
          ],
    [intensity]
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;

    const compact = isCompactViewport();
    const ctx = gsap.context(() => {
      const snowEls = el.querySelectorAll('.snow-dot');
      snowEls.forEach((dot) => {
        const dur = Number(dot.dataset.duration || 10);
        const delay = Number(dot.dataset.delay || 0);
        const drift = Number(dot.dataset.drift || 12);

        if (compact && dot.dataset.mobile !== 'true') return;

        gsap.set(dot, { y: '-8vh', x: 0 });
        gsap.to(dot, {
          y: '112vh',
          x: drift,
          duration: dur,
          delay,
          repeat: -1,
          ease: 'none',
        });
      });

      const flakes = el.querySelectorAll('.ambient-flake');
      flakes.forEach((flake, i) => {
        gsap.to(flake, {
          rotation: i % 2 === 0 ? 360 : -360,
          y: i % 2 === 0 ? -10 : 10,
          duration: Number(flake.dataset.dur || 24),
          repeat: -1,
          ease: 'none',
          transformOrigin: '50% 50%',
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      {particles.map((p) => (
        <span
          key={p.id}
          data-duration={p.duration}
          data-delay={p.delay}
          data-drift={p.drift}
          data-mobile={p.mobileVisible ? 'true' : 'false'}
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
          }}
          className={`snow-dot absolute top-0 rounded-full bg-[#F8FCFF] shadow-[0_0_8px_rgba(221,243,255,0.8)] ${
            p.mobileVisible ? 'block' : 'hidden md:block'
          }`}
        />
      ))}

      {cornerFlakes.map((f) => (
        <div
          key={f.id}
          data-dur={f.dur}
          className={`ambient-flake absolute text-[#DDF3FF] ${f.className}`}
        >
          <SnowflakeIcon className="w-full h-full" strokeWidth={1.15} />
        </div>
      ))}
    </div>
  );
}
