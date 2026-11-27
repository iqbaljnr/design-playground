import { Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import { Explore } from './pages/Explore';
import { LearningHub } from './pages/LearningHub';
import { LearningModule } from './pages/LearningModule';
import { DesignGuide } from './pages/DesignGuide';
import { FigmaGuide } from './pages/FigmaGuide';
import { DesignLab } from './pages/DesignLab';

function RouteLoadingFallback() {
  return (
    <main id="main-content" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-border-subtle bg-elevated p-8 font-display text-lg font-semibold text-ink">
        Loading Workshop Space...
      </div>
    </main>
  );
}

function AppShell() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  return (
    <div className="flex min-h-dvh flex-col bg-canvas text-ink overflow-x-clip">
      <Navbar />
      <div className="flex-1">
        <Suspense fallback={<RouteLoadingFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/hub" element={<LearningHub />} />
            <Route path="/learn" element={<Navigate to="/hub" replace />} />
            <Route path="/learn/:chapterId" element={<LearningModule />} />
            <Route path="/principles" element={<DesignGuide />} />
            <Route path="/design-guide" element={<DesignGuide />} />
            <Route path="/guide" element={<Navigate to="/principles" replace />} />
            <Route path="/workshop" element={<FigmaGuide />} />
            <Route path="/figma" element={<FigmaGuide />} />
            <Route path="/playground" element={<DesignLab />} />
            <Route path="/lab" element={<DesignLab />} />
            <Route path="/challenges*" element={<Navigate to="/principles" replace />} />
            <Route path="/assets" element={<Navigate to="/principles" replace />} />
            <Route path="/quiz" element={<Navigate to="/principles" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </div>
      {!isHome && <Footer />}
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
