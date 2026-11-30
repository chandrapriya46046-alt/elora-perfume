import { useEffect, useState } from 'react';
import { NAV_LINKS } from '../data/eloraData';
import './Navbar.css';

export default function Navbar({ bagCount, onOpenBag }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`elora-nav ${scrolled ? 'elora-nav--scrolled' : ''}`}>
      <div className="container elora-nav__inner">
        <a href="#top" className="elora-nav__logo" aria-label="ELORA Home" onClick={handleLinkClick}>
          <span className="elora-nav__wordmark">ELORA</span>
          <span className="elora-nav__submark">PARIS · GRASSE</span>
        </a>

        <nav className="elora-nav__links" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href} className="elora-nav__link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="elora-nav__actions">
          <button
            type="button"
            className="elora-nav__bag"
            onClick={() => {
              setMenuOpen(false);
              onOpenBag();
            }}
            aria-label={`Open Atelier Bag (${bagCount} items)`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 8h12l1 12H5L6 8Z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
            <span>Bag</span>
            {bagCount > 0 && <span className="elora-nav__badge">{bagCount}</span>}
          </button>

          <a href="#shop" className="elora-nav__cta">
            Shop Now
          </a>

          <button
            type="button"
            className={`elora-nav__burger ${menuOpen ? 'is-open' : ''}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Fully Opaque Warm Ivory Mobile Drawer */}
      <div className={`elora-nav__mobile ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <nav aria-label="Mobile Navigation">
          <span className="elora-nav__mobile-eyebrow">Maison ELORA</span>
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="elora-nav__mobile-link"
              onClick={handleLinkClick}
            >
              {item.label}
            </a>
          ))}
          <a href="#shop" className="btn-gold elora-nav__mobile-cta" onClick={handleLinkClick}>
            Discover Collection
          </a>
        </nav>
      </div>
    </header>
  );
}
