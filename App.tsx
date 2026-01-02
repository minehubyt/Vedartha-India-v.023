
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { db } from './services/firebase';
import { ref, onValue, push, set } from 'firebase/database';
import Header from './components/Header';
import Hero from './components/Hero';
import RevealVideoSection from './components/RevealVideoSection';
import FeaturedContent from './components/FeaturedContent';
import ServicesSection from './components/ServicesSection';
import CareerSlideshow from './components/CareerSlideshow';
import Footer from './components/Footer';
import AIAssistant from './components/AIAssistant';
import LegalPage from './pages/LegalPage';
import PurposeValuesPage from './pages/PurposeValuesPage';
import ContactUsPage from './pages/ContactUsPage';
import RFPPage from './pages/RFPPage';
import AboutPage from './pages/AboutPage';
import InsightsPage from './pages/InsightsPage';
import InsightPostPage from './pages/InsightPostPage';
import AuthorDetailPage from './pages/AuthorDetailPage';
import OfficesPage from './pages/OfficesPage';
import OfficeDetailPage from './pages/OfficeDetailPage';
import ReportsPage from './pages/ReportsPage';
import ArticlesPage from './pages/ArticlesPage';
import PodcastsPage from './pages/PodcastsPage';
import CareersPage from './pages/CareersPage';
import CaseStudiesListingPage from './pages/CaseStudiesListingPage';
import CaseStudyDetailPage from './pages/CaseStudyDetailPage';
import ServicesOverviewPage from './pages/ServicesOverviewPage';
import AdminPortal from './pages/AdminPortal';
import { ArticleCard } from './types';

// Service Pages
import AuditAssurancePage from './pages/AuditAssurancePage';
import TaxRegulatoryPage from './pages/TaxRegulatoryPage';
import RiskAdvisoryPage from './pages/RiskAdvisoryPage';
import DealAdvisoryPage from './pages/DealAdvisoryPage';
import ConsultingStrategyPage from './pages/ConsultingStrategyPage';
import LegalGovernancePage from './pages/LegalGovernancePage';
import ForensicDisputePage from './pages/ForensicDisputePage';
import ESGSustainabilityPage from './pages/ESGSustainabilityPage';

