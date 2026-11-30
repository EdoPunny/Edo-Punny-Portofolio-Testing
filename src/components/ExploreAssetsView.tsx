import { useMemo, useState } from 'react';
import { ASSETS_CATALOG, AssetCategory } from '../data/assetsData';
import { SmartImage } from './SmartImage';

interface ExploreAssetsViewProps {
  onNavigateHome: (sectionId?: string) => void;
  onNavigateCaseStudy: (assetId: string) => void;
  onRequestBundle: (subject: string) => void;
}

const CATEGORIES: ('all' | AssetCategory)[] = [
  'all',
  '3D Models',
  '2D Assets',
  'Textures',
  'Sound FX',
];

const ENGINES = [
  { value: 'all', label: 'All Formats & Engines' },
  { value: 'Unity & Unreal', label: 'Unity & Unreal' },
  { value: 'Blender', label: 'Blender (.blend)' },
  { value: 'FBX / GLTF', label: 'FBX / GLTF' },
  { value: 'WAV Audio', label: 'WAV Audio' },
];

export function ExploreAssetsView({
  onNavigateHome,
  onNavigateCaseStudy,
  onRequestBundle,
}: ExploreAssetsViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEngine, setSelectedEngine] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState<'all' | AssetCategory>('all');

  const filteredAssets = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return ASSETS_CATALOG.filter((asset) => {
      const matchesCat = selectedCategory === 'all' || asset.category === selectedCategory;
      const matchesEngine = selectedEngine === 'all' || asset.engine === selectedEngine;
      const matchesQuery =
        !query ||
        asset.searchKeywords.toLowerCase().includes(query) ||
        asset.title.toLowerCase().includes(query) ||
        asset.description.toLowerCase().includes(query);
      return matchesCat && matchesEngine && matchesQuery;
    });
  }, [searchQuery, selectedEngine, selectedCategory]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedEngine('all');
    setSelectedCategory('all');
  };

  return (
    <main
      id="explore-catalog"
      className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl pb-section"
    >
      {/* EXPLORE HEADER */}
      <section className="pt-gutter-md flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <button
            type="button"
            onClick={() => onNavigateHome('top')}
            className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full bg-dark-surface-container-low border border-dark-outline-variant font-label text-label-md text-dark-on-surface hover:border-accent-lime hover:text-accent-lime transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_back
            </span>
            <span>Back to Portfolio</span>
          </button>

          <button
            type="button"
            onClick={() => onRequestBundle('Full Catalog Bundle — Save 30% Inquiry')}
            className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full bg-accent-lime text-on-accent-lime font-label text-label-sm hover:scale-105 transition-transform duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Bundle &amp; Save 30%</span>
          </button>
        </div>

        <div className="relative inline-block">
          <h1
            data-component-id="typography-display"
            data-component-type="typography"
            data-component-variant="display"
            className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface uppercase tracking-wide text-balance"
          >
            EXPLORE ASSETS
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
          Search and filter modify-able 3D models, 2D sprites, PBR textures, and copyright-free sound FX built by I Komang Edo Wiradana.
        </p>
      </section>

      {/* SEARCH & FILTER CONTROLS */}
      <section
        aria-label="Search and filter assets"
        className="rounded-lg bg-dark-surface-container-low border border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-lg"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-center">
          {/* Search Input */}
          <div className="md:col-span-8 relative">
            <span
              className="material-symbols-outlined text-title-lg text-dark-on-surface-variant absolute left-gutter-md top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              id="asset-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 3D models, 2D sprites, textures, or SFX..."
              aria-label="Search assets"
              className="w-full rounded-full bg-dark-surface-container border border-dark-outline-variant pl-11 pr-gutter-lg py-gutter-sm font-body text-body-md text-dark-on-surface placeholder:text-dark-outline focus:border-accent-lime focus:ring-1 focus:ring-accent-lime focus:outline-none"
            />
          </div>

          {/* Engine / Format Select */}
          <div className="md:col-span-4">
            <select
              id="engine-filter"
              value={selectedEngine}
              onChange={(e) => setSelectedEngine(e.target.value)}
              aria-label="Filter by format or engine"
              className="w-full rounded-full bg-dark-surface-container border border-dark-outline-variant px-gutter-lg py-gutter-sm font-body text-body-md text-dark-on-surface focus:border-accent-lime focus:ring-1 focus:ring-accent-lime focus:outline-none cursor-pointer"
            >
              {ENGINES.map((engine) => (
                <option key={engine.value} value={engine.value}>
                  {engine.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Filter Chips + Result Count */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm border-t border-dark-outline-variant">
          <div
            className="flex flex-wrap items-center gap-gutter-sm"
            role="group"
            aria-label="Filter by asset category"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-accent-lime text-on-accent-lime'
                      : 'bg-dark-surface-container text-dark-on-surface-variant border border-dark-outline-variant hover:border-accent-lime hover:text-accent-lime'
                  }`}
                >
                  {category === 'all' ? 'All Assets' : category}
                </button>
              );
            })}
          </div>

          <span
            id="result-count"
            className="font-label text-label-sm text-dark-on-surface-variant tabular-nums"
          >
            Showing {filteredAssets.length} of {ASSETS_CATALOG.length} assets
          </span>
        </div>
      </section>

      {/* EXPLORE ASSET GRID */}
      <section aria-label="Asset catalog">
        {filteredAssets.length > 0 ? (
          <div
            id="asset-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch"
          >
            {filteredAssets.map((asset) => {
              const isSfx = asset.category === 'Sound FX';
              return (
                <button
                  key={asset.id}
                  type="button"
                  onClick={() => onNavigateCaseStudy(asset.id)}
                  data-component-id="card-interactive"
                  data-component-type="card"
                  data-component-variant="interactive"
                  className="asset-card group h-full rounded-md bg-dark-surface-container border border-dark-outline-variant overflow-hidden flex flex-col text-left transition-transform duration-card-hover ease-card-hover hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-lime cursor-pointer"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-dark-surface-container-high relative flex items-center justify-center">
                    <SmartImage
                      src={asset.image}
                      alt={asset.imageAlt}
                      className={`w-full h-full object-cover transition-transform duration-card-hover ease-card-hover group-hover:scale-105 ${
                        isSfx ? 'opacity-50' : ''
                      }`}
                      fallbackIcon={isSfx ? 'graphic_eq' : 'view_in_ar'}
                      fallbackLabel={asset.title}
                    />
                    {isSfx && (
                      <span className="absolute inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent-coral text-on-accent-coral shadow-lg">
                        <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                          graphic_eq
                        </span>
                      </span>
                    )}
                    <span
                      className={`absolute top-gutter-sm left-gutter-sm px-gutter-sm py-gutter-xs rounded-full bg-dark-background/90 border border-dark-outline-variant font-label text-label-sm ${asset.categoryAccentClass}`}
                    >
                      {asset.category}
                    </span>
                  </div>

                  <div className="p-gutter-md flex flex-col gap-gutter-sm flex-1 w-full">
                    <div className="flex items-start justify-between gap-gutter-sm">
                      <h2 className="font-title text-title-lg text-dark-on-surface uppercase tracking-wide">
                        {asset.title}
                      </h2>
                      <span className="font-title text-title-md text-accent-lime tabular-nums shrink-0">
                        ${asset.price}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-dark-on-surface-variant text-pretty">
                      {asset.description}
                    </p>
                    <div className="pt-gutter-sm mt-auto border-t border-dark-outline-variant flex items-center justify-between gap-gutter-sm">
                      <span className="font-label text-label-sm text-dark-on-surface-variant">
                        {asset.engineLabel}
                      </span>
                      <span
                        className="material-symbols-outlined text-title-lg text-dark-on-surface-variant group-hover:text-accent-lime transition-colors duration-state-change"
                        aria-hidden="true"
                      >
                        north_east
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div
            id="empty-state"
            className="rounded-lg bg-dark-surface-container-low border border-dark-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-md"
          >
            <span
              className="material-symbols-outlined text-display-md text-dark-on-surface-variant"
              aria-hidden="true"
            >
              search_off
            </span>
            <p className="font-title text-title-lg text-dark-on-surface">
              No assets match that filter
            </p>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              Try clearing your search or switching back to All Assets.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-gutter-lg py-gutter-sm rounded-full bg-accent-lime text-on-accent-lime font-label text-label-md whitespace-nowrap shrink-0 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
