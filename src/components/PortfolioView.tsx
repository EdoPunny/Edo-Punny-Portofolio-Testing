import { ASSETS_CATALOG, FEATURED_PORTFOLIO_IDS, STITCH_IMAGES } from '../data/assetsData';
import { SmartImage } from './SmartImage';

interface PortfolioViewProps {
  onOpenShowreel: () => void;
  onNavigateExplore: () => void;
  onNavigateCaseStudy: (assetId: string) => void;
  onScrollToSection: (sectionId: string) => void;
  onRequestBundle: (subject: string) => void;
}

const SKILLS = [
  { icon: 'view_in_ar', colorClass: 'text-accent-sky', label: '3D Modeling' },
  { icon: 'deployed_code', colorClass: 'text-accent-coral', label: 'Clean Topology' },
  { icon: 'texture', colorClass: 'text-dark-primary', label: 'PBR Textures' },
  { icon: 'brush', colorClass: 'text-accent-lime', label: '2D Game Assets' },
  { icon: 'tune', colorClass: 'text-accent-sky', label: 'Modify-able' },
  { icon: 'graphic_eq', colorClass: 'text-dark-primary', label: 'Royalty-Free SFX' },
];

export function PortfolioView({
  onOpenShowreel,
  onNavigateExplore,
  onNavigateCaseStudy,
  onScrollToSection,
  onRequestBundle,
}: PortfolioViewProps) {
  const featuredAssets = FEATURED_PORTFOLIO_IDS.map((id) =>
    ASSETS_CATALOG.find((item) => item.id === id)
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <main
      id="top"
      className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl pb-section"
    >
      {/* HERO SECTION */}
      <section className="pt-gutter-xl pb-gutter-md">
        <div className="max-w-3xl mx-auto flex flex-col items-center text-center gap-gutter-md relative">
          {/* Floating Speech Bubble */}
          <div className="hidden sm:block absolute -top-2 right-0 md:-right-8 z-20 bg-accent-sky text-on-accent-sky px-gutter-md py-gutter-sm rounded-xl shadow-lg max-w-44 rotate-3">
            <p className="font-headline text-label-md leading-tight text-center">
              INDIE GAME ASSETS MADE EASY!
            </p>
          </div>

          <div className="flex items-end justify-center gap-gutter-md">
            <div className="flex flex-col items-start">
              <span className="font-headline text-title-lg text-dark-on-surface ml-gutter-xs">
                Hey,
              </span>
              <div className="flex items-center gap-gutter-sm">
                <svg
                  className="w-6 h-6 text-dark-on-surface-variant -mt-2"
                  viewBox="0 0 28 28"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 4C4 14 10 20 22 20M22 20L17 15M22 20L17 24"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="font-headline text-display-md-mobile md:text-display-md text-dark-on-surface">
                  I&apos;m
                </span>
              </div>
            </div>
            {/* Crown Doodle */}
            <svg
              className="w-10 h-10 text-accent-lime mb-gutter-xs"
              viewBox="0 0 40 40"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6 30L10 12L19 22L28 9L34 26L6 30Z"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="relative inline-flex flex-col items-center">
            {/* Decorative Star & Lightning */}
            <svg
              className="hidden sm:block absolute -left-12 top-2 w-7 h-7 text-accent-lime"
              viewBox="0 0 32 32"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M16 2L19.8 11.2L29.5 12.1L22.1 18.6L24.3 28.2L16 23.1L7.7 28.2L9.9 18.6L2.5 12.1L12.2 11.2L16 2Z" />
            </svg>
            <svg
              className="hidden sm:block absolute -right-12 bottom-4 w-7 h-7 text-accent-coral"
              viewBox="0 0 32 32"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M18 2L6 18H15L13 30L26 14H17L18 2Z" />
            </svg>

            <h1
              data-component-id="typography-display"
              data-component-type="typography"
              data-component-variant="display"
              className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface uppercase tracking-wide text-balance"
            >
              EDO WIRADANA
            </h1>
            {/* Hand-drawn Lime Underline */}
            <svg
              className="w-64 md:w-96 h-5 text-accent-lime -mt-1"
              viewBox="0 0 360 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 14C92 6 226 3 354 9"
                stroke="currentColor"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <p className="font-body text-body-lg text-dark-on-surface flex flex-wrap items-center justify-center gap-gutter-sm text-pretty">
            <span>I Komang Edo Wiradana</span>
            <span aria-hidden="true" className="text-accent-lime font-bold">
              ·
            </span>
            <span>World Building</span>
            <span aria-hidden="true" className="text-accent-lime font-bold">
              ·
            </span>
            <span>3D &amp; 2D Models</span>
          </p>

          <p className="font-body text-body-md text-dark-on-surface-variant max-w-prose text-pretty">
            I&apos;m not just making game asset models, but i&apos;m selling some too 💖
          </p>

          {/* Hero CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-sm">
            <button
              type="button"
              onClick={onNavigateExplore}
              data-component-id="button-with-icon"
              data-component-type="button"
              data-component-variant="with-icon"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-accent-lime text-on-accent-lime font-label text-label-lg transition-transform duration-state-change ease-state-change hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-lime focus-visible:ring-offset-2 focus-visible:ring-offset-dark-background whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span
                className="material-symbols-outlined text-title-md"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                shopping_bag
              </span>
              <span>Buy Asset Bundles</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigateCaseStudy('shattered-crown')}
              data-component-id="button-secondary"
              data-component-type="button"
              data-component-variant="secondary"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-dark-surface-container-low text-dark-on-surface border border-dark-outline-variant font-label text-label-lg transition-colors duration-state-change ease-state-change hover:border-accent-lime hover:text-accent-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-purple whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Try Modify-able Models</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                north_east
              </span>
            </button>
          </div>
        </div>

        {/* Scroll Down Cue */}
        <button
          type="button"
          onClick={() => onScrollToSection('showreel')}
          className="mt-gutter-xl mx-auto flex items-center justify-center gap-gutter-sm text-dark-on-surface-variant hover:text-accent-lime transition-colors duration-state-change cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            mouse
          </span>
          <span className="font-label text-label-sm">Scroll Down</span>
        </button>
      </section>

      {/* SHOWREEL / MODELITE.GA SPOTLIGHT */}
      <section
        id="showreel"
        className="rounded-lg bg-dark-surface-container-low border border-dark-outline-variant p-gutter-lg md:p-gutter-xl"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl">
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-headline-md text-accent-purple"
                aria-hidden="true"
              >
                star
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface uppercase">
                ASSET REEL
              </h2>
            </div>
            <p className="font-body text-body-md text-dark-on-surface-variant text-pretty max-w-prose">
              Quick previews of ready-to-drop 3D models, 2D sprites, PBR textures, and copyright-free sound FX built for indie game developers.
            </p>
            <div>
              <button
                type="button"
                onClick={onOpenShowreel}
                className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-accent-lime hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-lime rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Preview Asset Reel</span>
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  play_circle
                </span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-8">
            <button
              type="button"
              onClick={onOpenShowreel}
              aria-label="Play Modelite.ga Asset Showcase Reel"
              className="group relative w-full aspect-[16/9] rounded-md overflow-hidden border border-dark-outline-variant bg-dark-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-lime cursor-pointer block"
            >
              <SmartImage
                src={STITCH_IMAGES.showreelBanner}
                alt="Stylized 3D game environment showcase from Modelite.ga"
                className="w-full h-full object-cover transition-transform duration-card-hover ease-card-hover group-hover:scale-105"
                fallbackLabel="Modelite.ga Asset Reel"
              />
              <div className="absolute inset-0 bg-dark-background/25 flex items-center justify-center">
                <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent-lime text-on-accent-lime shadow-lg transition-transform duration-state-change ease-state-change group-hover:scale-110">
                  <span
                    className="material-symbols-outlined text-headline-lg"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    play_arrow
                  </span>
                </span>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* FEATURED ASSETS SECTION */}
      <section
        id="projects"
        className="rounded-lg bg-dark-surface-container-low border border-dark-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg"
      >
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface uppercase">
              FEATURED ASSETS
            </h2>
            <svg
              className="w-10 h-4 text-accent-purple hidden sm:block"
              viewBox="0 0 48 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 10C10 2 18 14 26 6C34 -2 40 12 46 6"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <button
            type="button"
            onClick={() => onRequestBundle('Indie Bundle Discounts (Save 30%)')}
            className="inline-flex items-center gap-gutter-xs font-label text-label-md text-accent-lime hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Bundle Discounts</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {featuredAssets.map((asset) => (
            <button
              key={asset.id}
              type="button"
              onClick={() => onNavigateCaseStudy(asset.id)}
              data-component-id="card-interactive"
              data-component-type="card"
              data-component-variant="interactive"
              className="group h-full rounded-md bg-dark-surface-container border border-dark-outline-variant overflow-hidden flex flex-col text-left transition-transform duration-card-hover ease-card-hover hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-lime cursor-pointer"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-dark-surface-container-high">
                <SmartImage
                  src={asset.image}
                  alt={asset.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-card-hover ease-card-hover group-hover:scale-105"
                  fallbackLabel={asset.shortTitle || asset.title}
                />
              </div>
              <header className="p-gutter-md flex items-center justify-between gap-gutter-sm mt-auto w-full">
                <div>
                  <h3 className="font-title text-title-md text-dark-on-surface uppercase tracking-wide">
                    {asset.shortTitle || asset.title}
                  </h3>
                  <p className="font-body text-body-sm text-dark-on-surface-variant">
                    {asset.shortSubtitle}
                  </p>
                </div>
                <span
                  className="material-symbols-outlined text-title-lg text-dark-on-surface-variant group-hover:text-accent-lime transition-colors duration-state-change shrink-0"
                  aria-hidden="true"
                >
                  north_east
                </span>
              </header>
            </button>
          ))}
        </div>
      </section>

      {/* SKILLS & SERVICES ROW */}
      <section
        id="skills"
        className="py-gutter-md flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg"
      >
        <div className="flex items-center gap-gutter-md">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface uppercase">
            SKILLS
          </h2>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-gutter-md flex-1 max-w-3xl">
          {SKILLS.map((skill) => (
            <div key={skill.label} className="flex flex-col items-center gap-gutter-sm text-center">
              <div
                className={`w-14 h-14 rounded-md bg-dark-surface-container border border-dark-outline-variant flex items-center justify-center ${skill.colorClass}`}
              >
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  {skill.icon}
                </span>
              </div>
              <span className="font-body text-body-sm text-dark-on-surface-variant">
                {skill.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT ME SECTION */}
      <section
        id="about"
        className="rounded-lg bg-dark-surface-container-low border border-dark-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-xl"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl">
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] w-full rounded-md overflow-hidden border border-dark-outline-variant bg-accent-lime">
              <SmartImage
                src={STITCH_IMAGES.aboutSketch}
                alt="Expressive ink sketch portrait of I Komang Edo Wiradana on an acid lime background"
                className="w-full h-full object-cover"
                fallbackIcon="person"
                fallbackLabel="I Komang Edo Wiradana"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface uppercase">
              ABOUT ME
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant max-w-prose text-pretty">
              I&apos;m I Komang Edo Wiradana — a Business student (Basic Programming for Business) and creator of Modelite.ga. I specialize in game asset modeling with clean, professional topology and rich texture details, alongside modify-able 2D models and copyright-free sound FX built to save indie developers time.
            </p>
            <div>
              <button
                type="button"
                onClick={() => onScrollToSection('contact')}
                className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-accent-lime hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Get in Touch</span>
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  arrow_circle_right
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Endorsements Strip */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg pt-gutter-md border-t border-dark-outline-variant">
          <blockquote className="rounded-md bg-dark-surface-container border border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
            <p className="font-body text-body-md text-dark-on-surface text-pretty">
              &ldquo;I&apos;ve never seen an asset store page dedicated to what the devs need.&rdquo;
            </p>
            <footer className="font-label text-label-md text-accent-lime">
              — Indie 3D Dev
            </footer>
          </blockquote>

          <blockquote className="rounded-md bg-dark-surface-container border border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
            <p className="font-body text-body-md text-dark-on-surface text-pretty">
              &ldquo;Amazing how dedicated they are to making game assets easily modify-able.&rdquo;
            </p>
            <footer className="font-label text-label-md text-accent-sky">
              — CEO of Game Company
            </footer>
          </blockquote>
        </div>
      </section>
    </main>
  );
}
