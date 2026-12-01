import heroBottleImg from '../assets/hero-bottle.jpg';
import './Hero.css';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <div className="hero__copy">
          <span className="eyebrow hero__eyebrow">Extrait de Parfum · Edition N° 01</span>

          <h1 className="display-title hero__title">
            ELORA Extrait
            <br />
            de Parfum
          </h1>

          <p className="hero__subtitle">
            Calabrian bergamot, Grasse rose, and aged Mysore sandalwood — composed to linger close to the skin.
          </p>

          <div className="hero__actions">
            <a href="#showcase" className="btn-gold">
              Explore the Flacon
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#shop" className="btn-ghost">
              Select an Edition
            </a>
          </div>

          <div className="hero__meta">
            <div>
              <span className="hero__meta-label">Origin</span>
              <span className="hero__meta-value">Paris &amp; Grasse</span>
            </div>
            <div>
              <span className="hero__meta-label">Concentration</span>
              <span className="hero__meta-value">Extrait de Parfum</span>
            </div>
            <div>
              <span className="hero__meta-label">Editions</span>
              <span className="hero__meta-value">50–100 ml</span>
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__frame">
            <div className="hero__frame-halo" aria-hidden="true" />
            <div className="hero__arch">
              <img
                src={heroBottleImg}
                alt="ELORA Extrait de Parfum crystal flacon on warm travertine stone in morning light"
                className="hero__image"
              />
            </div>
          </div>
        </div>
      </div>

      <a href="#showcase" className="hero__scroll" aria-label="Scroll to 360 degree bottle showcase">
        <span>Inspect 360°</span>
        <span className="hero__scroll-line" />
      </a>
    </section>
  );
}
