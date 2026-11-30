import { useCallback, useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { SeoHead } from './components/SeoHead';
import { AboutPage } from './pages/AboutPage';
import { ActivitiesPage } from './pages/ActivitiesPage';
import { AmenitiesPage } from './pages/AmenitiesPage';
import { AttractionsPage } from './pages/AttractionsPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { RoomDetailsPage } from './pages/RoomDetailsPage';
import { RoomsPage } from './pages/RoomsPage';
import { TermsPage } from './pages/TermsPage';
import { normalizePathname } from './utils/seo';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePathname(typeof window !== 'undefined' ? window.location.pathname : '/')
  );

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePathname(window.location.pathname));
      window.scrollTo(0, 0);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((path: string) => {
    const clean = normalizePathname(path);
    if (clean !== normalizePathname(window.location.pathname)) {
      window.history.pushState({}, '', clean);
    }
    setCurrentPath(clean);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const renderPage = () => {
    if (currentPath === '/') {
      return <HomePage onNavigate={navigate} />;
    }
    if (currentPath === '/about') {
      return <AboutPage onNavigate={navigate} />;
    }
    if (currentPath === '/rooms') {
      return <RoomsPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/rooms/')) {
      const slug = currentPath.replace('/rooms/', '');
      return <RoomDetailsPage slug={slug} onNavigate={navigate} />;
    }
    if (currentPath === '/gallery') {
      return <GalleryPage onNavigate={navigate} />;
    }
    if (currentPath === '/amenities') {
      return <AmenitiesPage onNavigate={navigate} />;
    }
    if (currentPath === '/attractions') {
      return <AttractionsPage onNavigate={navigate} />;
    }
    if (currentPath === '/activities') {
      return <ActivitiesPage onNavigate={navigate} />;
    }
    if (currentPath === '/contact') {
      return <ContactPage onNavigate={navigate} />;
    }
    if (currentPath === '/privacy-policy') {
      return <PrivacyPolicyPage onNavigate={navigate} />;
    }
    if (currentPath === '/terms-and-conditions') {
      return <TermsPage onNavigate={navigate} />;
    }
    return <HomePage onNavigate={navigate} />;
  };

  return (
    <>
      <SeoHead pathname={currentPath} />
      <Layout currentPath={currentPath} onNavigate={navigate}>
        {renderPage()}
      </Layout>
    </>
  );
}
