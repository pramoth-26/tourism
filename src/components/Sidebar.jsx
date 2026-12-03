import React, { useEffect, useState } from 'react';
import logoImg from '../assets/places/logo.png';
import {
  CloseIcon,
  HeartIcon,
  MenuIcon,
  MoonIcon,
  SearchIcon,
  SunIcon,
} from './Icons';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'tours', label: 'Explore' },
  { id: 'services', label: 'Services' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'packages', label: 'Packages' },
  { id: 'maps', label: 'Destinations' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

function Sidebar({
  sidebarOpen,
  setSidebarOpen,
  theme,
  toggleTheme,
  savedCount,
  onOpenItinerary,
  onOpenSearch,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? (y / docHeight) * 100 : 0);

      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.getBoundingClientRect().top <= 140) {
          setActiveSection(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div className="scroll-progress-track">
        <div
          className="scroll-progress-bar"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-inner">
          <a href="#home" className="brand">
            <img src={logoImg} alt="Arasi Air Travels" className="brand-logo" />
            <div className="brand-text">
              <span className="brand-name">Arasi Air Travels</span>
            </div>
          </a>

          <nav className="nav-links" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={onOpenSearch}
              title="Quick Search (Ctrl+K)"
            >
              <SearchIcon size={16} />
              <span className="kbd-hint">Ctrl+K</span>
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={onOpenItinerary}
              title="Saved Trip Itinerary"
            >
              <HeartIcon size={16} filled={savedCount > 0} />
              {savedCount > 0 && <span className="badge-count">{savedCount}</span>}
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <SunIcon size={17} /> : <MoonIcon size={17} />}
            </button>

            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <MenuIcon size={18} />
            </button>
          </div>
        </div>
      </header>

      {sidebarOpen && (
        <>
          <div
            className="mobile-drawer-overlay"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="mobile-drawer">
            <div className="mobile-drawer-header">
              <span className="brand-name" style={{ color: 'var(--text-primary)' }}>
                Arasi Air Travels
              </span>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setSidebarOpen(false)}
                style={{ color: 'var(--text-primary)' }}
              >
                <CloseIcon size={18} />
              </button>
            </div>

            <div className="mobile-drawer-links">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`mobile-drawer-link ${activeSection === item.id ? 'active' : ''}`}
                  onClick={() => setSidebarOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </aside>
        </>
      )}
    </>
  );
}

export default Sidebar;
