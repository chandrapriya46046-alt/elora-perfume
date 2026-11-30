import { MAISON_PILLARS } from '../data/eloraData';
import { useReveal } from '../hooks/useReveal';
import './AboutElora.css';

export default function AboutElora() {
  const [ref, isVisible] = useReveal(0.14);

  return (
    <section id="about" className="about" ref={ref}>
      <div className="container">
        <div className={`about__grid reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="about__story">
            <span className="eyebrow eyebrow--dark">Maison ELORA</span>

            <h2 className="display-title about__title">
              Thoughtful design.
              <br />
              <em>Timeless presence.</em>
            </h2>

            <p className="about__copy">
              ELORA is built on quiet elegance—pairing refined glass architecture with
              balanced, enduring fragrance compositions designed for every memorable occasion.
            </p>

            <p className="about__copy">
              From the champagne-gold crown to the luxury gift presentation, every detail
              reflects modern perfumery crafted without visual excess.
            </p>

            <div className="about__seal">
              <svg width="54" height="54" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <circle cx="32" cy="32" r="30" stroke="#967542" strokeWidth="1" />
                <circle cx="32" cy="32" r="24" stroke="#C5A36B" strokeWidth="0.7" strokeDasharray="2 3" />
                <text
                  x="32"
                  y="37"
                  textAnchor="middle"
                  fill="#33251F"
                  fontFamily="Cormorant Garamond, Georgia, serif"
                  fontSize="18"
                  letterSpacing="0.14em"
                >
                  E
                </text>
              </svg>
              <div>
                <span className="about__seal-name">Maison ELORA</span>
                <span className="about__seal-role">Haute Parfumerie · Signature House</span>
              </div>
            </div>
          </div>

          <div className="about__pillars">
            {MAISON_PILLARS.map((pillar) => (
              <article key={pillar.index} className="about__pillar">
                <span className="about__pillar-index">{pillar.index}</span>
                <div>
                  <h3 className="about__pillar-title">{pillar.title}</h3>
                  <p className="about__pillar-body">{pillar.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
