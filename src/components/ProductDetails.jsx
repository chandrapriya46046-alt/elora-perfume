import { EDITION_PILLARS, PRODUCT_SPECS } from '../data/eloraData';
import { useReveal } from '../hooks/useReveal';
import './ProductDetails.css';

export default function ProductDetails() {
  const [ref, isVisible] = useReveal(0.12);

  return (
    <section id="details" className="details" ref={ref}>
      <div className="container">
        <div className={`details__header reveal ${isVisible ? 'is-visible' : ''}`}>
          <span className="eyebrow eyebrow--light">Atelier Dossier</span>
          <h2 className="display-title details__title">
            Formulated for longevity
          </h2>
        </div>

        <div className={`details__layout reveal reveal-delay-1 ${isVisible ? 'is-visible' : ''}`}>
          <div className="details__pillars">
            {PRODUCT_SPECS.map((spec) => (
              <div key={spec.id} className="details__stat">
                <span className="details__metric">{spec.metric}</span>
                <div className="details__stat-body">
                  <h3 className="details__card-label">{spec.label}</h3>
                  <p className="details__card-copy">{spec.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="details__dossier">
            <div className="details__dossier-head">
              <span>Specification Ledger · Extrait de Parfum</span>
              <span className="details__dossier-code">ELORA Signature</span>
            </div>

            <dl className="details__rows">
              {EDITION_PILLARS.map((item) => (
                <div key={item.label} className="details__row">
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
