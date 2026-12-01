import { EDITION_PILLARS, PRODUCT_SPECS } from '../data/eloraData';
import { useReveal } from '../hooks/useReveal';
import './ProductDetails.css';

export default function ProductDetails() {
  const [ref, isVisible] = useReveal(0.12);

  return (
    <section id="details" className="details" ref={ref}>
      <div className="container">
        <div className={`details__header reveal ${isVisible ? 'is-visible' : ''}`}>
          <span className="eyebrow eyebrow--light">Precision &amp; Materiality</span>
          <h2 className="display-title details__title">
            Engineered for permanence.
            <br />
            <span className="display-italic--light">Finished with care.</span>
          </h2>
        </div>

        <div className={`details__bento reveal reveal-delay-1 ${isVisible ? 'is-visible' : ''}`}>
          {PRODUCT_SPECS.map((spec) => (
            <article key={spec.id} className={`details__card details__card--${spec.accent}`}>
              <span className="details__metric">{spec.metric}</span>
              <div>
                <h3 className="details__card-label">{spec.label}</h3>
                <p className="details__card-copy">{spec.detail}</p>
              </div>
            </article>
          ))}
        </div>

        <div className={`details__dossier reveal reveal-delay-2 ${isVisible ? 'is-visible' : ''}`}>
          <div className="details__dossier-head">
            <span className="details__dossier-tag">Specification Dossier · Extrait de Parfum</span>
            <span className="details__dossier-code">ELORA SIGNATURE</span>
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
    </section>
  );
}
