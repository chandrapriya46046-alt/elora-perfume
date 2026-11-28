import PerfumeBottleStage from './PerfumeBottleStage';
import './Hero.css';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__backdrop" aria-hidden="true">
        <div className="hero__beam hero__beam--left" />
        <div className="hero__beam hero__beam--right" />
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
            Crafted in Grasse at 32% pure extrait concentration. ELORA balances sunlit
            Calabrian bergamot with velvety Damask rose and aged Mysore sandalwood—leaving
            an intimate, luminous signature on skin.
          </p>

          <div className="hero__actions">
            <a href="#shop" className="btn-gold">
              Shop ELORA
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#notes" className="btn-ghost">
              Explore Notes
            </a>
          </div>

          <div className="hero__meta">
            <div>
              <span className="hero__meta-label">Concentration</span>
              <span className="hero__meta-value">32% Extrait</span>
            </div>
            <div>
              <span className="hero__meta-label">Origin</span>
              <span className="hero__meta-value">Grasse, France</span>
            </div>
            <div>
              <span className="hero__meta-label">Longevity</span>
              <span className="hero__meta-value">16+ Hours</span>
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <PerfumeBottleStage variant="hero" />
          <span className="hero__caption">
            Flacon N° 014 · Hand-polished crystal &amp; brushed champagne brass
          </span>
        </div>
      </div>

      <a href="#introduction" className="hero__scroll" aria-label="Scroll to introduction">
        <span>Scroll to Discover</span>
        <span className="hero__scroll-line" />
      </a>
    </section>
  );
}
