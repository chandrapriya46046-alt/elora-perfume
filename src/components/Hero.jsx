import heroBottleImg from '../assets/hero-bottle.jpg';
import './Hero.css';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__backdrop" aria-hidden="true">
        <div className="hero__sunlight hero__sunlight--top" />
        <div className="hero__sunlight hero__sunlight--blush" />
      </div>

      <div className="container hero__grid">
        <div className="hero__copy">
          <span className="eyebrow hero__eyebrow">Extrait de Parfum · Edition N° 01</span>

          <h1 className="display-title hero__title">
            Sculpted Silence.
            <br />
            <span className="display-italic">Liquid Gold.</span>
          </h1>

          <p className="hero__subtitle">
            An unforgettable fragrance. A signature that speaks without words.
          </p>

          <div className="hero__actions">
            <a href="#showcase" className="btn-gold">
              EXPLORE ELORA
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#shop" className="btn-ghost">
              DISCOVER THE COLLECTION
            </a>
          </div>

          <div className="hero__meta">
            <div>
              <span className="hero__meta-label">Collection</span>
              <span className="hero__meta-value">ELORA Signature</span>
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
                alt="ELORA Extrait de Parfum crystal flacon on warm travertine stone in golden morning light"
                className="hero__image"
              />
              <div className="hero__sheen" aria-hidden="true" />
            </div>
            <div className="hero__badge-float">
              <span className="hero__badge-kicker">Atelier Edition</span>
              <span className="hero__badge-title">ELORA · Paris &amp; Grasse</span>
            </div>
          </div>
        </div>
      </div>

      <a href="#showcase" className="hero__scroll" aria-label="Scroll to 360 degree bottle showcase">
        <span>Scroll to Experience 360°</span>
        <span className="hero__scroll-line" />
      </a>
    </section>
  );
}
