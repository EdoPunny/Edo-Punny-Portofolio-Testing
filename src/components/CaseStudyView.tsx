import { ASSETS_CATALOG, AssetItem } from '../data/assetsData';
import { SmartImage } from './SmartImage';

interface CaseStudyViewProps {
  asset: AssetItem;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateExplore: () => void;
  onNavigateCaseStudy: (assetId: string) => void;
  onScrollToSection: (sectionId: string) => void;
  onRequestBundle: (subject: string) => void;
}

export function CaseStudyView({
  asset,
  onNavigateHome,
  onNavigateExplore,
  onNavigateCaseStudy,
  onScrollToSection,
  onRequestBundle,
}: CaseStudyViewProps) {
  const moreAssets = ASSETS_CATALOG.filter((item) => item.id !== asset.id).slice(0, 3);

  return (
    <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl pb-section">
      {/* CONTEXTUAL BACK BAR + CASE STUDY HERO */}
      <section id="overview" className="pt-gutter-md flex flex-col gap-gutter-lg">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <button
            type="button"
            onClick={() => onNavigateHome('projects')}
            className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full bg-dark-surface-container-low border border-dark-outline-variant font-label text-label-md text-dark-on-surface hover:border-accent-lime hover:text-accent-lime transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_back
            </span>
            <span>Back to Featured Assets</span>
          </button>

          <span className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full bg-accent-sky text-on-accent-sky font-label text-label-sm">
            <span>{asset.caseStudyBadge}</span>
          </span>
        </div>

        <div className="flex flex-col gap-gutter-md">
          <div className="relative inline-block">
            <h1
              data-component-id="typography-display"
              data-component-type="typography"
              data-component-variant="display"
              className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface uppercase tracking-wide text-balance"
            >
              {asset.title}
            </h1>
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

          <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
            {asset.caseStudyLead}
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <button
              type="button"
              onClick={() =>
                onRequestBundle(`Bundle Access Request: ${asset.title} ($${asset.price})`)
              }
              data-component-id="button-with-icon"
              data-component-type="button"
              data-component-variant="with-icon"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-accent-lime text-on-accent-lime font-label text-label-lg transition-transform duration-state-change ease-state-change hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-lime whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span
                className="material-symbols-outlined text-title-md"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                shopping_bag
              </span>
              <span>Get Bundle Access</span>
            </button>

            <button
              type="button"
              onClick={() => onScrollToSection('breakdown')}
              data-component-id="button-secondary"
              data-component-type="button"
              data-component-variant="secondary"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-dark-surface-container-low text-dark-on-surface border border-dark-outline-variant font-label text-label-lg transition-colors duration-state-change ease-state-change hover:border-accent-lime hover:text-accent-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-purple whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Inspect Topology Specs</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                north_east
              </span>
            </button>
          </div>
        </div>

        {/* Hero 16:9 Showcase Image */}
        <div className="aspect-[16/9] w-full rounded-lg overflow-hidden border border-dark-outline-variant bg-dark-surface-container">
          <SmartImage
            src={asset.image}
            alt={asset.imageAlt}
            className="w-full h-full object-cover"
            fallbackLabel={asset.title}
          />
        </div>

        {/* 4-Column Key Specs Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          {asset.specs.map((spec) => (
            <div
              key={spec.label}
              className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs"
            >
              <span className={`font-label text-label-sm uppercase ${spec.labelClass}`}>
                {spec.label}
              </span>
              <span
                className={`font-title text-title-lg text-dark-on-surface ${
                  spec.tabular ? 'tabular-nums' : ''
                }`}
              >
                {spec.value}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* CHALLENGE & TOPOLOGY BREAKDOWN */}
      <section
        id="breakdown"
        className="rounded-lg bg-dark-surface-container-low border border-dark-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg"
      >
        <div className="flex items-center gap-gutter-sm">
          <span
            className="material-symbols-outlined text-headline-md text-accent-purple"
            aria-hidden="true"
          >
            deployed_code
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface uppercase">
            DESIGN &amp; TOPOLOGY
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
          <article className="rounded-md bg-dark-surface-container border border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-lg text-dark-on-surface">
              {asset.bottleneckTitle}
            </h3>
            <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
              {asset.bottleneckBody}
            </p>
          </article>

          <article className="rounded-md bg-dark-surface-container border border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-lg text-dark-on-surface">
              {asset.workflowTitle}
            </h3>
            <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
              {asset.workflowBody}
            </p>
          </article>
        </div>
      </section>

      {/* INCLUDED IN THIS BUNDLE */}
      <section
        id="pack-contents"
        className="rounded-lg bg-dark-surface-container-low border border-dark-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg"
      >
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface uppercase">
            WHAT&apos;S INSIDE
          </h2>
          <span className="font-label text-label-md text-accent-lime">
            {asset.packSummaryLabel}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {asset.packContents.map((item) => (
            <article
              key={item.title}
              className="h-full rounded-md bg-dark-surface-container border border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
            >
              <div
                className={`w-12 h-12 rounded-md bg-dark-surface-container-high border border-dark-outline-variant flex items-center justify-center ${item.accentClass}`}
              >
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  {item.icon}
                </span>
              </div>
              <h3 className="font-title text-title-lg text-dark-on-surface">{item.title}</h3>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* MORE FEATURED ASSETS */}
      <section className="flex flex-col gap-gutter-lg">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface uppercase">
            MORE ASSETS
          </h2>
          <button
            type="button"
            onClick={onNavigateExplore}
            className="inline-flex items-center gap-gutter-xs font-label text-label-md text-accent-lime hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>View All Assets</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-lg items-stretch">
          {moreAssets.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigateCaseStudy(item.id)}
              data-component-id="card-interactive"
              data-component-type="card"
              data-component-variant="interactive"
              className="group h-full rounded-md bg-dark-surface-container border border-dark-outline-variant overflow-hidden flex flex-col text-left transition-transform duration-card-hover ease-card-hover hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-lime cursor-pointer"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-dark-surface-container-high">
                <SmartImage
                  src={item.image}
                  alt={item.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-card-hover ease-card-hover group-hover:scale-105"
                  fallbackLabel={item.shortTitle || item.title}
                />
              </div>
              <header className="p-gutter-md flex items-center justify-between gap-gutter-sm mt-auto w-full">
                <div>
                  <h3 className="font-title text-title-md text-dark-on-surface uppercase tracking-wide">
                    {item.shortTitle || item.title}
                  </h3>
                  <p className="font-body text-body-sm text-dark-on-surface-variant">
                    {item.shortSubtitle}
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
    </main>
  );
}
