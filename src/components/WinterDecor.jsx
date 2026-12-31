import { useEffect, useMemo, useRef } from 'react';
import { gsap, isCompactViewport, prefersReducedMotion } from '../utils/gsapSetup';
import { IceCrystalIcon, SnowflakeIcon } from './Icons';

function seededRand(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function FrozenStarSvg({ className = 'w-6 h-6' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 1v22M1 12h22" opacity="0.8" />
      <path d="M4.2 4.2 19.8 19.8M19.8 4.2 4.2 19.8" opacity="0.55" />
      <path d="M12 6.5 14 10l3.5 2L14 14l-2 3.5L10 14l-3.5-2L10 10z" fill="currentColor" fillOpacity="0.16" />
    </svg>
  );
}

function CornerFrostSvg({ className = 'w-28 h-28' }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 4 L52 4 M4 4 L4 52" opacity="0.55" />
      <path d="M4 4 L38 38" opacity="0.4" />
      <path d="M22 4 L28 16 M4 22 L16 28" opacity="0.4" />
      <path d="M26 26 L42 20 M26 26 L20 42" opacity="0.35" />
      <circle cx="54" cy="4" r="2" fill="currentColor" fillOpacity="0.35" />
      <circle cx="4" cy="54" r="2" fill="currentColor" fillOpacity="0.35" />
      <circle cx="40" cy="40" r="1.8" fill="currentColor" fillOpacity="0.3" />
    </svg>
  );
}

export function SnowMountainSilhouette({ className = '' }) {
  return (
    <svg
      viewBox="0 0 1440 220"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M0 165 L140 92 L285 148 L430 68 L585 138 L760 54 L940 132 L1110 74 L1280 142 L1440 88 L1440 220 L0 220 Z"
        fill="#173B5B"
        fillOpacity="0.28"
      />
      <path
        d="M0 185 L180 122 L360 168 L560 98 L740 162 L960 106 L1160 164 L1330 118 L1440 156 L1440 220 L0 220 Z"
        fill="#112D48"
        fillOpacity="0.48"
      />
      <path
        d="M0 202 L240 154 L490 190 L760 138 L1040 186 L1280 152 L1440 182 L1440 220 L0 220 Z"
        fill="#0B1C30"
        fillOpacity="0.72"
      />
    </svg>
  );
}

