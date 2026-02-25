import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { CustomCursor, LoadingScreen, ConsultationModal, Button } from './components/ui';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Franchise from './pages/Franchise';
import Career from './pages/Career';
import Clinics from './pages/Clinics';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const Layout = ({ children, setIsConsultModalOpen }: { children: React.ReactNode, setIsConsultModalOpen: (b: boolean) => void }) => {
  return (
    <>
      <Navbar onConsultClick={() => setIsConsultModalOpen(true)} />

      {/* Global AI Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:100px_100px]" />
      </div>

      {/* Floating Franchise CTA */}
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed bottom-8 right-8 z-40 hidden md:block"
      >
        <a href="/franchise">
          <Button
            variant="primary"
            className="px-8 py-4 shadow-2xl shadow-primary/40 bg-primary border-4 border-white animate-bounce"
          >
            Become a Franchise
          </Button>
        </a>
      </motion.div>

      <main>
        {children}
      </main>

      <Footer />
    </>
  );
};

const PageWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname as string}>
        <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
        <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
        <Route path="/services" element={<PageWrapper><Services /></PageWrapper>} />
        <Route path="/franchise" element={<PageWrapper><Franchise /></PageWrapper>} />
        <Route path="/career" element={<PageWrapper><Career /></PageWrapper>} />
        <Route path="/clinics" element={<PageWrapper><Clinics /></PageWrapper>} />
        <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
        <Route path="*" element={<PageWrapper><NotFound /></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
};

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isConsultModalOpen, setIsConsultModalOpen] = useState(false);

  useEffect(() => {
    const preventDefault = (e: Event) => e.preventDefault();
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent Ctrl+A, Ctrl+C, Ctrl+U, Ctrl+S, Ctrl+P, F12
      if (
        (e.ctrlKey || e.metaKey) &&
        (['a', 'c', 'u', 's', 'p'].includes(e.key.toLowerCase()))
      ) {
        e.preventDefault();
      }
      if (e.key === 'F12') {
        e.preventDefault();
      }
    };

    document.addEventListener('contextmenu', preventDefault);
    document.addEventListener('keydown', handleKeyDown);

    // Prevent dragging images
    document.addEventListener('dragstart', preventDefault);

    return () => {
      document.removeEventListener('contextmenu', preventDefault);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('dragstart', preventDefault);
    };
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <div className="relative">
        <CustomCursor />
        <AnimatePresence>
          {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
        </AnimatePresence>

        <ConsultationModal isOpen={isConsultModalOpen} onClose={() => setIsConsultModalOpen(false)} />

        <div className="relative z-10">
          <Layout setIsConsultModalOpen={setIsConsultModalOpen}>
            <AnimatedRoutes />
          </Layout>
        </div>
      </div>
    </Router>
  );
}
