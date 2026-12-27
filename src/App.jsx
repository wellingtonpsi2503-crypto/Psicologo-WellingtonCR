import React, { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { BackgroundEffects } from './components/BackgroundEffects';
import { Hero } from './components/Hero';
import { LogoInterval } from './components/LogoInterval';
import { AboutSection } from './components/AboutSection';
import { ForWhomSection } from './components/ForWhomSection';
import { ApproachHighlightSection } from './components/ApproachHighlightSection';
import { PillarsSection } from './components/PillarsSection';
import { StructureSection } from './components/StructureSection';
import { AgendaSection } from './components/AgendaSection';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { PrivacyPage } from './components/PrivacyPage';
import { ApproachPage } from './components/ApproachPage';
import { LuzNasSombrasPage } from './components/LuzNasSombrasPage';
import { siteConfig } from './config/siteConfig';
import { useAnalytics } from './hooks/useAnalytics';
import './styles/main.css';

function App() {
  const { trackPageView } = useAnalytics();
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    const handleRouteChange = () => {
      const path = window.location.pathname.replace(/\/+$/, '') || '/';

      const pageMeta = {
        '/privacidade': {
          page: 'privacy',
          title: siteConfig.seo.privacyTitle,
          description: siteConfig.seo.privacyDescription,
        },
        '/abordagem-e-pilares': {
          page: 'approach',
          title: siteConfig.seo.approachTitle,
          description: siteConfig.seo.approachDescription,
        },
        '/luz-nas-sombras': {
          page: 'luzNasSombras',
          title: siteConfig.seo.luzNasSombrasTitle,
          description: siteConfig.seo.luzNasSombrasDescription,
        },
      };

      const meta = pageMeta[path];
      setCurrentPage(meta ? meta.page : 'home');
      document.title = meta ? meta.title : siteConfig.seo.title;

      const descriptionTag = document.querySelector('meta[name="description"]');
      if (descriptionTag) {
        descriptionTag.setAttribute(
          'content',
          meta ? meta.description : siteConfig.seo.description,
        );
      }

      trackPageView(path);
      window.scrollTo(0, 0);
    };

    handleRouteChange();
    window.addEventListener('popstate', handleRouteChange);

    return () => {
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, [trackPageView]);

  let pageContent;

  if (currentPage === 'privacy') {
    pageContent = <PrivacyPage />;
  } else if (currentPage === 'approach') {
    pageContent = <ApproachPage />;
  } else if (currentPage === 'luzNasSombras') {
    pageContent = <LuzNasSombrasPage />;
  } else {
    pageContent = (
      <>
        <Header />
        <main className="home-shell">
          <Hero />
          <ForWhomSection />
          <LogoInterval text="Encontre sentido nas curvas da vida" />
          <AboutSection />
          <LogoInterval />
          <ApproachHighlightSection />
          <PillarsSection />
          <LogoInterval text="Presença, responsabilidade e sentido" />
          <StructureSection />
          <AgendaSection />
          <LogoInterval />
          <FAQSection />
          <ContactSection />
        </main>
        <Footer />
      </>
    );
  }

  return (
    <div className="app site-shell">
      <BackgroundEffects />
      {pageContent}
    </div>
  );
}

export default App;
