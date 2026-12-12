import React, { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { PWAStatusBanner } from './components/PWAStatusBanner';
import { UniversalSearchModal } from './components/UniversalSearchModal';
import { LearningProvider } from './context/LearningContext';
import { CatalogPage } from './pages/CatalogPage';
import { CheatsheetsPage } from './pages/CheatsheetsPage';
import { ContactPage } from './pages/ContactPage';
import { DashboardPage } from './pages/DashboardPage';
import { HomeGateway } from './pages/HomeGateway';
import { LearningPathsPage } from './pages/LearningPathsPage';
import { LearningSpacePage } from './pages/LearningSpacePage';
import { LessonViewPage } from './pages/LessonViewPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PlaygroundsPage } from './pages/PlaygroundsPage';
import { QuizzesPage } from './pages/QuizzesPage';
import { useAppRouter } from './utils/router';

function AppShell() {
  const { route, navigate } = useAppRouter();
  const [searchOpen, setSearchOpen] = useState(false);

  // Global Ctrl+K / Cmd+K shortcut for Universal Search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="bg-cyber-grid flex min-h-screen flex-col text-[#f8fafc]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#64ffda] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-[#010409]"
      >
        Skip to main content
      </a>

      <Navbar route={route} navigate={navigate} onOpenSearch={() => setSearchOpen(true)} />

      <main id="main-content" className="flex-1">
        {route.page === 'home' && (
          <HomeGateway navigate={navigate} onOpenSearch={() => setSearchOpen(true)} />
        )}
        {route.page === 'dashboard' && (
          <DashboardPage navigate={navigate} onOpenSearch={() => setSearchOpen(true)} />
        )}
        {route.page === 'catalog' && (
          <CatalogPage
            tech={route.tech}
            initialCategoryId={route.categoryId}
            navigate={navigate}
          />
        )}
        {route.page === 'lesson' && (
          <LessonViewPage lessonId={route.lessonId} navigate={navigate} />
        )}
        {route.page === 'playgrounds' && <PlaygroundsPage initialTab={route.tab} />}
        {route.page === 'quizzes' && (
          <QuizzesPage
            initialTech={route.tech}
            initialCategoryId={route.categoryId}
            navigate={navigate}
          />
        )}
        {route.page === 'cheatsheets' && <CheatsheetsPage navigate={navigate} />}
        {route.page === 'paths' && <LearningPathsPage navigate={navigate} />}
        {route.page === 'learning-space' && <LearningSpacePage navigate={navigate} />}
        {route.page === 'contact' && <ContactPage />}
        {route.page === 'not-found' && (
          <NotFoundPage
            path={route.path}
            missingLessonId={route.missingLessonId}
            navigate={navigate}
            onOpenSearch={() => setSearchOpen(true)}
          />
        )}
      </main>

      <Footer navigate={navigate} />

      <UniversalSearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        navigate={navigate}
      />

      <PWAStatusBanner />
    </div>
  );
}

export default function App() {
  return (
    <LearningProvider>
      <AppShell />
    </LearningProvider>
  );
}
