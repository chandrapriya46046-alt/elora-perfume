import { useState } from 'react';
import { FRAGRANCE_TIERS } from '../data/eloraData';
import { useReveal } from '../hooks/useReveal';
import './FragranceNotes.css';

export default function FragranceNotes() {
  const [activeTierId, setActiveTierId] = useState('middle');
  const [ref, isVisible] = useReveal(0.12);

  const activeTier =
    FRAGRANCE_TIERS.find((tier) => tier.id === activeTierId) || FRAGRANCE_TIERS[1];

  return (
    <section id="notes" className="notes" ref={ref}>
      <div className="container">
        <header className={`notes__header reveal ${isVisible ? 'is-visible' : ''}`}>
          <span className="eyebrow">Olfactory Architecture</span>
          <h2 className="display-title notes__title">
            Three movements in <span className="display-italic">evolving harmony.</span>
          </h2>
          <p className="notes__lead">
            Select a tier to explore how ELORA transforms across sixteen hours on warm skin—from
            crystalline Calabrian citrus to deep resinous sandalwood.
          </p>
        </header>

        {/* Interactive Tier Tabs */}
        <div
          className={`notes__tabs reveal reveal-delay-1 ${isVisible ? 'is-visible' : ''}`}
          role="tablist"
          aria-label="Fragrance Note Tiers"
        >
          {FRAGRANCE_TIERS.map((tier) => {
            const selected = tier.id === activeTier.id;
            return (
              <button
                key={tier.id}
                type="button"
                role="tab"
                aria-selected={selected}
                className={`notes__tab ${selected ? 'is-active' : ''}`}
                onClick={() => setActiveTierId(tier.id)}
              >
                <span className="notes__tab-tier">{tier.tier}</span>
                <span className="notes__tab-sub">{tier.subtitle}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tier Spotlight */}
        <div className={`notes__spotlight reveal reveal-delay-2 ${isVisible ? 'is-visible' : ''}`}>
          <div className="notes__spotlight-intro">
            <span className="notes__badge">{activeTier.evaporation}</span>
            <h3 className="display-title notes__spotlight-title">{activeTier.headline}</h3>
            <p className="notes__spotlight-desc">{activeTier.description}</p>

            <div className="notes__meter">
              <div className="notes__meter-head">
                <span>Sillage Resonance</span>
                <span>{activeTier.intensity}%</span>
              </div>
              <div className="notes__meter-track">
                <div
                  className="notes__meter-fill"
                  style={{ width: `${activeTier.intensity}%` }}
                />
              </div>
            </div>
          </div>

          <div className="notes__accords">
            {activeTier.accords.map((accord, idx) => (
              <article key={accord.name} className="notes__accord-card">
                <span className="notes__accord-num">0{idx + 1}</span>
                <div className="notes__accord-content">
                  <div className="notes__accord-top">
                    <h4 className="notes__accord-name">{accord.name}</h4>
                    <span className="notes__accord-origin">{accord.origin}</span>
                  </div>
                  <p className="notes__accord-char">{accord.character}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Full Pyramid Overview Strip */}
        <div className={`notes__pyramid reveal reveal-delay-3 ${isVisible ? 'is-visible' : ''}`}>
          {FRAGRANCE_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`notes__pyramid-col ${tier.id === activeTier.id ? 'is-highlighted' : ''}`}
              onClick={() => setActiveTierId(tier.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveTierId(tier.id);
                }
              }}
            >
              <span className="notes__pyramid-tier">{tier.tier}</span>
              <ul className="notes__pyramid-list">
                {tier.accords.map((a) => (
                  <li key={a.name}>{a.name}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