export default function WinterDecor() {
  const layerRef = useRef(null);

  const snowParticles = useMemo(() => {
    const rand = seededRand(77);
    return Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: `${(rand() * 100).toFixed(2)}%`,
      topStart: `${(rand() * 100).toFixed(2)}%`,
      size: +(2.5 + rand() * 4.5).toFixed(1),
      opacity: +(0.35 + rand() * 0.45).toFixed(2),
      duration: +(11 + rand() * 10).toFixed(2),
      delay: +(rand() * 5).toFixed(2),
      drift: Math.round((rand() - 0.5) * 48),
      mobile: i < 12,
    }));
  }, []);

  const floatingSymbols = useMemo(
    () => [
      { id: 'f1', type: 'flake', className: 'top-[3%] left-[4%] w-12 h-12 md:w-16 md:h-16 opacity-35', dur: 30 },
      { id: 'f2', type: 'star', className: 'top-[6%] right-[6%] w-8 h-8 md:w-10 md:h-10 opacity-40', dur: 24 },
      { id: 'f3', type: 'crystal', className: 'top-[14%] right-[3%] w-10 h-10 md:w-14 md:h-14 opacity-30 hidden sm:block', dur: 28 },
      { id: 'f4', type: 'flake', className: 'top-[22%] left-[2%] w-10 h-10 md:w-12 md:h-12 opacity-30 hidden sm:block', dur: 34 },
      { id: 'f5', type: 'star', className: 'top-[32%] right-[5%] w-9 h-9 md:w-11 md:h-11 opacity-38', dur: 26 },
      { id: 'f6', type: 'flake', className: 'top-[42%] left-[5%] w-14 h-14 md:w-20 md:h-20 opacity-24 hidden md:block', dur: 38 },
      { id: 'f7', type: 'crystal', className: 'top-[52%] right-[4%] w-11 h-11 md:w-14 md:h-14 opacity-28 hidden sm:block', dur: 32 },
      { id: 'f8', type: 'star', className: 'top-[62%] left-[3%] w-8 h-8 md:w-10 md:h-10 opacity-35', dur: 22 },
      { id: 'f9', type: 'flake', className: 'top-[72%] right-[6%] w-12 h-12 md:w-16 md:h-16 opacity-30 hidden sm:block', dur: 36 },
      { id: 'f10', type: 'crystal', className: 'top-[82%] left-[5%] w-10 h-10 md:w-12 md:h-12 opacity-28 hidden md:block', dur: 30 },
      { id: 'f11', type: 'star', className: 'top-[89%] right-[4%] w-8 h-8 md:w-10 md:h-10 opacity-35', dur: 25 },
    ],
    []
  );

  useEffect(() => {
    const el = layerRef.current;
    if (!el || prefersReducedMotion()) return;

    const compact = isCompactViewport();
    const ctx = gsap.context(() => {
      // Gentle falling snow particles
      el.querySelectorAll('.wd-snow').forEach((dot) => {
        if (compact && dot.dataset.mobile !== 'true') return;
        const dur = Number(dot.dataset.dur || 14);
        const delay = Number(dot.dataset.delay || 0);
        const drift = Number(dot.dataset.drift || 16);

        gsap.fromTo(
          dot,
          { y: -40, x: 0 },
          {
            y: '+=680',
            x: drift,
            duration: dur,
            delay,
            repeat: -1,
            ease: 'none',
          }
        );
      });

      // Slow floating & rotating snowflakes / ice crystals / frozen stars
      el.querySelectorAll('.wd-symbol').forEach((sym, i) => {
        const dur = Number(sym.dataset.dur || 28);
        gsap.to(sym, {
          rotation: i % 2 === 0 ? 360 : -360,
          duration: dur,
          repeat: -1,
          ease: 'none',
          transformOrigin: '50% 50%',
        });
        gsap.to(sym, {
          y: i % 2 === 0 ? -12 : 12,
          duration: 5.5 + (i % 3) * 1.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
    }, layerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* Subtle winter-blue ambient light pools matching Hero */}
      <div className="absolute top-[8%] left-[12%] h-80 w-80 rounded-full bg-[#75BDE5]/12 blur-[120px]" />
      <div className="absolute top-[28%] right-[10%] h-96 w-96 rounded-full bg-[#A9D9F2]/10 blur-[130px]" />
      <div className="absolute top-[52%] left-[8%] h-80 w-80 rounded-full bg-[#75BDE5]/12 blur-[125px]" />
      <div className="absolute top-[74%] right-[14%] h-96 w-96 rounded-full bg-[#173B5B]/45 blur-[135px]" />

      {/* Delicate frost corner patterns */}
      <CornerFrostSvg className="absolute top-0 left-0 w-24 h-24 sm:w-32 sm:h-32 text-[#A9D9F2]/35" />
      <CornerFrostSvg className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 text-[#A9D9F2]/35 -scale-x-100" />
      <CornerFrostSvg className="hidden md:block absolute top-[38%] left-0 w-28 h-28 text-[#A9D9F2]/24" />
      <CornerFrostSvg className="hidden md:block absolute top-[58%] right-0 w-28 h-28 text-[#A9D9F2]/24 -scale-x-100" />

      {/* Falling snow particles */}
      {snowParticles.map((p) => (
        <span
          key={p.id}
          data-dur={p.duration}
          data-delay={p.delay}
          data-drift={p.drift}
          data-mobile={p.mobile ? 'true' : 'false'}
          style={{
            left: p.left,
            top: p.topStart,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
          }}
          className={`wd-snow absolute rounded-full bg-[#F8FCFF] shadow-[0_0_8px_rgba(221,243,255,0.75)] ${
            p.mobile ? 'block' : 'hidden md:block'
          }`}
        />
      ))}

      {/* Multi-depth snowflakes, ice crystals, and frozen stars */}
      {floatingSymbols.map((sym) => (
        <div
          key={sym.id}
          data-dur={sym.dur}
          className={`wd-symbol absolute text-[#A9D9F2] ${sym.className}`}
        >
          {sym.type === 'flake' && <SnowflakeIcon className="w-full h-full" strokeWidth={1.1} />}
          {sym.type === 'crystal' && <IceCrystalIcon className="w-full h-full" />}
          {sym.type === 'star' && <FrozenStarSvg className="w-full h-full" />}
        </div>
      ))}

      {/* Soft snow-covered mountain silhouettes layered across the lower landscape */}
      <SnowMountainSilhouette className="absolute top-[19%] inset-x-0 w-full h-36 sm:h-48 opacity-65" />
      <SnowMountainSilhouette className="absolute top-[48%] inset-x-0 w-full h-40 sm:h-52 opacity-55 -scale-x-100" />
      <SnowMountainSilhouette className="absolute top-[78%] inset-x-0 w-full h-40 sm:h-52 opacity-60" />
    </div>
  );
}
