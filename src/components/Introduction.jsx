import { useReveal } from '../hooks/useReveal';
import './Introduction.css';

export default function Introduction() {
  const [ref, isVisible] = useReveal(0.15);

  return (
    <section id="introduction" className="intro" ref={ref}>
      <div className={`container container--narrow intro__inner reveal ${isVisible ? 'is-visible' : ''}`}>
        <span className="eyebrow eyebrow--dark intro__eyebrow">The Creation</span>

        <h2 className="display-title intro__headline">
          Composed like architecture.
          <br />
          <em>Worn like cashmere.</em>
        </h2>

        <p className="intro__body">
          ELORA was conceived around a single discipline: remove every superfluous note until
          only luminosity remains. Distilled in small copper alembics and rested for ninety
          days in darkened amphorae, each drop opens bright as morning air over Calabria
          before settling into molten sandalwood and warm skin.
        </p>

        <div className="intro__pillars">
          <div className="intro__stat">
            <span className="intro__stat-value">148</span>
            <span className="intro__stat-label">Single-Harvest Botanicals</span>
          </div>
          <div className="intro__stat">
            <span className="intro__stat-value">32%</span>
            <span className="intro__stat-label">Pure Extrait Oil</span>
          </div>
          <div className="intro__stat">
            <span className="intro__stat-value">N° 014</span>
            <span className="intro__stat-label">Numbered Grasse Batch</span>
          </div>
        </div>
      </div>
    </section>
  );
}
