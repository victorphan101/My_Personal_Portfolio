import './App.css';
import './styles/shared.css';
import React, { useCallback, useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, LayoutGroup, MotionConfig, motion } from 'motion/react';
import Header from './components/header/Header';
import Footer from './components/footer/Footer';
import CloudSky from './components/sky/CloudSky';
import Intro, { shouldPlayIntro } from './components/intro/Intro';
import { IntroContext } from './components/intro/IntroContext';
import HomePage from './pages/HomePage';
import RolePage from './pages/RolePage';
import ExperiencePage from './pages/ExperiencePage';
import ProjectsPage from './pages/ProjectsPage';
import LeadershipPage from './pages/LeadershipPage';
import CredentialsPage from './pages/CredentialsPage';
import ContactPage from './pages/ContactPage';
import PortfolioItem from './pages/work/PortfolioItem/PortfolioItem';

const pageVariants = {
  initial: { opacity: 0, y: 16, filter: 'blur(6px)' },
  enter: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -10, filter: 'blur(4px)', transition: { duration: 0.2, ease: 'easeIn' } },
};

/** Scrolls to #hash targets once the new page has mounted, otherwise to the top. */
function useScrollManager(location) {
  useEffect(() => {
    if (!location.hash) return undefined;
    let tries = 0;
    const id = setInterval(() => {
      const el = document.getElementById(location.hash.slice(1));
      tries += 1;
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        clearInterval(id);
      } else if (tries > 20) {
        clearInterval(id);
      }
    }, 60);
    return () => clearInterval(id);
  }, [location.pathname, location.hash, location.key]);
}

function App() {
  const location = useLocation();
  const [introDone, setIntroDone] = useState(() => !shouldPlayIntro(location.pathname));
  const finishIntro = useCallback(() => setIntroDone(true), []);

  useScrollManager(location);

  return (
    <MotionConfig reducedMotion="user">
      <IntroContext.Provider value={introDone}>
        <CloudSky />
        <LayoutGroup>
          <AnimatePresence>{!introDone && <Intro key="intro" onDone={finishIntro} />}</AnimatePresence>

          <Header />

          <AnimatePresence
            mode="wait"
            onExitComplete={() => {
              if (!window.location.hash) window.scrollTo({ top: 0 });
            }}
          >
            <motion.main
              key={location.pathname}
              className="main"
              variants={pageVariants}
              initial="initial"
              animate="enter"
              exit="exit"
            >
              <Routes location={location}>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<Navigate to="/#about" replace />} />
                <Route path="/about/:roleId" element={<RolePage />} />
                <Route path="/experience" element={<ExperiencePage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/leadership" element={<LeadershipPage />} />
                <Route path="/credentials" element={<CredentialsPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/portfolio/:slug" element={<PortfolioItem />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </motion.main>
          </AnimatePresence>

          <Footer />
        </LayoutGroup>
      </IntroContext.Provider>
    </MotionConfig>
  );
}

export default App;
