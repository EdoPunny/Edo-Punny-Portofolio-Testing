import { FormEvent, useEffect, useState } from 'react';
import { ViewScreen } from './DecorativeBlobs';

interface FooterProps {
  activeScreen: ViewScreen;
  prefilledSubject?: string;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateExplore: () => void;
  onScrollToTop: () => void;
}

export function Footer({
  activeScreen,
  prefilledSubject = '',
  onNavigateHome,
  onNavigateExplore,
  onScrollToTop,
}: FooterProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(prefilledSubject);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledSubject) {
      setSubject(prefilledSubject);
      setSubmitted(false);
    }
  }, [prefilledSubject]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setFullName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <footer
      id="contact"
      className="relative z-10 border-t border-dark-outline-variant bg-dark-surface-container-lowest"
    >
      <div className="w-full max-w-6xl mx-auto px-gutter-lg md:px-page-margin py-gutter-xl flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left: Contact Details & Social Links */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div>
              <p className="font-headline text-display-md-mobile md:text-display-md text-dark-on-surface uppercase leading-tight">
                LET&apos;S BUILD
                <br />
                YOUR{' '}
                <span className="text-accent-lime underline decoration-accent-purple decoration-wavy underline-offset-4">
                  GAME!
                </span>
              </p>
              <p className="font-body text-body-md text-dark-on-surface-variant mt-gutter-sm text-pretty max-w-prose">
                Need custom 3D models, modify-able game assets, or bundle licensing for your indie studio? Send a message anytime.
              </p>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <a
                href="mailto:edo.wiradana@modelite.ga"
                className="inline-flex items-center gap-gutter-md font-body text-body-md text-dark-on-surface hover:text-accent-lime transition-colors duration-state-change"
              >
                <span
                  className="material-symbols-outlined text-title-lg text-accent-lime"
                  aria-hidden="true"
                >
                  mail
                </span>
                <span>edo.wiradana@modelite.ga</span>
              </a>
              <div className="inline-flex items-center gap-gutter-md font-body text-body-md text-dark-on-surface-variant">
                <span
                  className="material-symbols-outlined text-title-lg text-accent-sky"
                  aria-hidden="true"
                >
                  badge
                </span>
                <span>I Komang Edo Wiradana · NIM 131620260005</span>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-dark-on-surface-variant uppercase tracking-wider">
                Social Links
              </span>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={onNavigateExplore}
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-dark-surface-container border border-dark-outline-variant font-label text-label-sm text-dark-on-surface hover:border-accent-lime hover:text-accent-lime transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    view_in_ar
                  </span>
                  <span>ArtStation</span>
                </button>
                <button
                  type="button"
                  onClick={onNavigateExplore}
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-dark-surface-container border border-dark-outline-variant font-label text-label-sm text-dark-on-surface hover:border-accent-lime hover:text-accent-lime transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    stadia_controller
                  </span>
                  <span>Itch.io</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateHome('showreel')}
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-dark-surface-container border border-dark-outline-variant font-label text-label-sm text-dark-on-surface hover:border-accent-lime hover:text-accent-lime transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    smart_display
                  </span>
                  <span>YouTube</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateHome('about')}
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-dark-surface-container border border-dark-outline-variant font-label text-label-sm text-dark-on-surface hover:border-accent-lime hover:text-accent-lime transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    work
                  </span>
                  <span>LinkedIn</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right: Interactive Contact Form */}
          <div className="lg:col-span-7 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant p-gutter-lg">
            <form id="contact-form" onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-dark-on-surface">Full Name</span>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="rounded-md bg-dark-surface-container border border-dark-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-dark-on-surface placeholder:text-dark-outline focus:border-accent-lime focus:ring-1 focus:ring-accent-lime focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-dark-on-surface">Email</span>
                  <input
                    type="email"
                    name="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@indiedev.io"
                    className="rounded-md bg-dark-surface-container border border-dark-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-dark-on-surface placeholder:text-dark-outline focus:border-accent-lime focus:ring-1 focus:ring-accent-lime focus:outline-none"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-dark-on-surface">Subject</span>
                <input
                  type="text"
                  name="subject"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Custom 3D Asset Bundle Inquiry"
                  className="rounded-md bg-dark-surface-container border border-dark-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-dark-on-surface placeholder:text-dark-outline focus:border-accent-lime focus:ring-1 focus:ring-accent-lime focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-dark-on-surface">Message</span>
                <textarea
                  name="message"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your game or asset needs..."
                  className="rounded-md bg-dark-surface-container border border-dark-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-dark-on-surface placeholder:text-dark-outline focus:border-accent-lime focus:ring-1 focus:ring-accent-lime focus:outline-none"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
                <button
                  type="submit"
                  data-component-id="button-primary"
                  data-component-type="button"
                  data-component-variant="primary"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-accent-lime text-on-accent-lime font-label text-label-lg transition-transform duration-state-change ease-state-change hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-lime whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    send
                  </span>
                  <span>Send Message</span>
                </button>

                {submitted && (
                  <span
                    id="contact-success"
                    role="status"
                    className="inline-flex items-center gap-gutter-xs font-label text-label-md text-accent-lime"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      check_circle
                    </span>
                    Message sent to Edo!
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Copyright, Quick Links & Back to Top */}
        <div className="pt-gutter-lg border-t border-dark-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
          <span className="font-body text-body-sm text-dark-on-surface-variant">
            © 2026 I Komang Edo Wiradana — Modelite.ga. All rights reserved.
          </span>

          <div className="flex flex-wrap items-center gap-gutter-lg">
            <button
              type="button"
              onClick={() => onNavigateHome('top')}
              className="font-label text-label-sm text-dark-on-surface-variant hover:text-accent-lime transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={
                activeScreen === 'explore' ? onScrollToTop : onNavigateExplore
              }
              className="font-label text-label-sm text-dark-on-surface-variant hover:text-accent-lime transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              Assets
            </button>
            <button
              type="button"
              onClick={() => onNavigateHome('skills')}
              className="font-label text-label-sm text-dark-on-surface-variant hover:text-accent-lime transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              Skills
            </button>
            <button
              type="button"
              onClick={() => onNavigateHome('about')}
              className="font-label text-label-sm text-dark-on-surface-variant hover:text-accent-lime transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              About
            </button>
          </div>

          <button
            type="button"
            onClick={onScrollToTop}
            className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-accent-lime hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Back to Top</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_upward
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
