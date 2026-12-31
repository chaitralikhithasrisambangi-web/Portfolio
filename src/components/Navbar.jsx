import { useEffect, useState } from 'react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';
import { CloseIcon, MenuIcon, SnowflakeIcon } from './Icons';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleNavClick = (id) => {
    setMenuOpen(false);
    setActiveId(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0B1C30]/78 backdrop-blur-xl border-b border-[#A9D9F2]/22 shadow-[0_10px_36px_rgba(4,12,24,0.48)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10"
      >
        <a
          href="#home"
          onClick={() => handleNavClick('home')}
          className="group inline-flex items-center gap-2 font-display text-lg font-semibold tracking-[0.22em] text-[#F8FCFF] transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A9D9F2] rounded-md px-1 py-1"
        >
          <span>{PROFILE.brandMark}</span>
          <SnowflakeIcon className="w-4 h-4 text-[#A9D9F2] transition-transform duration-700 group-hover:rotate-90" />
        </a>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-1 xl:gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-3 py-2 text-xs font-semibold uppercase tracking-[0.15em] transition-colors duration-300 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A9D9F2] ${
                    isActive
                      ? 'text-[#F8FCFF]'
                      : 'text-[#DCE6EF]/80 hover:text-[#F8FCFF]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-3 right-3 bottom-0.5 h-[2px] rounded-full bg-[#A9D9F2] transition-all duration-300 ${
                      isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex lg:hidden items-center justify-center rounded-full border border-[#A9D9F2]/35 bg-[#173B5B]/45 p-2.5 text-[#F8FCFF] backdrop-blur-md transition hover:border-[#DDF3FF]/70 hover:bg-[#173B5B]/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A9D9F2]"
        >
          {menuOpen ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        id="mobile-nav-drawer"
        className={`lg:hidden fixed inset-x-0 top-18 z-40 transition-all duration-300 ${
          menuOpen
            ? 'opacity-100 pointer-events-auto translate-y-0'
            : 'opacity-0 pointer-events-none -translate-y-3'
        }`}
      >
        <div className="mx-4 mt-2 rounded-2xl ice-glass-strong p-4 shadow-[0_24px_60px_rgba(4,12,24,0.65)]">
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium tracking-[0.14em] uppercase transition ${
                      isActive
                        ? 'bg-[#DDF3FF]/15 text-[#F8FCFF] border border-[#A9D9F2]/35'
                        : 'text-[#DCE6EF]/85 hover:bg-[#DDF3FF]/10 hover:text-[#F8FCFF] border border-transparent'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <SnowflakeIcon className="w-3.5 h-3.5 text-[#A9D9F2]" />}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </header>
  );
}
