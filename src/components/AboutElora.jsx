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
              Born in Grasse.
              <br />
              <em>Guided by quiet luxury.</em>
            </h2>

            <p className="about__copy">
              Founded between the stone terraces of Grasse and a sunlit Parisian studio,
              ELORA rejects seasonal excess. We craft a single monumental signature—revisited
              annually only as rare harvests permit.
            </p>

            <p className="about__copy">
              Every flacon is filled by gravity, sealed with a turned champagne-brass crown,
              and rested in warm linen coffrets designed to be kept for decades.
            </p>

            <div className="about__seal">
              <svg width="52" height="52" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <circle cx="32" cy="32" r="30" stroke="#A98653" strokeWidth="1" />
                <circle cx="32" cy="32" r="24" stroke="#A98653" strokeWidth="0.6" strokeDasharray="2 3" />
                <text
                  x="32"
                  y="37"
                  textAnchor="middle"
                  fill="#121110"
                  fontFamily="Cormorant Garamond, Georgia, serif"
                  fontSize="18"
                  letterSpacing="0.14em"
                >
                  E
                </text>
              </svg>
              <div>
                <span className="about__seal-name">Éléonore Vasseur</span>
                <span className="about__seal-role">Founder &amp; Master Nose</span>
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