type Page = 'home' | 'legal' | 'purpose-values' | 'contact-us' | 'rfp' | 'about' | 'insights' | 'insight-post' | 'author-detail' | 'offices' | 'office-detail' | 'reports' | 'articles' | 'podcasts' | 'careers' | 'case-studies' | 'case-study-detail' | 'services-overview' | 'admin' |
             'audit-assurance' | 'tax-regulatory' | 'risk-advisory' | 'deal-advisory' | 'consulting-strategy' | 'legal-governance' | 'forensic-dispute' | 'esg-sustainability';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedOfficeId, setSelectedOfficeId] = useState<string | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<ArticleCard | null>(null);
  const [selectedAuthor, setSelectedAuthor] = useState<any>(null);
  const [isReady, setIsReady] = useState(false);
  const [firebaseData, setFirebaseData] = useState<any>({});

  useEffect(() => {
    const timer = setTimeout(() => setIsReady(true), 100);
    const dataRef = ref(db, '/');
    onValue(dataRef, (snapshot) => {
      setFirebaseData(snapshot.val() || {});
    });
    return () => clearTimeout(timer);
  }, []);

  const navigateTo = (page: Page, params?: { id?: string, article?: ArticleCard, author?: any }) => {
    window.scrollTo(0, 0);
    if (params?.id) {
      setSelectedOfficeId(params.id);
      window.location.hash = `${page}?id=${params.id}`;
    } else if (params?.article) {
      setSelectedArticle(params.article);
      window.location.hash = page;
    } else if (params?.author) {
      setSelectedAuthor(params.author);
      window.location.hash = page;
    } else {
      window.location.hash = page === 'home' ? '' : page;
    }
    setCurrentPage(page);
  };

  useEffect(() => {
    const handlePopState = () => {
      const hash = window.location.hash.replace('#', '');
      const [path] = hash.split('?');
      const validPages: Page[] = [
        'home', 'legal', 'purpose-values', 'contact-us', 'rfp', 'about', 'insights', 'insight-post', 'author-detail',
        'offices', 'office-detail', 'reports', 'articles', 'podcasts', 'careers', 'case-studies', 'case-study-detail', 'services-overview', 'admin',
        'audit-assurance', 'tax-regulatory', 'risk-advisory', 'deal-advisory', 'consulting-strategy', 'legal-governance', 'forensic-dispute', 'esg-sustainability'
      ];
      if (validPages.includes(path as Page)) {
        setCurrentPage(path as Page);
      } else {
        setCurrentPage('home');
      }
    };
    window.addEventListener('hashchange', handlePopState);
    return () => window.removeEventListener('hashchange', handlePopState);
  }, []);

  const handleRFPSubmit = async (formData: any) => {
    const rfpRef = push(ref(db, '/rfps'));
    await set(rfpRef, { ...formData, createdAt: Date.now() });
  };

  const handleContactSubmit = async (formData: any) => {
    const contactRef = push(ref(db, '/contacts'));
    await set(contactRef, { ...formData, createdAt: Date.now() });
  };

  if (!isReady) return <div className="bg-black h-screen w-screen" />;

  return (
    <div className="min-h-screen bg-white text-black selection:bg-[#86BC25] selection:text-black">
      {currentPage !== 'admin' && (
        <Header 
          onLogoClick={() => navigateTo('home')} 
          onLinkClick={(path) => navigateTo(path as Page)}
        />
      )}
      
      <AnimatePresence mode="wait">
        {currentPage === 'home' ? (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <main className="relative">
              <Hero />
              <div className="relative z-10 shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
                <RevealVideoSection />
                <FeaturedContent onNavigateToInsights={() => navigateTo('insights')} />
                <ServicesSection onNavigateToContact={() => navigateTo('contact-us')} onServiceClick={(path) => navigateTo(path as Page)} />
                <CareerSlideshow onNavigateToCareers={() => navigateTo('careers')} />
              </div>
            </main>
          </motion.div>
        ) : (
          <motion.main
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="relative z-[20] min-h-[80vh] bg-white"
          >
            {currentPage === 'admin' && <AdminPortal />}
            {currentPage === 'legal' && <LegalPage />}
            {currentPage === 'purpose-values' && <PurposeValuesPage />}
            {currentPage === 'contact-us' && <ContactUsPage onSubmit={handleContactSubmit} />}
            {currentPage === 'rfp' && <RFPPage onSubmit={handleRFPSubmit} />}
            {currentPage === 'about' && <AboutPage />}
            {currentPage === 'insights' && <InsightsPage items={firebaseData.insights} onArticleClick={(art) => navigateTo('insight-post', { article: art })} />}
            {currentPage === 'insight-post' && selectedArticle && (
              <InsightPostPage 
                article={selectedArticle} 
                onBack={() => navigateTo('insights')} 
                onAuthorClick={(auth) => navigateTo('author-detail', { author: auth })} 
              />
            )}
            {currentPage === 'author-detail' && selectedAuthor && (
              <AuthorDetailPage 
                author={selectedAuthor} 
                onBack={() => navigateTo('insight-post', { article: selectedAuthor })} 
                onArticleClick={() => navigateTo('insight-post', { article: selectedAuthor })}
              />
            )}
            {currentPage === 'offices' && <OfficesPage items={firebaseData.offices} onOfficeSelect={(id) => navigateTo('office-detail', { id })} />}
            {currentPage === 'office-detail' && <OfficeDetailPage officeId={selectedOfficeId} onBack={() => navigateTo('offices')} />}
            {currentPage === 'reports' && <ReportsPage items={firebaseData.insights} />}
            {currentPage === 'articles' && <ArticlesPage items={firebaseData.blogs} />}
            {currentPage === 'podcasts' && <PodcastsPage items={firebaseData.podcasts} />}
            {currentPage === 'careers' && <CareersPage />}
            {currentPage === 'case-studies' && <CaseStudiesListingPage items={firebaseData.casestudies} onCaseClick={() => navigateTo('case-study-detail')} />}
            {currentPage === 'case-study-detail' && <CaseStudyDetailPage onBack={() => navigateTo('case-studies')} />}
            {currentPage === 'services-overview' && <ServicesOverviewPage onServiceClick={(path) => navigateTo(path as Page)} />}
            
            {/* Service Detail Routes */}
            {currentPage === 'audit-assurance' && <AuditAssurancePage />}
            {currentPage === 'tax-regulatory' && <TaxRegulatoryPage />}
            {currentPage === 'risk-advisory' && <RiskAdvisoryPage />}
            {currentPage === 'deal-advisory' && <DealAdvisoryPage />}
            {currentPage === 'consulting-strategy' && <ConsultingStrategyPage />}
            {currentPage === 'legal-governance' && <LegalGovernancePage />}
            {currentPage === 'forensic-dispute' && <ForensicDisputePage />}
            {currentPage === 'esg-sustainability' && <ESGSustainabilityPage />}
          </motion.main>
        )}
      </AnimatePresence>

      {currentPage !== 'admin' && (
        <Footer 
          onLegalClick={() => navigateTo('legal')} 
          onHomeClick={() => navigateTo('home')}
          onContactClick={() => navigateTo('contact-us')}
          onRFPClick={() => navigateTo('rfp')}
          onOfficesClick={() => navigateTo('offices')}
        />
      )}
      <AIAssistant />
    </div>
  );
};

export default App;
