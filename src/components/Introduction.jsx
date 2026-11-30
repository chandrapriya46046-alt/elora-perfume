import { useReveal } from '../hooks/useReveal';
import heroBottleImg from '../assets/hero-bottle.jpg';
import './Introduction.css';

export default function Introduction() {
  const [ref, isVisible] = useReveal(0.15);

  return (
    <section id="introduction" className="intro" ref={ref}>
      <div className={`container intro__grid reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="intro__media">
          <div className="intro__card-frame">
            <img
              src={heroBottleImg}
              alt="ELORA Extrait de Parfum resting on warm travertine stone"
              className="intro__img"
            />
          </div>
          <div className="intro__quote-card">
            <span className="intro__quote-mark">“</span>
            <p>
              Composed like architecture. Worn like cashmere.
            </p>
          </div>
        </div>

        <div className="intro__copy">
          <span className="eyebrow eyebrow--dark intro__eyebrow">The Creation</span>

          <h2 className="display-title intro__headline">
            Quiet radiance in
            <br />
            <em>liquid form.</em>
          </h2>

          <p className="intro__body">
            ELORA is conceived around thoughtful restraint: luminous citrus opening into
            soft Grasse florals before settling into warm sandalwood and amber. Designed
            to linger close to the skin as an unmistakable personal signature.
          </p>

          <div className="intro__pillars">
            <div className="intro__stat">
              <span className="intro__stat-value">Extrait</span>
              <span className="intro__stat-label">Pure Parfum Concentration</span>
            </div>
            <div className="intro__stat">
              <span className="intro__stat-value">50–100 ml</span>
              <span className="intro__stat-label">Signature Flacons</span>
            </div>
            <div className="intro__stat">
              <span className="intro__stat-value">N° 014</span>
              <span className="intro__stat-label">Atelier Batch</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
