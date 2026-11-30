/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { CaseStudyView } from './components/CaseStudyView';
import { DecorativeBlobs, ViewScreen } from './components/DecorativeBlobs';
import { ExploreAssetsView } from './components/ExploreAssetsView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { PortfolioView } from './components/PortfolioView';
import { ShowreelModal } from './components/ShowreelModal';
import { ASSETS_CATALOG } from './data/assetsData';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ViewScreen>('home');
  const [selectedAssetId, setSelectedAssetId] = useState<string>('shattered-crown');
  const [showreelOpen, setShowreelOpen] = useState<boolean>(false);
  const [prefilledSubject, setPrefilledSubject] = useState<string>('');

  const scrollToSection = useCallback((sectionId: string) => {
    window.requestAnimationFrame(() => {
      if (sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }, []);

  const navigateHome = useCallback(
    (sectionId?: string) => {
      setActiveScreen('home');
      document.title = 'I Komang Edo Wiradana — Modelite.ga | Game Asset Portfolio';
      if (sectionId) {
        setTimeout(() => scrollToSection(sectionId), 30);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [scrollToSection]
  );

  const navigateExplore = useCallback(() => {
    setActiveScreen('explore');
    document.title = 'Explore Assets — Modelite.ga | I Komang Edo Wiradana';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateCaseStudy = useCallback((assetId: string) => {
    const asset = ASSETS_CATALOG.find((a) => a.id === assetId) || ASSETS_CATALOG[0];
    setSelectedAssetId(asset.id);
    setActiveScreen('case-study');
    document.title = `${asset.shortTitle || asset.title} — Case Study | Modelite.ga`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleRequestBundle = useCallback(
    (subject: string) => {
      setPrefilledSubject(subject);
      scrollToSection('contact');
    },
    [scrollToSection]
  );

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'explore') {
        navigateExplore();
      } else if (hash.startsWith('case-study/')) {
        const id = hash.replace('case-study/', '');
        navigateCaseStudy(id);
      }
    };
    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [navigateCaseStudy, navigateExplore]);

  const activeAsset =
    ASSETS_CATALOG.find((item) => item.id === selectedAssetId) || ASSETS_CATALOG[0];

  return (
    <div className="min-h-screen relative overflow-x-hidden flex flex-col bg-dark-background text-dark-on-surface">
      <DecorativeBlobs variant={activeScreen} />

      <Header
        activeScreen={activeScreen}
        onNavigateHome={navigateHome}
        onNavigateExplore={navigateExplore}
        onNavigateCaseStudy={navigateCaseStudy}
        onScrollToSection={scrollToSection}
      />

      {activeScreen === 'home' && (
        <PortfolioView
          onOpenShowreel={() => setShowreelOpen(true)}
          onNavigateExplore={navigateExplore}
          onNavigateCaseStudy={navigateCaseStudy}
          onScrollToSection={scrollToSection}
          onRequestBundle={handleRequestBundle}
        />
      )}

      {activeScreen === 'explore' && (
        <ExploreAssetsView
          onNavigateHome={navigateHome}
          onNavigateCaseStudy={navigateCaseStudy}
          onRequestBundle={handleRequestBundle}
        />
      )}

      {activeScreen === 'case-study' && (
        <CaseStudyView
          asset={activeAsset}
          onNavigateHome={navigateHome}
          onNavigateExplore={navigateExplore}
          onNavigateCaseStudy={navigateCaseStudy}
          onScrollToSection={scrollToSection}
          onRequestBundle={handleRequestBundle}
        />
      )}

      <Footer
        activeScreen={activeScreen}
        prefilledSubject={prefilledSubject}
        onNavigateHome={navigateHome}
        onNavigateExplore={navigateExplore}
        onScrollToTop={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      />

      <ShowreelModal
        isOpen={showreelOpen}
        onClose={() => setShowreelOpen(false)}
        onOpenExplore={navigateExplore}
      />
    </div>
  );
}
