import { useState } from 'react';
import { ViewScreen } from './DecorativeBlobs';

interface HeaderProps {
  activeScreen: ViewScreen;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateExplore: () => void;
  onNavigateCaseStudy: (assetId: string) => void;
  onScrollToSection: (sectionId: string) => void;
}

export function Header({
  activeScreen,
  onNavigateHome,
  onNavigateExplore,
  onNavigateCaseStudy,
  onScrollToSection,
}: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleLinkClick = (action: () => void) => {
    setDrawerOpen(false);
    action();
  };

  return (
    <>
      <header className="relative z-10 w-full max-w-6xl mx-auto px-gutter-lg md:px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-md">
        <button
          type="button"
          onClick={() => handleLinkClick(() => onNavigateHome('top'))}
          className="font-headline text-title-lg text-on-accent-purple tracking-wide hover:opacity-90 transition-opacity duration-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-lime rounded-sm"
        >
          MODELITE.GA
        </button>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-xl">
          <button
            type="button"
            onClick={() => onNavigateHome('top')}
            className={`font-label text-label-lg pb-gutter-xs transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-lime rounded-sm ${
              activeScreen === 'home'
                ? 'text-accent-lime border-b-2 border-accent-lime'
                : 'text-dark-on-surface-variant hover:text-dark-on-surface'
            }`}
          >
            Home
          </button>

          <button
            type="button"
            onClick={onNavigateExplore}
            className={`font-label text-label-lg pb-gutter-xs transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-lime rounded-sm ${
              activeScreen === 'explore' || activeScreen === 'case-study'
                ? 'text-accent-lime border-b-2 border-accent-lime'
                : 'text-dark-on-surface-variant hover:text-dark-on-surface'
            }`}
          >
            Assets
          </button>

          <button
            type="button"
            onClick={() => onNavigateHome('about')}
            className="font-label text-label-lg text-dark-on-surface-variant hover:text-dark-on-surface transition-colors duration-state-change pb-gutter-xs whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-lime rounded-sm"
          >
            About
          </button>

          <button
            type="button"
            onClick={() => onNavigateHome('skills')}
            className="font-label text-label-lg text-dark-on-surface-variant hover:text-dark-on-surface transition-colors duration-state-change pb-gutter-xs whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-lime rounded-sm"
          >
            Skills
          </button>

          <button
            type="button"
            onClick={() => onScrollToSection('contact')}
            className="font-label text-label-lg text-dark-on-surface-variant hover:text-dark-on-surface transition-colors duration-state-change pb-gutter-xs whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-lime rounded-sm"
          >
            Contact
          </button>
        </nav>

        <button
          data-component-id="button-icon"
          data-component-type="button"
          data-component-variant="icon"
          type="button"
          aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={drawerOpen}
          onClick={() => setDrawerOpen((prev) => !prev)}
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-accent-purple text-on-accent-purple transition-transform duration-state-change ease-state-change hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-lime shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            {drawerOpen ? 'close' : 'menu'}
          </span>
        </button>
      </header>

      {drawerOpen && (
        <div
          id="mobile-nav"
          className="relative z-20 w-full max-w-6xl mx-auto px-gutter-lg md:px-page-margin pb-gutter-md"
        >
          <div className="rounded-md bg-dark-surface-container border border-dark-outline-variant p-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-lg">
              {activeScreen === 'home' ? (
                <>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(() => onScrollToSection('showreel'))}
                    className="font-label text-label-md text-dark-on-surface hover:text-accent-lime transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Asset Showcase
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(onNavigateExplore)}
                    className="font-label text-label-md text-dark-on-surface hover:text-accent-lime transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    3D &amp; 2D Assets
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(() => onNavigateCaseStudy('shattered-crown'))}
                    className="font-label text-label-md text-dark-on-surface hover:text-accent-lime transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Shattered Crown Case Study
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(() => onScrollToSection('skills'))}
                    className="font-label text-label-md text-dark-on-surface hover:text-accent-lime transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Services &amp; Skills
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(() => onScrollToSection('about'))}
                    className="font-label text-label-md text-dark-on-surface hover:text-accent-lime transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    About Edo
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(() => onScrollToSection('contact'))}
                    className="font-label text-label-md text-dark-on-surface hover:text-accent-lime transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Contact
                  </button>
                </>
              ) : activeScreen === 'explore' ? (
                <>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(() => onNavigateHome('top'))}
                    className="font-label text-label-md text-dark-on-surface hover:text-accent-lime transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Back to Home
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(() => onNavigateCaseStudy('shattered-crown'))}
                    className="font-label text-label-md text-dark-on-surface hover:text-accent-lime transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Shattered Crown Case Study
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(() => onScrollToSection('contact'))}
                    className="font-label text-label-md text-dark-on-surface hover:text-accent-lime transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Contact
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(() => onNavigateHome('top'))}
                    className="font-label text-label-md text-dark-on-surface hover:text-accent-lime transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Back to Portfolio
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(onNavigateExplore)}
                    className="font-label text-label-md text-dark-on-surface hover:text-accent-lime transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Explore All Assets
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(() => onScrollToSection('overview'))}
                    className="font-label text-label-md text-dark-on-surface hover:text-accent-lime transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Overview
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(() => onScrollToSection('breakdown'))}
                    className="font-label text-label-md text-dark-on-surface hover:text-accent-lime transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Topology &amp; Modifiability
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(() => onScrollToSection('pack-contents'))}
                    className="font-label text-label-md text-dark-on-surface hover:text-accent-lime transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Included Assets
                  </button>
                </>
              )}
            </div>

            <span className="font-label text-label-sm text-accent-lime">
              {activeScreen === 'home'
                ? 'Modelite.ga — Game Assets for Indie Devs'
                : activeScreen === 'explore'
                  ? 'Modelite.ga — Explore Catalog'
                  : 'Modelite.ga — Case Study'}
            </span>
          </div>
        </div>
      )}
    </>
  );
}
