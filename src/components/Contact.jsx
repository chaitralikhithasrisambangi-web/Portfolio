import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolio';
import { gsap, prefersReducedMotion } from '../utils/gsapSetup';
import { ArrowUpRightIcon, GitHubIcon, LinkedInIcon, MailIcon, SnowflakeIcon } from './Icons';
import SnowAtmosphere from './SnowAtmosphere';

const CONTACT_RECIPIENT_EMAIL = 'chaitralikhithasambangi@gmail.com';
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim() || '';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const panelRef = useRef(null);

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState(null);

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
        panelRef.current,
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.8 },
        '-=0.45'
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formStatus) setFormStatus(null);
  };

  const validateForm = () => {
    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name) {
      return 'Please enter your name.';
    }
    if (!email || !EMAIL_PATTERN.test(email)) {
      return 'Please enter a valid email address.';
    }
    if (message.length < 5) {
      return 'Please enter a message (at least 5 characters).';
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationError = validateForm();
    if (validationError) {
      setFormStatus({ type: 'error', text: validationError });
      return;
    }

    if (!WEB3FORMS_ACCESS_KEY) {
      setFormStatus({
        type: 'error',
        text: `Contact form setup is missing VITE_WEB3FORMS_ACCESS_KEY in your .env file. Create a free access key for ${CONTACT_RECIPIENT_EMAIL} at web3forms.com, add it to .env, and restart the dev server.`,
      });
      return;
    }

    setIsSubmitting(true);
    setFormStatus(null);

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
          subject: `Portfolio Message from ${formData.name.trim()}`,
          from_name: 'Winter Portfolio Contact Form',
          replyto: formData.email.trim(),
        }),
      });

      let result = null;
      try {
        result = await response.json();
      } catch {
        result = null;
      }

      if (response.ok && result?.success === true) {
        setFormStatus({
          type: 'success',
          text: 'Thank you! Your message has been sent successfully. I will get back to you soon.',
        });
        setFormData({ name: '', email: '', message: '' });
      } else {
        setFormStatus({
          type: 'error',
          text:
            result?.message ||
            `Failed to deliver your message (HTTP ${response.status}). Please email me directly at ${CONTACT_RECIPIENT_EMAIL}.`,
        });
      }
    } catch (err) {
      setFormStatus({
        type: 'error',
        text: `Unable to reach the email service (${err?.message || 'network error'}). Please email me directly at ${CONTACT_RECIPIENT_EMAIL}.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0B1C30] pt-24 pb-12 sm:pt-28 lg:pt-32"
    >
      {/* Snowy mountain twilight backdrop matching Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/winter-contact.jpg')" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B1C30] via-[#0B1C30]/62 to-[#0B1C30]/92"
      />

      <SnowAtmosphere intensity="contact" />

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.26em] text-[#A9D9F2]">
            <SnowflakeIcon className="w-3.5 h-3.5" />
            <span>A Winter Ending</span>
            <SnowflakeIcon className="w-3.5 h-3.5" />
          </div>
          <h2
            ref={headingRef}
            className="mt-3 font-display text-2xl sm:text-4xl font-semibold tracking-[0.08em] text-[#F8FCFF]"
          >
            LET&apos;S CONNECT
          </h2>
          <p className="mt-4 mx-auto max-w-xl text-sm sm:text-base text-[#DCE6EF]/90 leading-relaxed">
            Have an idea, opportunity or project in mind? Let&apos;s connect and create something meaningful.
          </p>
        </div>

        <div
          ref={panelRef}
          className="ice-glass-strong rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10"
        >
          {/* Left: Direct links */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <h3 className="font-display text-lg font-semibold tracking-[0.06em] text-[#F8FCFF]">
                FIND ME ONLINE
              </h3>
              <p className="text-sm text-[#DCE6EF]/85 leading-relaxed">
                Open to internships, collaborative web projects, and software engineering opportunities.
              </p>

              <div className="pt-2 space-y-3">
                <a
                  href={PROFILE.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-[#A9D9F2]/28 bg-[#0B1C30]/55 px-4 py-3.5 text-sm text-[#F8FCFF] transition hover:border-[#DDF3FF]/65 hover:bg-[#173B5B]/55"
                >
                  <span className="inline-flex items-center gap-3">
                    <LinkedInIcon className="w-5 h-5 text-[#75BDE5]" />
                    <span>LinkedIn</span>
                  </span>
                  <ArrowUpRightIcon className="w-4 h-4 text-[#A9D9F2] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={PROFILE.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-[#A9D9F2]/28 bg-[#0B1C30]/55 px-4 py-3.5 text-sm text-[#F8FCFF] transition hover:border-[#DDF3FF]/65 hover:bg-[#173B5B]/55"
                >
                  <span className="inline-flex items-center gap-3">
                    <GitHubIcon className="w-5 h-5 text-[#75BDE5]" />
                    <span>GitHub</span>
                  </span>
                  <ArrowUpRightIcon className="w-4 h-4 text-[#A9D9F2] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={`mailto:${PROFILE.social.email}`}
                  className="group flex items-center justify-between rounded-2xl border border-[#A9D9F2]/28 bg-[#0B1C30]/55 px-4 py-3.5 text-sm text-[#F8FCFF] transition hover:border-[#DDF3FF]/65 hover:bg-[#173B5B]/55"
                >
                  <span className="inline-flex items-center gap-3 min-w-0">
                    <MailIcon className="w-5 h-5 text-[#75BDE5] shrink-0" />
                    <span className="truncate">{PROFILE.social.email}</span>
                  </span>
                  <ArrowUpRightIcon className="w-4 h-4 text-[#A9D9F2] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Contact form */}
          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-4" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium uppercase tracking-[0.14em] text-[#A9D9F2] mb-2"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  disabled={isSubmitting}
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-[#A9D9F2]/30 bg-[#0B1C30]/60 px-4 py-3 text-sm text-[#F8FCFF] placeholder-[#DCE6EF]/45 outline-none transition focus:border-[#DDF3FF]/75 focus:ring-2 focus:ring-[#75BDE5]/30 disabled:opacity-60"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium uppercase tracking-[0.14em] text-[#A9D9F2] mb-2"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  disabled={isSubmitting}
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#A9D9F2]/30 bg-[#0B1C30]/60 px-4 py-3 text-sm text-[#F8FCFF] placeholder-[#DCE6EF]/45 outline-none transition focus:border-[#DDF3FF]/75 focus:ring-2 focus:ring-[#75BDE5]/30 disabled:opacity-60"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium uppercase tracking-[0.14em] text-[#A9D9F2] mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                disabled={isSubmitting}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your idea, opportunity, or project..."
                className="w-full resize-none rounded-xl border border-[#A9D9F2]/30 bg-[#0B1C30]/60 px-4 py-3 text-sm text-[#F8FCFF] placeholder-[#DCE6EF]/45 outline-none transition focus:border-[#DDF3FF]/75 focus:ring-2 focus:ring-[#75BDE5]/30 disabled:opacity-60"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#DDF3FF] px-7 py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#0B1C30] shadow-[0_12px_32px_rgba(117,189,229,0.28)] transition duration-300 hover:bg-[#F8FCFF] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F8FCFF] cursor-pointer disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
            >
              <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
              <SnowflakeIcon
                className={`w-4 h-4 ${isSubmitting ? 'animate-spin' : ''}`}
              />
            </button>

            {formStatus && (
              <p
                role="status"
                aria-live="polite"
                className={`rounded-xl border px-4 py-3 text-xs leading-relaxed ${
                  formStatus.type === 'success'
                    ? 'border-emerald-300/45 bg-emerald-950/35 text-emerald-100'
                    : 'border-amber-200/35 bg-amber-950/35 text-amber-100'
                }`}
              >
                {formStatus.text}
              </p>
            )}
          </form>
        </div>

        {/* Matching dark Frozen winter footer */}
        <footer className="mt-16 pt-8 border-t border-[#A9D9F2]/18 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm tracking-[0.06em] text-[#DCE6EF]/82">
            <span>Designed &amp; Built by {PROFILE.fullName}</span>
            <SnowflakeIcon className="w-4 h-4 text-[#A9D9F2]" />
          </p>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium uppercase tracking-[0.14em] text-[#A9D9F2]/90"
          >
            <a href="#home" className="hover:text-[#F8FCFF] transition-colors">
              Home
            </a>
            <a
              href={PROFILE.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F8FCFF] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F8FCFF] transition-colors"
            >
              GitHub
            </a>
            <a
              href={`mailto:${PROFILE.social.email}`}
              className="hover:text-[#F8FCFF] transition-colors"
            >
              Email
            </a>
          </nav>
        </footer>
      </div>
    </section>
  );
}
