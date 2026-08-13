import { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Github, Linkedin, Mail, Menu, X } from 'lucide-react';

// Direct imports to ensure proper loading
import Home from './pages/Home';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

function AppContent() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  const goToHomeSection = (sectionId: string) => {
    if (location.pathname !== '/') {
      window.location.href = `/#${sectionId}`;
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Check for hash on mount and scroll to section
  useEffect(() => {
    if (location.hash) {
      const sectionId = location.hash.replace('#', '');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, [location.hash]);

  return (
    <div className="app-shell">
      <header className="site-header">
        <Link className="brand" to="/" aria-label="Dhanashree home" onClick={handleLinkClick}>
          <span className="brand-mark">DD</span>
          <span>Dhanashree</span>
        </Link>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
        <nav className={menuOpen ? 'site-nav open' : 'site-nav'}>
          <Link className={isActive('/') ? 'active' : ''} to="/" onClick={handleLinkClick}>Home</Link>
          <Link to="/#about" onClick={handleLinkClick}>About</Link>
          <Link to="/#skills" onClick={handleLinkClick}>Skills</Link>
          <Link className={isActive('/projects') ? 'active' : ''} to="/projects" onClick={handleLinkClick}>Projects</Link>
          <Link className={isActive('/contact') ? 'active' : ''} to="/contact" onClick={handleLinkClick}>Contact</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </div>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <div className="footer-logo-mark">DD</div>
        <strong>Dhanashree</strong>
      </div>
      <div className="footer-tagline-mobile">
        Full Stack Developer · Building with purpose
      </div>
      <div className="footer-socials">
        <a href="https://github.com/dhanashree-dodiya07" target="_blank" rel="noreferrer" aria-label="GitHub">
          <Github size={15} />
        </a>
        <a href="https://www.linkedin.com/in/dhanashree-dodiya" target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <Linkedin size={15} />
        </a>
        <a href="mailto:dhanashree.dodiya@gmail.com" aria-label="Email">
          <Mail size={15} />
        </a>
      </div>
      <div className="copyright">
        <span className="copyright-text">© 2026 Dhanashree Dodiya</span>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">↑</button>
      </div>
    </footer>
  );
}

export default App;
